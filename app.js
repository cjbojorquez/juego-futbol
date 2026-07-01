// CONFIGURACIÓN: Tu lista de imágenes en la carpeta
const CONFIG = {
    pathImagenes: "./imagenes/",
    jugadores: [
        { archivo: "bellingham.jpg", nombre: "Bellingham" },
        { archivo: "bernardosilva.jpg", nombre: "Bernardo Silva" },
        { archivo: "dibu.jpg", nombre: "Dibu Martinez" },
        { archivo: "enzofernandez.jpg", nombre: "Enzo Fernandez" },
        { archivo: "griezmann.jpg", nombre: "Griezmann" },
        { archivo: "haaland.jpg", nombre: "Haaland" },
        { archivo: "julianalvarez.jpg", nombre: "Julian Alvarez" },
        { archivo: "kane.jpg", nombre: "Harry Kane" },
        { archivo: "lautaro.jpg", nombre: "Lautaro" },
        { archivo: "mbappe.jpg", nombre: "Mbappe" },
        { archivo: "messi.jpg", nombre: "Messi" },
        { archivo: "rodri.jpg", nombre: "Rodri" },
        { archivo: "salah.jpg", nombre: "Salah" },
        { archivo: "sergiobusquets.jpg", nombre: "Sergio Busquets" },
        { archivo: "vinicius.jpg", nombre: "Vinicius" }

    ]
};

let indiceActual = 0;
let bloquesOcultos = [];
const TOTAL_BLOQUES = 16; // Cuadrícula de 4x4

const contenedorImagen = document.getElementById("contenedor-imagen");
const btnRevelarPoco = document.getElementById("btn-poco");
const btnRevelarTodo = document.getElementById("btn-todo");
const btnSiguiente = document.getElementById("btn-siguiente");
const mensajeNombre = document.getElementById("mensaje-nombre");

// Inicializar el juego
function iniciarJuego() {
    indiceActual = 0;
    cargarJugador(indiceActual);
}

// Cargar un jugador a la vez
function cargarJugador(indice) {
    if (indice >= CONFIG.jugadores.length) {
        alert("¡Has terminado todos los jugadores!");
        return;
    }

    // Limpiar pantalla y mensajes
    contenedorImagen.innerHTML = "";
    mensajeNombre.textContent = "";
    mensajeNombre.style.display = "none";
    btnSiguiente.style.display = "none";
    bloquesOcultos = [];

    const jugador = CONFIG.jugadores[indice];

    // Crear la imagen de fondo
    const img = document.createElement("img");
    img.src = CONFIG.pathImagenes + jugador.archivo;
    img.alt = "Jugador Secreto";
    contenedorImagen.appendChild(img);

    // Crear la capa de bloques que tapan la imagen
    for (let i = 0; i < TOTAL_BLOQUES; i++) {
        const bloque = document.createElement("div");
        bloque.classList.add("bloque-oculto");
        contenedorImagen.appendChild(bloque);
        bloquesOcultos.push(bloque);
    }
}

// Revelar un bloque aleatorio
function revelarUnPoco() {
    if (bloquesOcultos.length === 0) return;

    // Seleccionar un índice al azar de los bloques que quedan
    const indiceAleatorio = Math.floor(Math.random() * bloquesOcultos.length);
    const bloqueParaEliminar = bloquesOcultos[indiceAleatorio];

    // Animación de desaparición y remover del DOM
    bloqueParaEliminar.style.opacity = "0";
    setTimeout(() => bloqueParaEliminar.remove(), 300);

    // Quitarlo de nuestro array de control
    bloquesOcultos.splice(indiceAleatorio, 1);
}

// Revelar absolutamente todo
function revelarTodo() {
    bloquesOcultos.forEach(bloque => bloque.remove());
    bloquesOcultos = [];

    // Mostrar el nombre del jugador
    const jugador = CONFIG.jugadores[indiceActual];
    mensajeNombre.textContent = `¡Es ${jugador.nombre}!`;
    mensajeNombre.style.display = "block";

    // Mostrar botón para ir al siguiente
    btnSiguiente.style.display = "inline-block";
}

// Pasar al siguiente jugador
function siguienteJugador() {
    indiceActual++;
    cargarJugador(indiceActual);
}

// Event Listeners
btnRevelarPoco.addEventListener("click", revelarUnPoco);
btnRevelarTodo.addEventListener("click", revelarTodo);
btnSiguiente.addEventListener("click", siguienteJugador);

// Arrancar al cargar la página
window.onload = iniciarJuego;