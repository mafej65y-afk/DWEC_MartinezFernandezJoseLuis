/*
 * ============================================================
 *  EJERCICIO 4 · Números y redondeo
 *  Tema: Number y Math · Nivel: Fácil
 * ============================================================
 *
 * ENUNCIADO
 *
 * Crea una variable llamada numero con el valor 3.14159. Redondéalo usando:
 *
 *   - Math.round()  -> variable redondeado
 *   - Math.ceil()   -> variable haciaArriba
 *   - Math.floor()  -> variable haciaAbajo
 *
 * Muestra con console.log(), en ese orden, cada resultado.
 * Explica en un comentario del código las diferencias entre las tres funciones.
 *
 * RESULTADO ESPERADO en la Salida:
 *     3
 *     4
 *     3
 *
 * Escribe tu código debajo, guarda el fichero y recarga la página
 * del ejercicio en el navegador para ver la Salida y las comprobaciones.
 */

// ===== TU CÓDIGO =====
let numero = 3.14159;

/*
 * Diferencias:
 *  - Math.round() redondea al entero más cercano (si la parte decimal es
 *    0.5 o más sube, si no baja). 3.14159 -> 3
 *  - Math.ceil() redondea siempre hacia arriba (al entero mayor o igual).
 *    3.14159 -> 4
 *  - Math.floor() redondea siempre hacia abajo (al entero menor o igual).
 *    3.14159 -> 3
 */
let redondeado = Math.round(numero);
let haciaArriba = Math.ceil(numero);
let haciaAbajo = Math.floor(numero);

console.log(redondeado);
console.log(haciaArriba);
console.log(haciaAbajo);
