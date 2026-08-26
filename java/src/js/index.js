const divDatos = document.getElementById("imprimir_datos");

const mostrar_datos=()=>{
    const nombre = document.getElementById("name").value;
    const inputDireccion = document.querySelector("#direccion").value;
    const inputEmail = document.getElementById("email").value;

    divDatos.innerHTML= `
        <h2>Datos del cliente</h2>
        <p>Nombre: ${inputName} </p>
        <p>Dirección: ${inputDireccion} </p>
        <p>Email: ${inputEmail} </p>`;
};