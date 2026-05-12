class MiHeader extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <h1>Mi Aplicación</h1>

            <a href="#/home">Home</a>
            <a href="#/contacto">Contacto</a>
        `;
    }
}

customElements.define("mi-header", MiHeader);