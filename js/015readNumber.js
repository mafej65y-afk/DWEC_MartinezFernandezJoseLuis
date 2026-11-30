/*
 * ============================================================
 *  EJERCICIO 15 · Leer un número válido
 *  Tema: Validación · Nivel: Ampliación
 * ============================================================
 *
 * ENUNCIADO
 *
 * Crea una función llamada readNumber que pida un número con prompt() hasta que
 * el visitante introduzca un valor numérico válido. El valor resultante debe
 * devolverse como number.
 *
 * El visitante también puede detener el proceso introduciendo una línea vacía o
 * pulsando "Cancelar". En ese caso la función debe devolver null.
 *
 * Al final de tu fichero, prueba la función mostrando con alert() lo que
 * devuelve.
 *
 * Escribe tu código debajo, guarda el fichero y recarga la página
 * del ejercicio en el navegador para ver la Salida y las comprobaciones.
 */

// ===== TU CÓDIGO =====
function readNumber() {
  let num;

  do {
    num = prompt("Introduce un número:", "");

    // Cancelar (null) o línea vacía: se detiene el proceso
    if (num === null || num.trim() === "") {
      return null;
    }
    // isFinite convierte a número y comprueba que no sea NaN ni Infinity
  } while (!isFinite(num));

  return +num;
}

alert(readNumber());
