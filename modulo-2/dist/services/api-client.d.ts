/**
 * Forma estándar de las respuestas de la API simulada (teoría del curso).
 */
export interface RespuestaAPI<T> {
    exito: boolean;
    datos: T;
    mensaje?: string;
}
/**
 * Simula una llamada a red/base de datos y devuelve una promesa tipada
 * con el envoltorio `RespuestaAPI<T>`.
 */
export declare function obtenerRecurso<T>(endpoint: string): Promise<RespuestaAPI<T>>;
/**
 * Cliente API orientado a objetos (alternativa equivalente al módulo de funciones).
 */
export declare class ClienteAPISimulado {
    obtenerRecurso<T>(endpoint: string): Promise<RespuestaAPI<T>>;
}
