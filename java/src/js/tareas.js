

// Seleccionar todos los elementos HTML
const inputTarea = document.getElementById("nuevaTarea");
const btnAgregar = document.getElementById("agregarTareaBtn"); // CORREGIDO: 'agregar' con minúscula según tu HTML
const liTareas = document.querySelector("#tareas");
const parrafoMensaje = document.querySelector("#mensaje");

// Función para agregar tarea
const agregarTarea = () => {
    const textoInput = inputTarea.value.trim();
    
    // Validar que el input tarea tenga texto
    if (!textoInput) {
        parrafoMensaje.textContent = "Debes ingresar una tarea";
        return;
    }
    
    parrafoMensaje.textContent = "";
    
    const lista = document.createElement("li");
    lista.classList.add("tarea");
    
    lista.innerHTML = `<span>${textoInput}</span>
                       <button class="eliminarBtn">Eliminar</button>`;
                       
    liTareas.appendChild(lista);
    inputTarea.value = "";

    // Añadir o manejar eventos

    // CORREGIDO: Selecciona el span y alterna '.tarea-completada' según tu CSS
    const spanTexto = lista.querySelector("span");
    spanTexto.addEventListener("click", () => {
        spanTexto.classList.toggle("tarea-completada");
    });

    lista.querySelector(".eliminarBtn").addEventListener("click", () => {
        lista.remove();
    });
};

// Escuchar el evento click en el botón de agregar
btnAgregar.addEventListener("click", agregarTarea);


