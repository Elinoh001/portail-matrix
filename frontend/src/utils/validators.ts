import type { Matrix } from '../types/matrix';

export function isValidMatrix(m: Matrix): boolean {
  if (!Array.isArray(m) || m.length === 0) return false;
  const cols = m[0].length;
  return m.every((row) => Array.isArray(row) && row.length === cols && row.every((v) => typeof v === 'number' && !Number.isNaN(v)));
}
export function isSquare(m: Matrix): boolean { return isValidMatrix(m) && m.length === m[0].length; }
export function sameDimensions(a: Matrix, b: Matrix): boolean { return a.length === b.length && a[0].length === b[0].length; }
export function canMultiply(a: Matrix, b: Matrix): boolean { return a[0].length === b.length; }

export function parseMatrixInput(m: string[][]): { matrix?: Matrix; error?: string } {
  const out: Matrix = [];
  for (let i = 0; i < m.length; i++) {
    const row: number[] = [];
    for (let j = 0; j < m[i].length; j++) {
      const raw = m[i][j].trim();
      if (raw === '') return { error: `Case (${i + 1},${j + 1}) vide.` };
      const v = Number(raw);
      if (Number.isNaN(v)) return { error: `Case (${i + 1},${j + 1}) non numérique.` };
      row.push(v);
    }
    out.push(row);
  }
  return { matrix: out };
}