/*
 * ============================================================
 *  EJERCICIO 12 · Una curiosidad con los números
 *  Tema: Number · Nivel: Medio
 * ============================================================
 *
 * ENUNCIADO
 *
 * Prueba a ejecutar esto:
 *
 *     alert( 9999999999999999 );
 *
 * ¿Qué está pasando? ¿Por qué?
 *
 * Contesta a las preguntas en comentarios dentro del código.
 *
 * Escribe tu código debajo, guarda el fichero y recarga la página
 * del ejercicio en el navegador para ver la Salida y las comprobaciones.
 */

// ===== TU CÓDIGO =====
alert(9999999999999999);

/*
 * ¿Qué está pasando? Se muestra 10000000000000000 en lugar de 9999999999999999.
 *
 * ¿Por qué? Los números en JavaScript se guardan en formato de coma flotante
 * de 64 bits (IEEE-754). Solo hay 52 bits para los dígitos, así que como
 * mucho se representan con exactitud enteros hasta 2^53 - 1
 * (Number.MAX_SAFE_INTEGER = 9007199254740991). 9999999999999999 es mayor y
 * no cabe exacto: se pierde precisión y se guarda el valor representable
 * más cercano, que es 10000000000000000. No da error, simplemente redondea.
 * Para enteros tan grandes habría que usar BigInt (9999999999999999n).
 */
