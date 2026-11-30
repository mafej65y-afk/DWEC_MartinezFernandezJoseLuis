/*
 * ============================================================
 *  EJERCICIO 6 · Manipulación de objetos
 *  Tema: Objetos · Nivel: Medio
 * ============================================================
 *
 * ENUNCIADO
 *
 * Crea un objeto llamado estudiante con las propiedades nombre, edad (con valor
 * 20) y carrera.
 *
 *   1) Agrega al objeto un método llamado mostrarInfo que muestre por consola el
 *      nombre, la edad y la carrera del estudiante.
 *   2) Llama a estudiante.mostrarInfo().
 *   3) Cambia la propiedad edad a 21 y vuelve a mostrar la información.
 *
 * Escribe tu código debajo, guarda el fichero y recarga la página
 * del ejercicio en el navegador para ver la Salida y las comprobaciones.
 */

// ===== TU CÓDIGO =====
let estudiante = {
  nombre: "José Luis",
  edad: 20,
  carrera: "Desarrollo de Aplicaciones Web",

  // 1) Método que muestra la información del estudiante
  mostrarInfo: function () {
    console.log("Nombre: " + this.nombre + " | Edad: " + this.edad + " | Carrera: " + this.carrera);
  }
};

// 2) Mostrar la información
estudiante.mostrarInfo();

// 3) Cambiar la edad y volver a mostrarla
estudiante.edad = 21;
estudiante.mostrarInfo();
