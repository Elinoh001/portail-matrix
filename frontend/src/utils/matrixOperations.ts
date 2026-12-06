import { det as mathDet, inv as mathInv } from 'mathjs';
import type { Matrix } from '../types/matrix';

export function add(A: Matrix, B: Matrix): Matrix { return A.map((row, i) => row.map((v, j) => v + B[i][j])); }
export function sub(A: Matrix, B: Matrix): Matrix { return A.map((row, i) => row.map((v, j) => v - B[i][j])); }
export function mul(A: Matrix, B: Matrix): Matrix {
  const res: Matrix = [];
  for (let i = 0; i < A.length; i++) {
    const row: number[] = [];
    for (let j = 0; j < B[0].length; j++) {
      let s = 0;
      for (let k = 0; k < A[0].length; k++) s += A[i][k] * B[k][j];
      row.push(s);
    }
    res.push(row);
  }
  return res;
}
export function transpose(A: Matrix): Matrix {
  const rows = A.length, cols = A[0].length;
  const out: Matrix = Array.from({ length: cols }, () => Array(rows).fill(0));
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) out[j][i] = A[i][j];
  return out;
}
export function determinant(A: Matrix): number { return Number(mathDet(A)); }
export function inverse(A: Matrix): Matrix | null {
  try {
    const inv = mathInv(A) as number[][];
    return inv.map((r) => r.map((v) => Math.round(v * 1e10) / 1e10));
  } catch { return null; }
}
export function minorMatrix(A: Matrix, row: number, col: number): Matrix {
  return A.filter((_, i) => i !== row).map((r) => r.filter((_, j) => j !== col));
}
export function roundValue(v: number, digits = 6): number {
  const r = Math.round(v * 10 ** digits) / 10 ** digits;
  return Object.is(r, -0) ? 0 : r;
}