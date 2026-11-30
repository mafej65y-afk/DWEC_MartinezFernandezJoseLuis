/*
 * ============================================================
 *  EJERCICIO 19 · Primera letra en mayúscula
 *  Tema: Strings · Nivel: Fácil
 * ============================================================
 *
 * ENUNCIADO
 *
 * Escribe una función ucFirst(str) que DEVUELVA el string str con el primer
 * carácter en mayúscula. Si recibe un string vacío, debe devolver un string
 * vacío. Por ejemplo:
 *
 *     ucFirst("john") == "John";
 *
 * Muestra con alert() el resultado de ucFirst("john").
 *
 * Escribe tu código debajo, guarda el fichero y recarga la página
 * del ejercicio en el navegador para ver la Salida y las comprobaciones.
 */

// ===== TU CÓDIGO =====
function ucFirst(str) {
  // Si el string está vacío no hay primer carácter: lo devolvemos tal cual
  if (!str) return str;

  return str[0].toUpperCase() + str.slice(1);
}

alert(ucFirst("john")); // John
