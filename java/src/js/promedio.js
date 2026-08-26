const nombre = prompt("Ingrese su nombre:");
const carrera = prompt("Ingrese su carrera:");
const nota1 = parseFloat(prompt("Ingrese la primera nota:"));
const nota2 = parseFloat(prompt("Ingrese la segunda nota:"));
const nota3 = parseFloat(prompt("Ingrese la tercera nota:"));

const promedio = (nota1 + nota2 + nota3) / 3;


console.log(`Nombre: ${nombre}`);
console.log(`Carrera: ${carrera}`);
console.log(`Promedio: ${promedio.toFixed(2)}`); 

if (promedio >= 50) {
    console.log(`${nombre} aprueba la materia.`);
} else {
    console.log(`${nombre} no aprueba la materia.`);
}