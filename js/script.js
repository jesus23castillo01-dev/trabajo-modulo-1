// empiezo con la calculadora 
// cambié la calcu
const display = document.getElementById('display');
let precioBase = 0;

function seleccionarPlan(precio, nombrePlan) {
    precioBase = precio;
    document.getElementById('planTxt').innerText = nombrePlan;
    actualizarPrecio();
}

function actualizarPrecio() {
    const checkTarjeta = document.getElementById('checkTarjeta');
    const displayTotal = document.getElementById('totalPrecio');
    
    if (precioBase === 0) return; // No hace nada si no eligió plan

    let precioFinal = precioBase;

    // Si el switch está activo, sumamos el 15%
    if (checkTarjeta.checked) {
        precioFinal = precioBase * 1.15;
    }

    // Mostramos el precio con máximo 2 decimales
    displayTotal.innerText = precioFinal.toFixed(2);
}