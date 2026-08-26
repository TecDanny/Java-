// *Variables*
let nombre = "Juanito";
let apellido = "Silva";
let edad = 20;

// *Constantes*
const carrera = "Desarrollo Software";

console.log("Mi nombre es: ", nombre);
// *Template o interpolacion de cadenas - moderna*
console.log(`Mi nombre es ${nombre} ${apellido} y tengo ${edad} años`);

// *alert(`Mi nombre es ${nombre} ${apellido} y tengo ${edad} años`)



let numero1 = 10;
let numero2 = 5;
let resultado = numero1 / numero2;

console.log(`El resultado de la division es: ${resultado}`);

// *Arreglos - listas

const alumnos = ["Dennis", "Lesie", "Mario", "Jhon"];

console.log(alumnos[1]);

console.log(alumnos);

for(const alumno of alumnos){
  console.log(alumno);
}

// OBJETOS
const persona = {
  nombre: "Pablito",
  edad: 16,
  ciudad: "Quito"
};

console.log(persona);
console.log(persona.nombre);
console.log(persona.ciudad);