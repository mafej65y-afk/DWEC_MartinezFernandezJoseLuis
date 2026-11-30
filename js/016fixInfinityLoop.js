/*
 * ============================================================
 *  EJERCICIO 16 · Arreglar un bucle infinito
 *  Tema: Decimales · Nivel: Ampliación
 * ============================================================
 *
 * ENUNCIADO
 *
 * Este bucle es infinito. Nunca termina, ¿por qué?
 *
 *     let i = 0;
 *     while (i != 10) {
 *       i += 0.2;
 *     }
 *
 * ¡OJO! No lo ejecutes tal cual: bloquearía la pestaña del navegador.
 *
 * Explica el motivo en un comentario y escribe una versión corregida que guarde
 * en un array llamado valores todos los valores de 0 a 10 avanzando de 0.2 en
 * 0.2 (ambos incluidos). El último valor debe ser exactamente 10.
 *
 * Escribe tu código debajo, guarda el fichero y recarga la página
 * del ejercicio en el navegador para ver la Salida y las comprobaciones.
 */

// ===== TU CÓDIGO =====
/*
 * ¿Por qué es infinito? 0.2 no se puede representar exacto en binario, así
 * que cada suma acumula un pequeño error de precisión. i nunca vale
 * exactamente 10 (pasa por 9.999999999999998 y luego 10.199999999999998),
 * por lo que la condición i != 10 siempre es verdadera y el bucle no acaba.
 *
 * Solución: no comparar decimales con != y no ir acumulando el error.
 * Usamos un contador entero (0 a 50 pasos) y calculamos cada valor
 * dividiendo entre 5 (k / 5 = k * 0.2), así el último es exactamente 10.
 */
let valores = [];

for (let k = 0; k <= 50; k++) {
  valores.push(k / 5);
}

console.log(valores);
