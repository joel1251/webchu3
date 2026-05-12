class ContactoPage extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <h2>Página de contacto</h2>
        `;
    }
}

customElements.define("contacto-page", ContactoPage);