/*
 * ============================================================
 *  EJERCICIO 14 · Redondear correctamente
 *  Tema: Decimales · Nivel: Ampliación
 * ============================================================
 *
 * ENUNCIADO
 *
 * Según la documentación, Math.round y toFixed redondean al número más cercano:
 * de 0 a 4 hacia abajo y de 5 a 9 hacia arriba. Por ejemplo:
 *
 *     alert( 1.35.toFixed(1) ); // 1.4
 *
 * En el ejemplo similar que sigue:
 *
 *     alert( 6.35.toFixed(1) ); // 6.3
 *
 * ¿Por qué 6.35 se redondea a 6.3 y no a 6.4? ¿Cómo redondear 6.35 de manera
 * correcta?
 *
 * Explica el motivo en un comentario y crea una función llamada redondear que
 * reciba un número y DEVUELVA ese número redondeado correctamente a un decimal
 * (de tipo number). Muestra con alert() el resultado de redondear(6.35).
 *
 * Escribe tu código debajo, guarda el fichero y recarga la página
 * del ejercicio en el navegador para ver la Salida y las comprobaciones.
 */

// ===== TU CÓDIGO =====
/*
 * ¿Por qué 6.35 se redondea a 6.3? Porque 6.35 no se puede guardar exacto en
 * binario (es una fracción periódica en base 2). Internamente se almacena como
 * 6.34999999999999964473..., y al redondear a un decimal ese valor queda más
 * cerca de 6.3. Con 1.35 pasa lo contrario: se guarda como 1.35000000000000008882
 * y por eso sube a 1.4.
 *
 * ¿Cómo redondearlo bien? Multiplicamos por 10 para pasar el decimal a la
 * parte entera (6.35 * 10 = 63.5, valor que sí es exacto), redondeamos con
 * Math.round al entero más cercano (64) y volvemos a dividir entre 10 (6.4).
 */
function redondear(num) {
  return Math.round(num * 10) / 10;
}

alert(redondear(6.35)); // 6.4
