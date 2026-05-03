/*empiezo con la calculadora */
/* cambié la calcu */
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
    
    if (precioBase === 0) return; 

    let precioFinal = precioBase;

    /* Si el switch está activo, se suma el 15% */
    if (checkTarjeta.checked) {
        precioFinal = precioBase * 1.15;
    }
/* ir al medico, me siento mal */ 
    /*muestro el precio con max 2 decimales */
    displayTotal.innerText = precioFinal.toFixed(2);
}


/* agrego la lista de tareas */ 

const tareaInput = document.getElementById('tareaInput');
const btnAgregar = document.getElementById('btnAgregar');
const listaTareas = document.getElementById('listaTareas');

// Arreglo para almacenar los datos (Requisito: Uso de Arreglos)
let misTareas = [];

// Función para agregar una tarea
btnAgregar.onclick = function() {
    const texto = tareaInput.value.trim();
    
    if (texto !== "") {
        const nuevaTarea = {
            id: Date.now(),
            texto: texto,
            completada: false
        };
        
        misTareas.push(nuevaTarea);
        tareaInput.value = ""; // Limpiar el campo
        renderizarTareas();
    }
};

// Función para mostrar las tareas en el HTML (Manipulación del DOM)
function renderizarTareas() {
    listaTareas.innerHTML = ""; // Limpiar antes de redibujar
    
    misTareas.forEach(tarea => {
        const li = document.createElement('li');
        li.className = `list-group-item d-flex justify-content-between align-items-center`;
        
        // Aplicar estilo si está completada
        const estiloTexto = tarea.completada ? 'text-decoration-line-through text-muted' : '';
        
        li.innerHTML = `
            <span class="${estiloTexto}" style="cursor:pointer" onclick="alternarTarea(${tarea.id})">
                ${tarea.texto}
            </span>
            <div>
                <button class="btn btn-sm btn-outline-success me-1" onclick="alternarTarea(${tarea.id})">✓</button>
                <button class="btn btn-sm btn-outline-danger" onclick="borrarTarea(${tarea.id})">✕</button>
            </div>
        `;
        listaTareas.appendChild(li);
    });
}

// Función para marcar/desmarcar (Interactividad)
function alternarTarea(id) {
    misTareas = misTareas.map(t => {
        if (t.id === id) t.completada = !t.completada;
        return t;
    });
    renderizarTareas();
}

// Función para eliminar (Requisito: Eliminar tareas)
function borrarTarea(id) {
    misTareas = misTareas.filter(t => t.id !== id);
    renderizarTareas();
}
/*me gustaría agregar más cosas, pero se vienen los parciales*/