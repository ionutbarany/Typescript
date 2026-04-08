const RETRASO_SIMULADO_MS = 250;
function retraso() {
    return new Promise((resolve) => {
        setTimeout(resolve, RETRASO_SIMULADO_MS);
    });
}
/**
 * Simula una llamada a red/base de datos y devuelve una promesa tipada
 * con el envoltorio `RespuestaAPI<T>`.
 */
export async function obtenerRecurso(endpoint) {
    await retraso();
    // Simulación mínima: el cuerpo real dependería del endpoint en un sistema completo.
    return {
        exito: true,
        // En una implementación real, aquí se parsearía la respuesta al tipo T.
        datos: {},
        mensaje: `Recurso solicitado: ${endpoint}`,
    };
}
/**
 * Cliente API orientado a objetos (alternativa equivalente al módulo de funciones).
 */
export class ClienteAPISimulado {
    async obtenerRecurso(endpoint) {
        return obtenerRecurso(endpoint);
    }
}
//# sourceMappingURL=api-client.js.map