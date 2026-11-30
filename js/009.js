/*
 * ============================================================
 *  EJERCICIO 9 · Reducción de arrays
 *  Tema: reduce · Nivel: Fácil
 * ============================================================
 *
 * ENUNCIADO
 *
 * Dado el array de números [10, 20, 30, 40, 50] (llámalo numeros):
 *
 *   1) Utiliza el método reduce() para obtener la suma total (variable suma).
 *   2) Modifica el código para obtener el producto de todos los números
 *      (variable producto).
 *
 * Muestra con console.log(), en este orden: suma y producto.
 *
 * RESULTADO ESPERADO en la Salida:
 *     150
 *     12000000
 *
 * Escribe tu código debajo, guarda el fichero y recarga la página
 * del ejercicio en el navegador para ver la Salida y las comprobaciones.
 */

// ===== TU CÓDIGO =====
let numeros = [10, 20, 30, 40, 50];

// 1) Suma total con reduce (empezando en 0)
let suma = numeros.reduce(function (acumulado, actual) {
  return acumulado + actual;
}, 0);

// 2) Producto de todos (empezando en 1, el elemento neutro de la multiplicación)
let producto = numeros.reduce(function (acumulado, actual) {
  return acumulado * actual;
}, 1);

console.log(suma);
console.log(producto);
