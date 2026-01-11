class AppFavorites extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    }

    connectedCallback() {
        window.addEventListener('toggle-favorite', (e) => {
            this.toggle(e.detail);
        });
    }

    toggle(country) {
        const id = country.cca3;
        const exists = this.favorites.includes(id);

        if (exists) {
            this.favorites = this.favorites.filter(f => f !== id);
        } else {
            this.favorites.push(id);
        }

        localStorage.setItem('favorites', JSON.stringify(this.favorites));

        window.dispatchEvent(
            new CustomEvent('favorite-updated', {
                detail: this.favorites
            })
        );
    }
}

if (!customElements.get('app-favorites')) {
    customElements.define('app-favorites', AppFavorites);
}
