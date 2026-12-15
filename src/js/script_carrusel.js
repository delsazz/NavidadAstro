const imagenes = document.querySelectorAll(".foto-carrusel");
const anterior = document.querySelector(".anterior");
const siguiente = document.querySelector(".siguiente");
let numeroImagen = 0;
function verImagen() {
    imagenes.forEach(function(imagen) {
        imagen.classList.remove("activa");
    });
    imagenes[numeroImagen].classList.add("activa");
}
function verSiguienteImagen() {
    numeroImagen++;
    if(numeroImagen >= imagenes.length) {
        numeroImagen = 0;
    }
    verImagen();
}
function verImagenAnterior() {
    numeroImagen--;
    if(numeroImagen < 0) {
        numeroImagen = imagenes.length - 1;
    }
    verImagen();
}
siguiente.addEventListener("click", function() {
    verSiguienteImagen();
});
anterior.addEventListener("click", function() {
    verImagenAnterior();
});
setInterval(function() {
    verSiguienteImagen();
}, 7000);