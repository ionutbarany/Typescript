# TypeScript — Laboratorios del curso

Repositorio con **módulos independientes** de práctica en TypeScript. Cada carpeta es un proyecto npm autocontenido: mismo estilo de configuración (`strict`, ESM con `NodeNext`), dependencias de desarrollo (`typescript`, `tsx`) y flujo **ejecutar con `tsx`** o **compilar con `tsc`**.

---

## Requisitos previos

| Herramienta | Uso |
|-------------|-----|
| **Node.js** (LTS recomendado) | Entorno de ejecución |
| **npm** | Gestión de dependencias e instalación por módulo |

No hay un `package.json` único en la raíz: entra en cada `modulo-*`, ejecuta `npm install` y usa los scripts definidos allí.

---

## Estructura del repositorio

```
Typescript/
├── modulo-1/          # Laboratorio 1: utilidades y tipado estricto
│   ├── docs/          # Documentación detallada del módulo
│   ├── src/
│   └── dist/          # Salida de compilación (generada)
├── modulo-2/          # Laboratorio 2: dominio y acceso a datos simulado
│   ├── docs/
│   ├── src/
│   └── dist/
└── README.md          # Este archivo
```

---

## Módulo 1 — Inicialización y lógica pura

**Objetivo:** Configurar un proyecto TypeScript desde cero e implementar funciones estadísticas con contratos de tipo claros y manejo de casos límite.

| Aspecto | Detalle |
|---------|---------|
| **Entrada principal** | `src/index.ts` |
| **API pública** | `src/math-utils.ts` — `calcularMedia`, `calcularMediana`, `filtrarAtipicos` |
| **Documentación** | [modulo-1/docs/documentacion.md](modulo-1/docs/documentacion.md) |

**Puesta en marcha**

```bash
cd modulo-1
npm install
npm run start    # equivale a: npx tsx src/index.ts
npm run build    # equivale a: npx tsc → genera dist/
```

Las funciones de agregación devuelven `number | null` cuando el conjunto de datos está vacío; el filtrado de atípicos se basa en la distancia respecto a la mediana y un umbral configurable.

---

## Módulo 2 — Arquitectura de acceso a datos

**Objetivo:** Modelar un dominio universitario con interfaces y uniones discriminadas, y exponer un cliente genérico que simula respuestas de API sin acoplar el dominio a una librería HTTP concreta.

| Capa | Contenido |
|------|-----------|
| **Dominio** | `src/domain/types/` — `Estudiante`, `Asignatura`, `EstadoMatricula` y `generarReporte` |
| **Servicios** | `src/services/api-client.ts` — `RespuestaAPI<T>`, `obtenerRecurso<T>`, clase `ClienteAPISimulado` |
| **Demostración** | `src/index.ts` — reporte de estado de matrícula y llamada tipada a `obtenerRecurso<Estudiante>` |
| **Documentación de diseño** | [modulo-2/docs/modelo-datos.md](modulo-2/docs/modelo-datos.md) |

**Puesta en marcha**

```bash
cd modulo-2
npm install
npm run start
npm run build
```

El documento `modelo-datos.md` explica por qué las entidades se modelan con `interface`, cómo encaja la unión discriminada `EstadoMatricula` y el papel de los genéricos en `RespuestaAPI<T>`.

---

## Convenciones comunes

- **`"type": "module"`** en cada `package.json` — módulos ES.
- **`module` / `moduleResolution`: `NodeNext`** — imports con extensión `.js` en rutas relativas hacia otros `.ts` compilados.
- **`strict: true`** — comprobaciones de tipos estrictas en ambos `tsconfig.json`.

---

## Licencia

Cada módulo declara su licencia en su propio `package.json` (por defecto **ISC**, salvo que se modifique).
