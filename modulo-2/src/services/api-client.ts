/**
 * Forma estándar de las respuestas de la API simulada (teoría del curso).
 */
export interface RespuestaAPI<T> {
  exito: boolean;
  datos: T;
  mensaje?: string;
}

const RETRASO_SIMULADO_MS = 250;

function retraso(): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, RETRASO_SIMULADO_MS);
  });
}

/**
 * Simula una llamada a red/base de datos y devuelve una promesa tipada
 * con el envoltorio `RespuestaAPI<T>`.
 */
export async function obtenerRecurso<T>(
  endpoint: string
): Promise<RespuestaAPI<T>> {
  await retraso();

  // Simulación mínima: el cuerpo real dependería del endpoint en un sistema completo.
  return {
    exito: true,
    // En una implementación real, aquí se parsearía la respuesta al tipo T.
    datos: {} as T,
    mensaje: `Recurso solicitado: ${endpoint}`,
  };
}

/**
 * Cliente API orientado a objetos (alternativa equivalente al módulo de funciones).
 */
export class ClienteAPISimulado {
  async obtenerRecurso<T>(endpoint: string): Promise<RespuestaAPI<T>> {
    return obtenerRecurso<T>(endpoint);
  }
}
