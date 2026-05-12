const router = () => {

    const app = document.getElementById("app");

    const path = window.location.hash || "#/home";

    switch(path){

        case "#/home":
            app.innerHTML = "<mi-home></mi-home>";
            break;

        case "#/contacto":
            app.innerHTML = "<contacto-page></contacto-page>";
            break;
    }
}

window.addEventListener("load", router);
window.addEventListener("hashchange", router);