// empiezo con la calculadora 
const display = document.getElementById('display');

function agregarAlDisplay(valor) {
    if (display.value === "0") display.value = "";
    display.value += valor;
}

function limpiar() {
    display.value = "0";
}

function borrarUno() {
    display.value = display.value.slice(0, -1);
    if (display.value === "") display.value = "0";
}

function calcular() {
    try {
        // eval() realiza la operación matemática del string
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
        setTimeout(limpiar, 1500);
    }
}