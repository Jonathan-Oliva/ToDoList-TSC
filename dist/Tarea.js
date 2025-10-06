export var Estado;
(function (Estado) {
    Estado[Estado["Pendiente"] = 1] = "Pendiente";
    Estado[Estado["EnCurso"] = 2] = "EnCurso";
    Estado[Estado["Terminada"] = 3] = "Terminada";
    Estado[Estado["Cancelada"] = 4] = "Cancelada";
})(Estado || (Estado = {}));
export var Dificultad;
(function (Dificultad) {
    Dificultad[Dificultad["Facil"] = 1] = "Facil";
    Dificultad[Dificultad["Medio"] = 2] = "Medio";
    Dificultad[Dificultad["Dificil"] = 3] = "Dificil";
})(Dificultad || (Dificultad = {}));
export class Tarea {
    constructor({ titulo, descripcion = "", estado = Estado.Pendiente, vencimiento = null, dificultad = Dificultad.Facil, }) {
        if (!titulo || typeof titulo !== "string" || titulo.length === 0 || titulo.length > 100) {
            throw new Error("El título es obligatorio, debe ser un string y tener máximo 100 caracteres.");
        }
        if (descripcion && descripcion.length > 500) {
            throw new Error("La descripción debe tener máximo 500 caracteres.");
        }
        if (!Object.values(Estado).includes(estado)) {
            throw new Error("El estado debe ser 1 (pendiente), 2 (en curso), 3 (terminada) o 4 (cancelada).");
        }
        if (!Object.values(Dificultad).includes(dificultad)) {
            throw new Error("La dificultad debe ser 1 (fácil), 2 (medio) o 3 (difícil).");
        }
        this.titulo = titulo;
        this.descripcion = descripcion;
        this.estado = estado;
        this.creacion = new Date();
        this.ultimaEdicion = null;
        this.vencimiento = vencimiento ? new Date(vencimiento) : null;
        this.dificultad = dificultad;
    }
    editar({ titulo, descripcion, estado, vencimiento, dificultad, }) {
        let editado = false;
        if (titulo && titulo.length <= 100) {
            this.titulo = titulo;
            editado = true;
        }
        if (descripcion && descripcion.length <= 500) {
            this.descripcion = descripcion;
            editado = true;
        }
        if (estado && Object.values(Estado).includes(estado)) {
            this.estado = estado;
            editado = true;
        }
        if (vencimiento) {
            this.vencimiento = new Date(vencimiento);
            editado = true;
        }
        if (dificultad && Object.values(Dificultad).includes(dificultad)) {
            this.dificultad = dificultad;
            editado = true;
        }
        if (editado) {
            this.ultimaEdicion = new Date();
        }
    }
}
const tareas = [];
export default tareas;
//# sourceMappingURL=Tarea.js.map