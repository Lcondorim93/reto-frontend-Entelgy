class CountryModal extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        this.render();

        window.addEventListener('open-country-modal', (e) => {
            this.country = e.detail;
            this.updateContent();
            this.open();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.close();
        });
    }

    open() {
        this.shadowRoot.querySelector('.overlay').classList.add('show');
    }

    close() {
        this.shadowRoot.querySelector('.overlay').classList.remove('show');
    }

    updateContent() {
        if (!this.country) return;

        const c = this.country;

        this.shadowRoot.querySelector('#flag').src = c.flags.png;
        this.shadowRoot.querySelector('#name').textContent = c.name.common;
        this.shadowRoot.querySelector('#capital').textContent = c.capital?.[0] ?? '—';
        this.shadowRoot.querySelector('#population').textContent =
            c.population.toLocaleString();
        this.shadowRoot.querySelector('#region').textContent = c.region;
        this.shadowRoot.querySelector('#subregion').textContent = c.subregion ?? '—';

        this.shadowRoot.querySelector('#languages').textContent =
            c.languages ? Object.values(c.languages).join(', ') : '—';

        this.shadowRoot.querySelector('#currencies').textContent =
            c.currencies
                ? Object.values(c.currencies)
                    .map(m => `${m.name} (${m.symbol})`)
                    .join(', ')
                : '—';
    }

    render() {
        this.shadowRoot.innerHTML = `
        <style>
            .overlay {
                position: fixed;
                inset: 0;
                background: rgba(0,0,0,.55);
                display: none;
                align-items: center;
                justify-content: center;
                z-index: 1000;
            }
            .overlay.show {
                display: flex;
            }
            .modal {
                position: relative;
                background: white;
                border-radius: 16px;
                padding: 24px;
                width: 420px;
                max-width: 90%;
                box-shadow: 0 10px 30px rgba(0,0,0,.15);
                animation: scaleIn .25s ease;
                text-align: center;
            }
            img {
                width: 120px;
                margin-bottom: 12px;
            }
            h2 {
                margin-bottom: 16px;
            }
            p {
                font-size: 14px;
                margin-bottom: 6px;
                color: #374151;
            }
            .close {
                position: absolute;
                top: 14px;
                right: 16px;
                font-size: 26px;
                background: none;
                border: none;
                cursor: pointer;
            }
            .close:hover {
                color: #ef4444;
            }
            @keyframes scaleIn {
                from { transform: scale(.9); opacity: 0; }
                to { transform: scale(1); opacity: 1; }
            }
        </style>

        <div class="overlay">
            <div class="modal" role="dialog" aria-modal="true">
                <button class="close">&times;</button>

                <img id="flag">
                <h2 id="name"></h2>

                <p><strong>Capital:</strong> <span id="capital"></span></p>
                <p><strong>Población:</strong> <span id="population"></span></p>
                <p><strong>Región:</strong> <span id="region"></span></p>
                <p><strong>Subregión:</strong> <span id="subregion"></span></p>
                <p><strong>Idiomas:</strong> <span id="languages"></span></p>
                <p><strong>Monedas:</strong> <span id="currencies"></span></p>
            </div>
        </div>
    `;

        this.shadowRoot.querySelector('.close')
            .addEventListener('click', () => this.close());

        this.shadowRoot.querySelector('.overlay')
            .addEventListener('click', (e) => {
                if (e.target.classList.contains('overlay')) {
                    this.close();
                }
            });
    }
}

if (!customElements.get('country-modal')) {
    customElements.define('country-modal', CountryModal);
}
