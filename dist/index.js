import promptSync from "prompt-sync";
const prompt = promptSync();
import { pedirTarea, verTareas, buscarTarea } from "./funciones.js";
function menuPrincipal() {
    let salir = false;
    while (!salir) {
        console.log("\n¿Qué deseas hacer?");
        console.log("1. Ver mis tareas");
        console.log("2. Buscar una tarea");
        console.log("3. Agregar tarea");
        console.log("0. Salir");
        const opcion = prompt("Seleccione una opción: ").trim();
        switch (opcion) {
            case "1":
                verTareas();
                break;
            case "2":
                buscarTarea();
                break;
            case "3":
                pedirTarea();
                break;
            case "0":
                salir = true;
                console.log("¡Hasta luego!");
                break;
            default:
                console.log("Opción no válida. Intente de nuevo.");
        }
    }
}
const nombreUsuario = prompt("¿Cuál es tu nombre? ").trim();
console.log(`\nHola ${nombreUsuario}`);
menuPrincipal();
//# sourceMappingURL=index.js.map