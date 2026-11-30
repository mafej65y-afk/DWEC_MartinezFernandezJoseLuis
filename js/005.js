/*
 * ============================================================
 *  EJERCICIO 5 · Iteración y búsqueda en arrays
 *  Tema: Arrays · Nivel: Medio
 * ============================================================
 *
 * ENUNCIADO
 *
 * Dado el array de números [3, 7, 2, 8, 1, 4, 10] (llámalo numeros):
 *
 *   1) Encuentra el valor más alto (variable maximo) y el más bajo (variable
 *      minimo) utilizando Math.max() y Math.min().
 *   2) Utiliza un bucle for para sumar todos los elementos (variable suma).
 *
 * Muestra con console.log(), en este orden: maximo, minimo y suma.
 *
 * RESULTADO ESPERADO en la Salida:
 *     10
 *     1
 *     35
 *
 * Escribe tu código debajo, guarda el fichero y recarga la página
 * del ejercicio en el navegador para ver la Salida y las comprobaciones.
 */

// ===== TU CÓDIGO =====
let numeros = [3, 7, 2, 8, 1, 4, 10];

// 1) Máximo y mínimo con el operador spread
let maximo = Math.max(...numeros);
let minimo = Math.min(...numeros);

// 2) Suma con un bucle for
let suma = 0;
for (let i = 0; i < numeros.length; i++) {
  suma += numeros[i];
}

console.log(maximo);
console.log(minimo);
console.log(suma);
