window.onload = function() {
    const params = new URLSearchParams(window.location.search);
    const nombre = params.get("nombre");
    const edad = params.get("edad");

    document.getElementById("resultado").innerHTML =
        `<p>Hola <strong> ${nombre}</strong> , no aparentas <strong>${edad}</strong> a&ntilde;os </p>`;
};

