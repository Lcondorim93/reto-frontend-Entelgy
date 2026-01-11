class Footer extends HTMLElement {

    constructor() {
        super();
        let shadow = this.attachShadow({ mode: 'open' });
        
        this.spanFooter = document.createElement("span");
        this.spanFooter.classList.add('span-footer');
        shadow.appendChild(this.spanFooter);
    }
    connectedCallback() {
        this.spanFooter.innerHTML = this.getAttribute("footer-content") || "";
    }
}

customElements.define("app-footer",Footer);