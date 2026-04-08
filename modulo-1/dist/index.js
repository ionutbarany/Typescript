import { calcularMedia, calcularMediana, filtrarAtipicos, } from "./math-utils.js";
const muestra = [2, 4, 6, 8, 100, 10, 12];
const vacio = [];
console.log("--- Muestra:", muestra);
console.log("Media:", calcularMedia(muestra));
console.log("Mediana:", calcularMediana(muestra));
const limite = 8;
console.log(`Sin atípicos (|x - mediana| ≤ ${limite}):`, filtrarAtipicos(muestra, limite));
console.log("\n--- Array vacío");
console.log("Media:", calcularMedia(vacio));
console.log("Mediana:", calcularMediana(vacio));
console.log("Filtrar atípicos:", filtrarAtipicos(vacio, 5));
console.log("\n--- Datos más regulares [1,2,3,4,5]");
const regular = [1, 2, 3, 4, 5];
console.log("Media:", calcularMedia(regular));
console.log("Mediana:", calcularMediana(regular));
console.log("Filtrar con límite 1:", filtrarAtipicos(regular, 1));
//# sourceMappingURL=index.js.map