/*
 * ============================================================
 *  EJERCICIO 13 · Sumar los números del visitante
 *  Tema: Conversión de tipos · Nivel: Medio
 * ============================================================
 *
 * ENUNCIADO
 *
 * Crea una función llamada sumVisitorNumbers que pida al visitante dos números
 * con prompt() (uno en cada prompt) y muestre su suma con alert() (solo el
 * resultado). Después llama a la función una vez.
 *
 * P.D. Hay una trampa con los tipos de valores.
 *
 * Escribe tu código debajo, guarda el fichero y recarga la página
 * del ejercicio en el navegador para ver la Salida y las comprobaciones.
 */

// ===== TU CÓDIGO =====
/*
 * La trampa: prompt() siempre devuelve un string. Si sumamos directamente,
 * "1" + "2" concatena y da "12". Hay que convertir a número antes (con + o
 * Number()) para que sume y dé 3.
 */
function sumVisitorNumbers() {
  let a = +prompt("Primer número:", "");
  let b = +prompt("Segundo número:", "");
  alert(a + b);
}

sumVisitorNumbers();
