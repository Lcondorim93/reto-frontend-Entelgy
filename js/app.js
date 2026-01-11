import './components/country-modal/country-modal.js';
import './components/wc-main.js';
import './components/favorites/app-favorites.js';

document.addEventListener('DOMContentLoaded', () => {
    window.addEventListener('change-view', (e) => {
        document.getElementById('title-main').textContent =
            e.detail === 'show-all'
                ? 'Países de América'
                : 'Países Favoritos de América';
    });
});