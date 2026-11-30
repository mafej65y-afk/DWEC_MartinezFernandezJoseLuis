/*
 * ============================================================
 *  EJERCICIO 18 · Número aleatorio entero
 *  Tema: Math.random · Nivel: Ampliación
 * ============================================================
 *
 * ENUNCIADO
 *
 * Crea una función randomInteger(min, max) que DEVUELVA un número entero
 * aleatorio entre min y max, incluyendo ambos como valores posibles. Todos los
 * números del intervalo deben aparecer con la misma probabilidad. Ejemplos:
 *
 *     alert( randomInteger(1, 5) ); // 1
 *     alert( randomInteger(1, 5) ); // 3
 *     alert( randomInteger(1, 5) ); // 5
 *
 * Prueba tu función con esos tres alert.
 *
 * Escribe tu código debajo, guarda el fichero y recarga la página
 * del ejercicio en el navegador para ver la Salida y las comprobaciones.
 */

// ===== TU CÓDIGO =====
// Generamos un decimal en [min, max + 1) y lo redondeamos hacia abajo con
// Math.floor. Así cada entero de min a max ocupa un tramo de igual tamaño
// y todos salen con la misma probabilidad. (Con Math.round los extremos
// saldrían la mitad de veces que el resto.)
function randomInteger(min, max) {
  return Math.floor(min + Math.random() * (max + 1 - min));
}

alert(randomInteger(1, 5));
alert(randomInteger(1, 5));
alert(randomInteger(1, 5));
