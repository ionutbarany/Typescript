# Documentación — Módulo 1

Laboratorio práctico: inicialización del proyecto TypeScript y utilidades estadísticas con tipado estricto.

## Estructura del proyecto

| Ruta | Descripción |
|------|-------------|
| `package.json` | Proyecto npm (`type: "module"`), dependencias de desarrollo TypeScript y `tsx`. |
| `tsconfig.json` | Compilación con `strict: true`, entrada `src/`, salida `dist/`, módulos NodeNext. |
| `src/` | Código fuente TypeScript. |
| `dist/` | JavaScript y declaraciones `.d.ts` generados por `tsc` (no editar a mano). |
| `docs/` | Esta documentación. |

## Scripts npm

- **`npm run start`**: ejecuta `src/index.ts` con `tsx` (desarrollo sin compilar).
- **`npm run build`**: compila con `tsc` hacia `dist/`.

Comandos equivalentes:

```bash
npx tsx src/index.ts
npx tsc
```

## Módulo `src/math-utils.ts`

Funciones exportadas, tipadas y pensadas para arrays de números.

### `calcularMedia(numeros)`

- **Entrada:** `readonly number[]`
- **Salida:** `number | null`
- **Comportamiento:** media aritmética. Si el array está vacío, devuelve `null`.

### `calcularMediana(numeros)`

- **Entrada:** `readonly number[]`
- **Salida:** `number | null`
- **Comportamiento:** mediana sobre una copia ordenada del array (no modifica el original). Si está vacío, devuelve `null`. Con cantidad par de elementos, usa la media de los dos valores centrales.

### `filtrarAtipicos(numeros, limite)`

- **Entrada:** `readonly number[]` y `number` (`limite`)
- **Salida:** `number[]` (nuevo array)
- **Comportamiento:** conserva solo los valores cuya distancia absoluta respecto a la **mediana** es menor o igual que `|limite|`. Array vacío → `[]`. Un `limite` negativo se interpreta por su valor absoluto.

## Punto de entrada `src/index.ts`

Importa las funciones desde `./math-utils.js` (extensión `.js` exigida por la resolución de módulos ESM con TypeScript `NodeNext`). Incluye datos de prueba: una muestra con un valor extremo, un array vacío y una secuencia regular, y escribe los resultados en consola.

## Requisitos

- Node.js y npm.
- Dependencias de desarrollo: `typescript`, `tsx` (instalación: `npm i` dentro de `modulo-1`).
