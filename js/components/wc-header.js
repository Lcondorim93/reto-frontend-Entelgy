class Header extends HTMLElement {

    constructor() {
        super();
        let shadow = this.attachShadow({ mode: 'open' });
        const style = document.createElement("style");
        style.textContent = `
            strong {
                font-size: 1.25rem;
                font-weight: 600;
            }
            nav a {
                margin-left: 24px;
                text-decoration: none;
                color: #6b7280;
                font-weight: 700;
            }
            nav a:hover {
                color: #2563eb;
            }
        `;
        this.strongHeader = document.createElement("strong");
        this.navHeader = document.createElement("nav");

        shadow.appendChild(style);
        shadow.appendChild(this.strongHeader);
        shadow.appendChild(this.navHeader);

    }
    connectedCallback() {
        this.strongHeader.textContent = this.getAttribute("strong-content") || "";
        const ancorLinks = this.getAttribute("ancor-links");
        if (!ancorLinks) return;
        const links = ancorLinks.split(',');
        this.navHeader.innerHTML = '';
        links.forEach(link => {
            const a = document.createElement('a');
            a.href = '#';
            a.textContent = link.trim();

            a.addEventListener('click', (e) => {
                e.preventDefault();

                if (link === 'Favoritos') {
                    window.dispatchEvent(new CustomEvent('change-view', {detail: 'show-favorites'}));
                } else if (link === 'Inicio') {
                    window.dispatchEvent(new CustomEvent('change-view', {detail: 'show-all'}));
                }
            });

            this.navHeader.appendChild(a);
        });
    }
}

customElements.define("app-header", Header);