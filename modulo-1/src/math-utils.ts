export function calcularMedia(numeros: readonly number[]): number | null {
  if (numeros.length === 0) {
    return null;
  }
  const suma = numeros.reduce((acc, n) => acc + n, 0);
  return suma / numeros.length;
}

export function calcularMediana(numeros: readonly number[]): number | null {
  if (numeros.length === 0) {
    return null;
  }
  const ordenados = [...numeros].sort((a, b) => a - b);
  const mitad = Math.floor(ordenados.length / 2);
  if (ordenados.length % 2 === 1) {
    return ordenados[mitad]!;
  }
  return (ordenados[mitad - 1]! + ordenados[mitad]!) / 2;
}

export function filtrarAtipicos(
  numeros: readonly number[],
  limite: number
): number[] {
  if (numeros.length === 0) {
    return [];
  }
  const mediana = calcularMediana(numeros);
  if (mediana === null) {
    return [];
  }
  const umbral = Math.abs(limite);
  return numeros.filter((n) => Math.abs(n - mediana) <= umbral);
}
