// =========================================
// ELEMENTOS DE LA VENTANA
// =========================================

const ventanaAviso = document.getElementById("ventanaAviso");

const cerrarAviso = document.getElementById("cerrarAviso");

const continuar = document.getElementById("continuar");


// =========================================
// CERRAR CON LA X
// =========================================

cerrarAviso.addEventListener("click", function () {

    ventanaAviso.style.display = "none";

});


// =========================================
// CERRAR CON "CONTINUAR AL SITIO"
// =========================================

continuar.addEventListener("click", function () {

    ventanaAviso.style.display = "none";

});


// =========================================
// CERRAR CON LA TECLA ESC
// =========================================

document.addEventListener("keydown", function (evento) {

    if (evento.key === "Escape") {

        ventanaAviso.style.display = "none";

    }

});
// =========================================
// RELOJ CUENTA REGRESIVA
// =========================================

// CONFIGURACIÓN: Ingresa la fecha de tu evento (Año, Mes - 1, Día, Hora, Minuto)
// Nota: Los meses en JavaScript van de 0 (Enero) a 11 (Diciembre)
const fechaEvento = new Date(2026, 9, 15, 20, 0, 0).getTime(); 

const intervaloContador = setInterval(function() {
    const ahora = new Date().getTime();
    const distancia = fechaEvento - ahora;

    // Cálculos de tiempo para días, horas, minutos y segundos
    const dias = Math.floor(distancia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((distancia % (1000 * 60)) / 1000);

    // Insertar los resultados en los elementos HTML correspondientes
    // .padStart(2, "0") asegura que siempre se muestren dos dígitos (ej. "05" en vez de "5")
    document.getElementById("dias").innerText = String(dias).padStart(2, "0");
    document.getElementById("horas").innerText = String(horas).padStart(2, "0");
    document.getElementById("minutos").innerText = String(minutos).padStart(2, "0");
    document.getElementById("segundos").innerText = String(segundos).padStart(2, "0");

    // Si la cuenta regresiva termina
    if (distancia < 0) {
        clearInterval(intervaloContador);
        document.getElementById("relojContador").innerHTML = "<div style='color: #7db2ff; font-weight: bold; padding: 10px;'>¡El evento ha comenzado!</div>";
    }
}, 1000);


// =========================================
// CARRUSEL AUTOMÁTICO DE IMÁGENES
// =========================================
const track = document.getElementById("sliderTrack");
const slides = document.querySelectorAll(".slide");
let indiceActual = 0;
const totalSlides = slides.length;

function moverSlider() {
    indiceActual++;
    
    if (indiceActual >= totalSlides) {
        indiceActual = 0; // Vuelve a la primera imagen al terminar el ciclo
    }
    
    // Desplaza el contenedor de forma horizontal basado en el índice activo
    const desplazamiento = -(indiceActual * 100) / totalSlides;
    track.style.transform = `translateX(${desplazamiento}%)`;
}

// Configura el intervalo de desplazamiento automático (3500ms = 3.5 segundos)
setInterval(moverSlider, 3500);
