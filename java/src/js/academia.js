// Pedir el nombre del alimno y 3 calificaciones
// Examne, taller, proyecto
// calcular el  promedio, si el promedio es mayor a 7 aprobado
// caso contrario reprobado

const calcular_promedio = () => {
  let nombre = prompt("Ingrese el nombre del alumno: ");
  let examen = parseFloat(prompt("Ingrese la calificación del examen: "));
  let taller = parseFloat(prompt("Ingrese la calificación del taller: "));
  let proyecto = parseFloat(prompt("Ingrese la calificación del proyecto: "));

  let promedio = (examen + taller + proyecto) / 3;

  if (promedio >= 7) {
    console.log(
      `El alumno ${nombre} tiene un promedio de ${promedio.toFixed(2)} por lo que está aprobado.`,
    );
  } else {
    console.log(
      `El alumno ${nombre} tiene un promedio de ${promedio.toFixed(2)} por lo que está reprobado.`,
    );
  }
};

calcular_promedio();