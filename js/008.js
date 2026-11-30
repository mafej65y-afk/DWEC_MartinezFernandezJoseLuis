/*
 * ============================================================
 *  EJERCICIO 8 · Filtros y transformaciones en arrays de objetos
 *  Tema: filter y map · Nivel: Medio
 * ============================================================
 *
 * ENUNCIADO
 *
 * Crea un array de objetos llamado productos con estos datos (propiedades
 * nombre, precio y disponible):
 *
 *   "Teclado"      15    true
 *   "Monitor"      120   true
 *   "Ratón"        10    false
 *   "Alfombrilla"  8     true
 *   "Webcam"       20    true
 *
 *   1) Filtra los productos que estén disponibles y cuyo precio sea menor de
 *      20 euros (variable filtrados).
 *   2) Transforma el array resultante para quedarte solo con los nombres
 *      (variable nombres).
 *
 * Muestra nombres con console.log().
 *
 * RESULTADO ESPERADO en la Salida:
 *     ["Teclado","Alfombrilla"]
 *
 * Escribe tu código debajo, guarda el fichero y recarga la página
 * del ejercicio en el navegador para ver la Salida y las comprobaciones.
 */

// ===== TU CÓDIGO =====
let productos = [
  { nombre: "Teclado", precio: 15, disponible: true },
  { nombre: "Monitor", precio: 120, disponible: true },
  { nombre: "Ratón", precio: 10, disponible: false },
  { nombre: "Alfombrilla", precio: 8, disponible: true },
  { nombre: "Webcam", precio: 20, disponible: true }
];

// 1) Disponibles y con precio menor de 20 €
let filtrados = productos.filter(function (p) {
  return p.disponible && p.precio < 20;
});

// 2) Solo los nombres
let nombres = filtrados.map(function (p) {
  return p.nombre;
});

console.log(nombres);
