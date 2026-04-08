/**
 * Representa una asignatura (materia) del plan de estudios.
 */
export interface Asignatura {
    readonly id: string;
    nombre: string;
    codigo: string;
    creditos: number;
}
