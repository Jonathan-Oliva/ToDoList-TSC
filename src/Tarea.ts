export enum Estado {
  Pendiente = 1,
  EnCurso = 2,
  Terminada = 3,
  Cancelada = 4,
}

export enum Dificultad {
  Facil = 1,
  Medio = 2,
  Dificil = 3,
}

export interface ITarea {
  titulo: string;
  descripcion?: string;
  estado?: Estado;
  creacion?: Date;
  ultimaEdicion?: Date | null;
  vencimiento?: Date | null;
  dificultad?: Dificultad;
}

export class Tarea implements ITarea {
  titulo: string;
  descripcion: string;
  estado: Estado;
  creacion: Date;
  ultimaEdicion: Date | null;
  vencimiento: Date | null;
  dificultad: Dificultad;

  constructor({
    titulo,
    descripcion = "",
    estado = Estado.Pendiente,
    vencimiento = null,
    dificultad = Dificultad.Facil,
  }: {
    titulo: string;
    descripcion?: string;
    estado?: Estado;
    vencimiento?: string | Date | null;
    dificultad?: Dificultad;
  }) {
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

  editar({
    titulo,
    descripcion,
    estado,
    vencimiento,
    dificultad,
  }: Partial<ITarea>): void {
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

const tareas: Tarea[] = [];
export default tareas;
