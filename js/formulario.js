function enviarDatos() {
    var nombre = document.getElementById("nombre").value;
    var edad = document.getElementById("edad").value;

    window.location.href = "confirmacion.html?nombre=" + encodeURIComponent(nombre) + "&edad=" + encodeURIComponent(edad);
}
