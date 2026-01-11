class AppPagination extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.current = 1;
        this.total = 1;
    }

    connectedCallback() {
        this.render();
    }

    set page(value) {
        this.current = value;
        this.update();
    }

    set totalPages(value) {
        this.total = value;
        this.update();
    }

    update() {
        if (!this.shadowRoot) return;

        this.shadowRoot.querySelector('#page')
            .textContent = `Página ${this.current} de ${this.total}`;

        this.shadowRoot.querySelector('#prev').disabled = this.current === 1;
        this.shadowRoot.querySelector('#next').disabled = this.current === this.total;
    }

    render() {
        this.shadowRoot.innerHTML = `
        <style>
            .pagination {
                display: flex;
                justify-content: center;
                align-items: center;
                gap: 14px;
                margin: 32px 0;
                font-family: system-ui, sans-serif;
            }
            button {
                padding: 10px 16px;
                border-radius: 12px;
                border: 1px solid #e5e7eb;
                background: #ffffff;
                color: #374151;
                font-size: 14px;
                font-weight: 500;
                cursor: pointer;
                transition: all 0.2s ease;
            }
            button:hover:not(:disabled) {
                background: #f3f4f6;
            }
            button:disabled {
                opacity: 0.4;
                cursor: not-allowed;
            }
            #page {
                padding: 8px 14px;
                border-radius: 10px;
                background: #111827;
                color: #ffffff;
                font-size: 13px;
                font-weight: 500;
            }
        </style>

        <div class="pagination">
            <button id="prev">Anterior</button>
            <span id="page"></span>
            <button id="next">Siguiente</button>
        </div>
    `;

        this.shadowRoot.querySelector('#prev')
            .addEventListener('click', () => {
                this.dispatchEvent(new CustomEvent('pagination-prev', {
                    bubbles: true,
                    composed: true
                }));
            });

        this.shadowRoot.querySelector('#next')
            .addEventListener('click', () => {
                this.dispatchEvent(new CustomEvent('pagination-next', {
                    bubbles: true,
                    composed: true
                }));
            });

        this.update();
    }
}

if (!customElements.get('app-pagination')) {
    customElements.define('app-pagination', AppPagination);
}
