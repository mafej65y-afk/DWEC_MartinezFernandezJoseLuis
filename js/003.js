/*
 * ============================================================
 *  EJERCICIO 3 · Uso básico de arrays
 *  Tema: Arrays · Nivel: Fácil
 * ============================================================
 *
 * ENUNCIADO
 *
 * Crea un array llamado frutas con estos tres elementos:
 * "manzana", "plátano", "naranja".
 *
 * Realiza las siguientes operaciones:
 *   1) Añade "fresa" al final del array.
 *   2) Elimina el primer elemento del array.
 *
 * Muestra con console.log() el array resultante y, en otra línea, el número de
 * elementos que contiene.
 *
 * RESULTADO ESPERADO en la Salida:
 *     ["plátano","naranja","fresa"]
 *     3
 *
 * Escribe tu código debajo, guarda el fichero y recarga la página
 * del ejercicio en el navegador para ver la Salida y las comprobaciones.
 */

// ===== TU CÓDIGO =====
let frutas = ["manzana", "plátano", "naranja"];

// 1) Añadir "fresa" al final
frutas.push("fresa");

// 2) Eliminar el primer elemento
frutas.shift();

console.log(frutas);
console.log(frutas.length);
