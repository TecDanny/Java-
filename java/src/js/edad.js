const nombre = prompt("¿Cuál es tu nombre?");;
console.log(`Hola ${nombre}`);
alert(`Hola ${nombre}`);
document.writeln

const edad = parseInt(prompt("¿Cuál es tu edad?"));
function calcular_edad(nombre, edad) {
    if(edad >= 18){
    console.log(`${nombre} Es mayor de edad`);
}else{
    console.log(`${nombre} Es menor de edad`);
}
}

calcular_edad(nombre, edad);
