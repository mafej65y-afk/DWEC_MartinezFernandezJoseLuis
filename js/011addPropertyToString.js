/*
 * ============================================================
 *  EJERCICIO 11 · ¿Puedo agregar una propiedad a un string?
 *  Tema: Primitivos · Nivel: Medio
 * ============================================================
 *
 * ENUNCIADO
 *
 * Considera el siguiente código:
 *
 *     let str = "Peter";
 *     str.test = 5;
 *     alert(str.test);
 *
 * ¿Funcionará? ¿Qué mostrará? ¿Por qué?
 *
 * Primero piensa tu respuesta, después copia el código en tu fichero .js,
 * pruébalo y contesta a las preguntas en comentarios dentro del código.
 *
 * Escribe tu código debajo, guarda el fichero y recarga la página
 * del ejercicio en el navegador para ver la Salida y las comprobaciones.
 */

// ===== TU CÓDIGO =====
let str = "Peter";
str.test = 5;
alert(str.test);

/*
 * ¿Funcionará? No da error (en modo no estricto), pero no guarda la propiedad.
 * ¿Qué mostrará? undefined
 *
 * ¿Por qué? str es un valor primitivo, no un objeto. Al hacer str.test = 5,
 * JavaScript crea un "objeto envoltorio" (String) temporal, le asigna la
 * propiedad test y lo destruye justo después. En la línea del alert se crea
 * otro envoltorio nuevo que no tiene la propiedad test, así que sale
 * undefined. Los primitivos no pueden guardar datos adicionales.
 * (En modo estricto, "use strict", la asignación lanzaría un TypeError.)
 */
