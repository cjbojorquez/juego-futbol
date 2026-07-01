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

let listaJugadoresMezclada = []; // Aquí guardaremos la lista con orden aleatorio
let indiceActual = 0;
let bloquesOcultos = [];
const TOTAL_BLOQUES = 25; 

const contenedorImagen = document.getElementById("contenedor-imagen");
const btnRevelarPoco = document.getElementById("btn-poco");
const btnRevelarTodo = document.getElementById("btn-todo");
const btnSiguiente = document.getElementById("btn-siguiente");
const btnReiniciar = document.getElementById("btn-reiniciar");
const mensajeNombre = document.getElementById("mensaje-nombre");

// Función matemática para mezclar un array de forma aleatoria (Algoritmo Fisher-Yates)
function mezclarArray(array) {
    let arrayCopia = [...array]; // Clonamos el array original para no modificarlo permanente
    for (let i = arrayCopia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arrayCopia[i], arrayCopia[j]] = [arrayCopia[j], arrayCopia[i]];
    }
    return arrayCopia;
}

// Inicializar / Reiniciar el juego por completo
function reiniciarJuego() {
    indiceActual = 0;
    // Mezclamos la lista de jugadores para que cada partida sea distinta
    listaJugadoresMezclada = mezclarArray(CONFIG.jugadores); 
    cargarJugador(indiceActual);
}

// Cargar un jugador a la vez basado en la lista mezclada
function cargarJugador(indice) {
    if (indice >= listaJugadoresMezclada.length) {
        alert("¡Has terminado todos los jugadores disponibles! Haz clic en Reiniciar.");
        return;
    }

    // Limpiar pantalla y mensajes
    contenedorImagen.innerHTML = "";
    mensajeNombre.textContent = "";
    mensajeNombre.style.display = "none";
    btnSiguiente.style.display = "none";
    bloquesOcultos = [];

    const jugador = listaJugadoresMezclada[indice];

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

    const indiceAleatorio = Math.floor(Math.random() * bloquesOcultos.length);
    const bloqueParaEliminar = bloquesOcultos[indiceAleatorio];

    bloqueParaEliminar.style.opacity = "0";
    setTimeout(() => bloqueParaEliminar.remove(), 300);

    bloquesOcultos.splice(indiceAleatorio, 1);
}

// Revelar absolutamente todo
function revelarTodo() {
    bloquesOcultos.forEach(bloque => bloque.remove());
    bloquesOcultos = [];
    
    const jugador = listaJugadoresMezclada[indiceActual];
    mensajeNombre.textContent = `¡Es ${jugador.nombre}!`;
    mensajeNombre.style.display = "block";
    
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
btnReiniciar.addEventListener("click", reiniciarJuego); // Evento para el nuevo botón

// Arrancar al cargar la página llamando a reiniciarJuego
window.onload = reiniciarJuego;