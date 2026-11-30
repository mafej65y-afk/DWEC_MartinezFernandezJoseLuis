/*
 * ============================================================
 *  EJERCICIO 2 · Manipulación de cadenas de texto
 *  Tema: Strings · Nivel: Fácil
 * ============================================================
 *
 * ENUNCIADO
 *
 * Declara una cadena llamada nombreCompleto que contenga tu nombre completo
 * (nombre y apellidos). Usa los métodos apropiados para:
 *
 *   1) Convertir todo el texto a mayúsculas (variable mayusculas).
 *   2) Obtener la cantidad de caracteres (variable longitud).
 *   3) Extraer tus apellidos usando substring() o slice() (variable apellido).
 *
 * Muestra con console.log(), en este orden: mayusculas, longitud y apellido.
 *
 * Escribe tu código debajo, guarda el fichero y recarga la página
 * del ejercicio en el navegador para ver la Salida y las comprobaciones.
 */

// ===== TU CÓDIGO =====
let nombreCompleto = "José Luis Martínez Fernández";

// 1) Todo en mayúsculas
let mayusculas = nombreCompleto.toUpperCase();

// 2) Cantidad de caracteres
let longitud = nombreCompleto.length;

// 3) Apellidos: desde donde empieza "Martínez" hasta el final
let apellido = nombreCompleto.slice(nombreCompleto.indexOf("Martínez"));

console.log(mayusculas);
console.log(longitud);
console.log(apellido);
