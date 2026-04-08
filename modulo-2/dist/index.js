import { generarReporte } from "./domain/types/index.js";
import { obtenerRecurso } from "./services/api-client.js";
const ejemploEstado = {
    tipo: "ACTIVA",
    asignaturas: [
        {
            id: "asg-1",
            nombre: "Programación",
            codigo: "INF101",
            creditos: 6,
        },
    ],
};
console.log(generarReporte(ejemploEstado));
const resp = await obtenerRecurso("/estudiantes/demo");
console.log(resp.exito, resp.mensaje);
//# sourceMappingURL=index.js.map