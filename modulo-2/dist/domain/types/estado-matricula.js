export function generarReporte(estado) {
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
            const exhaustivo = estado;
            return exhaustivo;
        }
    }
}
//# sourceMappingURL=estado-matricula.js.map