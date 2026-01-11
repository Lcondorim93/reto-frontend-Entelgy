import { countriesService } from './services/countries.service.js';
class MainContent extends HTMLElement {

    constructor() {
        super();
        let shadow = this.attachShadow({ mode: 'open' });

        this.page = 1;
        this.pageSize = 12;
        this.countryList = [];
        this.view = 'all';
        this.favorites = JSON.parse(localStorage.getItem('favorites')) || [];
        const style = document.createElement("style");
        style.textContent = `
            .cards-countries-grid {
                display: grid;
                grid-template-columns: repeat(1, 1fr);
                gap: 24px;
                transition: opacity 0.25s ease, transform 0.25s ease;
            }
            @media (min-width: 50rem) {
                .cards-countries-grid {
                    grid-template-columns: repeat(2, 1fr);
                }
            }
            @media (min-width: 66rem) {
                .cards-countries-grid {
                    grid-template-columns: repeat(3, 1fr);
                }
            }
            .cards-countries-grid .card-country{
                background-color: #ffffff;
                border-radius: 12px;
                padding: 20px;
                box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
                opacity: 0;
                transform: translateY(14px);
                animation: fadeUp 0.5s ease forwards;
                animation-delay: calc(var(--i, 0) * 80ms);
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
            }
            .card-country .country-name{
                cursor: pointer;
            }
            .card-country-position {
                display: flex;
                flex-direction: row;
                align-items: center;
                justify-content: center;
                column-gap: 20px;
                text-align: start;
                
            }
            .card-country-position h4 {
                color: #6b7280;
            }
            .img-card-bandera {
                height: 60px;
                width: auto;
            }
            .cards-countries-grid .card-country:hover {
                transform: translateY(-6px);
                box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
            }
            .cards-countries-grid.fade-out {
                opacity: 0;
                transform: translateY(8px);
            }
            .cards-countries-grid.fade-in {
                opacity: 1;
                transform: translateY(0);
            }
            .favorite {
                cursor: pointer;
                display: inline-flex;
                align-items: center;
                user-select: none;
            }

            .favorite input {
                display: none;
            }

            .star {
                font-size: 40px;
                color: #9ca3af;
                transition: transform 0.2s ease, color 0.2s ease;
            }
            .favorite input:checked + .star {
                color: #facc15;
                transform: scale(1.15);
            }
            .favorite:hover .star {
                color: #fde047;
            }
            .empty-state {
                display: none;
                margin: 100px auto;
                text-align: center;
                color: #6b7280;
                animation: fadeIn .35s ease;
            }

            .empty-state .icon {
                font-size: 48px;
                display: block;
                margin-bottom: 12px;
                opacity: 0.9;
                }

            .empty-state .title {
                font-size: 18px;
                font-weight: 600;
                margin-bottom: 6px;
                color: #111827;
            }

            .empty-state .subtitle {
                font-size: 14px;
                margin-bottom: 20px;
            }

            .empty-state .btn-back {
                padding: 10px 20px;
                border-radius: 12px;
                border: none;
                background: #2563eb;
                color: white;
                font-size: 14px;
                font-weight: 500;
                cursor: pointer;
                transition: transform .2s ease, box-shadow .2s ease;
            }

            .empty-state .btn-back:hover {
                transform: translateY(-2px);
                box-shadow: 0 6px 14px rgba(37,99,235,.25);
            }

            @keyframes fadeIn {
                from {
                    opacity: 0;
                    transform: translateY(10px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            @keyframes fadeUp {
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
        `;
        this.divMainContent = document.createElement("div");
        this.divMainContent.classList.add('cards-countries-grid');
        this.emptyState = document.createElement('div');
        this.emptyState.className = 'empty-state';
        this.emptyState.innerHTML = `
            <span class="icon">⭐</span>
            <p class="title">No hay favoritos para mostrar</p>
            <p class="subtitle">
                Marca países con la estrella para verlos aquí
            </p>
            <button class="btn-back">Volver a Inicio</button>
        `;
        shadow.appendChild(style);
        shadow.appendChild(this.divMainContent);
        shadow.appendChild(this.emptyState);
    }
    async connectedCallback() {
        this.pagination = document.querySelector('app-pagination');
        this.pagination
            .addEventListener('pagination-prev', () => this.prev());
        this.pagination
            .addEventListener('pagination-next', () => this.next());
        
        window.addEventListener('change-view', (e) => {
            if (e.detail === 'show-favorites') {
                this.changeView('favorites');
            } else if (e.detail === 'show-all') {
                this.changeView('all');
            }
        });

        window.addEventListener('favorite-updated', (e) => {
            this.favorites = e.detail;
            this.render();
        });

        this.emptyState
            .querySelector('.btn-back')
            .addEventListener('click', () => {
                this.view = 'all';
                this.page = 1;
                this.render();

                window.dispatchEvent(
                    new CustomEvent('change-view', {
                        detail: 'show-all'
                    })
                );
            });

        this.loadData();
    }
    async loadData() {
        try {
            this.divMainContent.innerHTML = "<p class='loading'>Cargando países...</p>";
            const data = await countriesService.getCountriesByRegion('ame');
            this.countryList = data;
            this.render();

        } catch (error) {
            console.error("Error cargando los datos de la API:", error);
            this.divMainContent.innerHTML = `
                <div class="error-message">
                    <p>Hubo un problema al cargar los países. Inténtalo de nuevo más tarde.</p>
                </div>
            `;
        }
    }
    render() {
        this.divMainContent.innerHTML = "";
        const start = (this.page - 1) * this.pageSize;
        const sourceData =
            this.view === 'favorites'
                ? this.countryList.filter(c => this.favorites.includes(c.cca3))
                : this.countryList;

        const pageData = sourceData.slice(start, start + this.pageSize);
        if (this.view === 'favorites' && pageData.length === 0) {
            this.divMainContent.style.display = 'none';
            this.emptyState.style.display = 'block';
            this.pagination.style.display = 'none';
            return;
        }
        this.emptyState.style.display = 'none';
        this.divMainContent.style.display = 'grid';
        this.pagination.style.display = 'block';
        pageData.forEach((element, index) => {
            const isFav = this.favorites.includes(element.cca3);
            this.divMainContent.innerHTML += `
                <div class='card-country' style='--i:${index}'>
                    <div class='card-country-position'>
                        <img class='img-card-bandera' src='${element.flags.png}'>
                        <div>
                            <h2 class="country-name" data-code="${element.cca3}">
                                ${element.name.common}
                            </h2>
                            <h4>${element.capital?.[0] ?? "—"}</h4>
                        </div>
                        <label class="favorite">
                            <input type="checkbox"
                                data-code="${element.cca3}"
                                ${isFav ? 'checked' : ''}>
                            <span class="star">★</span>
                        </label>
                    </div>
                        <span>Población: ${element.population}</span>
                </div>`
        })
        this.shadowRoot.querySelectorAll('.country-name')
            .forEach(el => {
                el.addEventListener('click', (e) => {
                    const code = e.target.dataset.code;
                    const country = this.countryList.find(c => c.cca3 === code);

                    window.dispatchEvent(
                        new CustomEvent('open-country-modal', {
                            detail: country
                        })
                    );
                });

            });
        this.shadowRoot.querySelectorAll('.favorite input')
            .forEach(input => {
                input.addEventListener('change', (e) => {
                    const code = e.target.dataset.code;
                    const country = this.countryList.find(c => c.cca3 === code);

                    window.dispatchEvent(
                        new CustomEvent('toggle-favorite', {
                            detail: country
                        })
                    );
                });
            });

        const totalPages = Math.max(1, Math.ceil(sourceData.length / this.pageSize));
        if (this.page > totalPages) {
            this.page = totalPages;
        }
        this.pagination.page = this.page;
        this.pagination.totalPages = totalPages;
    }
    changeView(view) {
        if (this.view === view && this.page === 1) return;

        this.divMainContent.classList.add('fade-out');

        setTimeout(() => {
            this.view = view;
            this.page = 1;
            this.render();

            this.divMainContent.classList.remove('fade-out');
            this.divMainContent.classList.add('fade-in');

            setTimeout(() => {
                this.divMainContent.classList.remove('fade-in');
            }, 250);

        }, 200);
    }
    next() {
        const sourceData =
            this.view === 'favorites'
                ? this.countryList.filter(c => this.favorites.includes(c.cca3))
                : this.countryList;
        const totalPages = Math.max(1, Math.ceil(sourceData.length / this.pageSize));
        if (this.page > totalPages) {
            this.page = totalPages;
        }
        if (this.page < totalPages) {
            this.page++;
            this.render();
        }
    }

    prev() {
        if (this.page > 1) {
            this.page--;
            this.render();
        }
    }
}

if (!customElements.get('app-countries-cards')) {
    customElements.define('app-countries-cards', MainContent);
}