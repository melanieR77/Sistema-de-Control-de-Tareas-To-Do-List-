// 1. Enum EstadoTarea
enum EstadoTarea {
  PENDIENTE = "PENDIENTE",
  EN_PROGRESO = "EN_PROGRESO",
  COMPLETADA = "COMPLETADA",
}

// 2. Interface Tarea
interface Tarea {
  id: number;
  descripcion: string;
  estado: EstadoTarea;
  fechaLimite?: string;
}

// 3. Arreglo de tareas
const tareas: Tarea[] = [
  { id: 1, descripcion: "Diseñar mockup de pantalla principal", estado: EstadoTarea.COMPLETADA, fechaLimite: "2025-04-10" },
  { id: 2, descripcion: "Configurar base de datos", estado: EstadoTarea.EN_PROGRESO, fechaLimite: "2025-05-01" },
  { id: 3, descripcion: "Implementar autenticación de usuarios", estado: EstadoTarea.EN_PROGRESO },
  { id: 4, descripcion: "Escribir pruebas unitarias", estado: EstadoTarea.PENDIENTE, fechaLimite: "2025-05-20" },
  { id: 5, descripcion: "Documentar la API REST", estado: EstadoTarea.PENDIENTE },
  { id: 6, descripcion: "Desplegar en servidor de producción", estado: EstadoTarea.PENDIENTE, fechaLimite: "2025-06-01" },
  { id: 7, descripcion: "Revisión de código con el equipo", estado: EstadoTarea.COMPLETADA },
];

// 4. Función que filtra tareas por estado
function filtrarTareasPorEstado(arreglo: Tarea[], estado: EstadoTarea): Tarea[] {
  return arreglo.filter((tarea) => tarea.estado === estado);
}

// 5. Mostrar resultados
const pendientes = filtrarTareasPorEstado(tareas, EstadoTarea.PENDIENTE);
const enProgreso = filtrarTareasPorEstado(tareas, EstadoTarea.EN_PROGRESO);
const completadas = filtrarTareasPorEstado(tareas, EstadoTarea.COMPLETADA);

console.log("Tareas pendientes:", pendientes.length);
console.log("Tareas en progreso:", enProgreso.length);
console.log("Tareas completadas:", completadas.length);

console.log("\nDetalle pendientes:");
pendientes.forEach((t) => console.log(`  - [${t.id}] ${t.descripcion}${t.fechaLimite ? " | Límite: " + t.fechaLimite : ""}`));

console.log("\nDetalle en progreso:");
enProgreso.forEach((t) => console.log(`  - [${t.id}] ${t.descripcion}${t.fechaLimite ? " | Límite: " + t.fechaLimite : ""}`));

console.log("\nDetalle completadas:");
completadas.forEach((t) => console.log(`  - [${t.id}] ${t.descripcion}${t.fechaLimite ? " | Límite: " + t.fechaLimite : ""}`));