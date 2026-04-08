import type { Asignatura } from "./asignatura.js";

export interface MatriculaActiva {
  readonly tipo: "ACTIVA";
  asignaturas: Asignatura[];
}

export interface MatriculaSuspendida {
  readonly tipo: "SUSPENDIDA";
  /** Motivo por el que la matrícula quedó suspendida. */
  motivoSuspension: string;
}

export interface MatriculaFinalizada {
  readonly tipo: "FINALIZADA";
  /** Nota media ponderada al cerrar la matrícula. */
  notaMedia: number;
}

export type EstadoMatricula =
  | MatriculaActiva
  | MatriculaSuspendida
  | MatriculaFinalizada;

export function generarReporte(estado: EstadoMatricula): string {
  switch (estado.tipo) {
    case "ACTIVA": {
      const n = estado.asignaturas.length;
      const lista = estado.asignaturas.map((a) => a.nombre).join(", ");
      return `Matrícula activa con ${n} asignatura(s): ${lista || "(ninguna)"}.`;
    }
    case "SUSPENDIDA":
      return `Matrícula suspendida. Motivo: ${estado.motivoSuspension}`;
    case "FINALIZADA":
      return `Matrícula finalizada. Nota media: ${estado.notaMedia.toFixed(2)}.`;
    default: {
      const exhaustivo: never = estado;
      return exhaustivo;
    }
  }
}
