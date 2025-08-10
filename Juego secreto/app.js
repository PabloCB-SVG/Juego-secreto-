//  Asigna texto a cualquier elemento del DOM
function asignarTextoElemento(selector, texto) {
    document.querySelector(selector).innerHTML = texto;
}

// Genera un número aleatorio único entre 1 y numeroMaximo
function generarNumeroSecreto() {
    if (listaNumerosSorteados.length >= numeroMaximo) {
        asignarTextoElemento(".texto__parrafo", "Todos los números posibles ya fueron sorteados.");
        document.querySelector("#btnIntentar").setAttribute("disabled", true);
        return;
    }

    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;

    if (listaNumerosSorteados.includes(numeroGenerado)) {
        return generarNumeroSecreto(); // Recursividad controlada
    } else {
        listaNumerosSorteados.push(numeroGenerado);
        return numeroGenerado;
    }
}

//  Limpia el campo de entrada
function limpiarCaja() {
    document.querySelector("#valorUsuario").value = "";
}

// Restablece el estado inicial del juego
function condicionesIniciales() {
    asignarTextoElemento("h1", "Juego del número secreto");
    asignarTextoElemento(".texto__parrafo", `Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    numeroIntentos = 1;
    document.querySelector("#btnIntentar").removeAttribute("disabled");
}

// Reinicia el juego y limpia el historial
function reiniciarJuego() {
    limpiarCaja();
    condicionesIniciales();
    document.querySelector("#reiniciar").setAttribute("disabled", true);
}

// Verifica el intento del usuario
function verificarIntento() {
    const valorUsuario = parseInt(document.querySelector("#valorUsuario").value);

    if (valorUsuario === numeroSecreto) {
        asignarTextoElemento(
            ".texto__parrafo",
            `¡Correcto! Lo lograste en ${numeroIntentos} ${numeroIntentos === 1 ? "vez" : "veces"} 🎉`
        );
        document.querySelector("#reiniciar").removeAttribute("disabled");
        document.querySelector("#btnIntentar").setAttribute("disabled", true);
    } else {
        const pista = valorUsuario > numeroSecreto
            ? "El número secreto es menor."
            : "El número secreto es mayor.";
        asignarTextoElemento(".texto__parrafo", pista);
        numeroIntentos++;
        limpiarCaja();
    }
}

// Eventos
document.querySelector("#btnIntentar").addEventListener("click", verificarIntento);
document.querySelector("#reiniciar").addEventListener("click", reiniciarJuego);

// 🟢 Inicialización
let numeroMaximo = 10;
let listaNumerosSorteados = [];
let numeroSecreto = 0;
let numeroIntentos = 1;
condicionesIniciales();
