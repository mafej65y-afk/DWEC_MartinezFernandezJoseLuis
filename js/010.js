/*
 * ============================================================
 *  EJERCICIO 10 · Gestión de objetos anidados
 *  Tema: Objetos anidados · Nivel: Medio
 * ============================================================
 *
 * ENUNCIADO
 *
 * Crea un objeto llamado empresa con las siguientes propiedades:
 *
 *   - nombre (string)
 *   - ubicacion (objeto con pais y ciudad)
 *   - empleados (array con al menos 2 objetos, cada uno con nombre y puesto)
 *
 * Realiza las siguientes operaciones:
 *   1) Muestra la ciudad de la empresa.
 *   2) Añade un nuevo empleado al array.
 *   3) Muestra la lista de empleados en la consola.
 *
 * Escribe tu código debajo, guarda el fichero y recarga la página
 * del ejercicio en el navegador para ver la Salida y las comprobaciones.
 */

// ===== TU CÓDIGO =====
let empresa = {
  nombre: "Fiao Devs",
  ubicacion: {
    pais: "España",
    ciudad: "Córdoba"
  },
  empleados: [
    { nombre: "Ana López", puesto: "Diseñadora" },
    { nombre: "Carlos Ruiz", puesto: "Programador" }
  ]
};

// 1) Mostrar la ciudad
console.log("Ciudad: " + empresa.ubicacion.ciudad);

// 2) Añadir un nuevo empleado
empresa.empleados.push({ nombre: "Lucía Gómez", puesto: "Administradora de sistemas" });

// 3) Mostrar la lista de empleados
for (let i = 0; i < empresa.empleados.length; i++) {
  let e = empresa.empleados[i];
  console.log(e.nombre + " - " + e.puesto);
}
