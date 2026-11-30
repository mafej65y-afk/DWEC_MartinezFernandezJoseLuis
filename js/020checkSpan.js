/*
 * ============================================================
 *  EJERCICIO 20 · Detectar spam
 *  Tema: Strings · Nivel: Medio
 * ============================================================
 *
 * ENUNCIADO
 *
 * Escribe una función checkSpam(str) que DEVUELVA true si str contiene
 * "viagra" o "XXX", y false en caso contrario. La función no debe distinguir
 * entre mayúsculas y minúsculas:
 *
 *     checkSpam('compra ViAgRA ahora') == true
 *     checkSpam('xxxxx gratis') == true
 *     checkSpam("coneja inocente") == false
 *
 * Muestra con console.log() el resultado de esos tres ejemplos, en ese orden.
 *
 * RESULTADO ESPERADO en la Salida:
 *     true
 *     true
 *     false
 *
 * Escribe tu código debajo, guarda el fichero y recarga la página
 * del ejercicio en el navegador para ver la Salida y las comprobaciones.
 */

// ===== TU CÓDIGO =====
function checkSpam(str) {
  // Pasamos todo a minúsculas para no distinguir mayúsculas y minúsculas
  let minus = str.toLowerCase();
  return minus.includes("viagra") || minus.includes("xxx");
}

console.log(checkSpam("compra ViAgRA ahora"));
console.log(checkSpam("xxxxx gratis"));
console.log(checkSpam("coneja inocente"));
