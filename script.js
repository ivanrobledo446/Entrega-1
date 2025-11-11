// Simulador de Promedio de Notas

const NOTA_APROBACION = 6;

let nombreAlumno = "";
let cantidadMaterias = 0;
let notas = [];

// Función 1: Pedir datos del alumno
function pedirDatosAlumno() {
  nombreAlumno = prompt("Ingresar nombre del alumno:");
  cantidadMaterias = parseInt(prompt("Cuántas materias quiere ingresar?"));

  console.log("Alumno ingresado:", nombreAlumno);
  console.log("Cantidad de materias:", cantidadMaterias);
}

// Función 2: Cargar notas del alumno
function cargarNotas() {
  notas = [];

  for (let i = 1; i <= cantidadMaterias; i++) {
    let nota = parseFloat(prompt("Ingrese la nota de la materia " + i + ":"));
    notas.push(nota);
  }

  console.log("Notas cargadas:", notas);
}

// Función 3: Calcular el promedio
function calcularPromedio() {
  let suma = 0;

  for (let i = 0; i < notas.length; i++) {
    suma += notas[i];
  }

  let promedio = suma / notas.length;
  return promedio;
}

// Función 4: Mostrar resultados
function mostrarResultado(promedio) {
  console.log(
    "Promedio final del alumno " + nombreAlumno + ": " + promedio.toFixed(2)
  );

  if (promedio >= NOTA_APROBACION) {
    alert(
      "✅ El alumno " +
        nombreAlumno +
        " está APROBADO. Promedio: " +
        promedio.toFixed(2)
    );
    console.log("Resultado: APROBADO");
  } else {
    alert(
      "❌ El alumno " +
        nombreAlumno +
        " está DESAPROBADO. Promedio: " +
        promedio.toFixed(2)
    );
    console.log("Resultado: DESAPROBADO");
  }
}

// Flujo principal
function iniciarSimulador() {
  alert("Simulador de Promedio de Notas");

  let continuar = true;

  while (continuar) {
    pedirDatosAlumno();
    cargarNotas();

    let promedio = calcularPromedio();
    mostrarResultado(promedio);

    continuar = confirm("Desea ingresar otro alumno?");
  }

  console.log("Simulador finalizado.");
  alert("Simulador de Promedios de Notas finalizado");
}

iniciarSimulador();
