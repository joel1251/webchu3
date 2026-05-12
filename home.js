class MiHome extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <h2>Bienvenido a Home</h2>
        `;
    }
}

customElements.define("mi-home", MiHome);