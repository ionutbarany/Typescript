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
export type EstadoMatricula = MatriculaActiva | MatriculaSuspendida | MatriculaFinalizada;
export declare function generarReporte(estado: EstadoMatricula): string;
