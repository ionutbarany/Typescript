# Modelo de datos — Módulo 2

Este documento describe las decisiones de modelado del dominio universitario y del cliente de datos genérico.

## Entidades de dominio (`Estudiante`, `Asignatura`)

Se modelaron como **interfaces** de TypeScript en lugar de **types** alias por las siguientes razones:

- Las entidades representan **contratos extensibles**: otra parte del código puede **ampliar** la forma mediante *declaration merging* si en el futuro se necesita (por ejemplo, en definiciones `.d.ts`), algo que no aplica igual a un `type` basado en objeto cerrado.
- En equipos que priorizan APIs públicas claras, `interface` suele usarse para **objetos con identidad** (entidades y agregados), reservando `type` para uniones, intersecciones utilitarias o alias de funciones.
- Para este laboratorio, `interface` deja explícito que son **estructuras de datos orientadas a objetos** con propiedades con nombre estable; los identificadores (`id`) van como `readonly` para expresar inmutabilidad de la clave de negocio sin impedir actualizar otros campos si el flujo lo permite.

No es que `type` sea incorrecto para un objeto simple: en muchos casos son intercambiables. Aquí `interface` refleja la intención de **contrato de entidad** reutilizable y legible en capas superiores.

## Unión discriminada `EstadoMatricula`

`EstadoMatricula` es un **type alias** que une tres interfaces (`MatriculaActiva`, `MatriculaSuspendida`, `MatriculaFinalizada`). En este caso el `type` es idóneo porque:

- Se trata de una **unión discriminada** (`tipo` como discriminador literal). Las uniones discriminadas son un patrón natural de `type`.
- `switch (estado.tipo)` permite **narrowing** exhaustivo; el compilador reduce el tipo en cada rama.

La función `generarReporte` centraliza el comportamiento según el discriminador, lo que facilita mantener la coherencia cuando se añadan estados en módulos posteriores.

## Cliente genérico y `RespuestaAPI<T>`

El método `obtenerRecurso<T>` devuelve `Promise<RespuestaAPI<T>>`. Los **genéricos** permiten:

- **Fijar el tipo del payload** (`datos`) según el recurso pedido, sin duplicar funciones (`obtenerEstudiante`, `obtenerAsignatura`, etc.).
- Mantener una **forma común** de respuesta (`exito`, `mensaje`, `datos`) alineada con la teoría del curso, mientras el contenido de `datos` cambia con `T`.

Así se abstrae la lógica de “respuesta de red/API”: el llamador indica `T` (por ejemplo `obtenerRecurso<Estudiante>("/estudiantes/1")`) y TypeScript exige usar el resultado de forma acorde a `RespuestaAPI<Estudiante>`.

La demora con `setTimeout` simula latencia de base de datos o red sin acoplar el dominio a una librería HTTP concreta.
