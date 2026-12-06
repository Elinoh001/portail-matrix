import type { Matrix, OperationResult, Step } from '../types/matrix';
import { add, sub, mul, transpose, determinant, inverse, roundValue } from './matrixOperations';
import { sameDimensions, canMultiply, isSquare } from './validators';
import { generatePython } from './pythonCodeGenerator';

const fmt = (m: Matrix): string =>
  m.map((row) => `[ ${row.map((v) => roundValue(v)).join('   ')} ]`).join('\n');

export function runOperation(op: string, A: Matrix, B: Matrix | null): OperationResult {
  try {
    switch (op) {
      case 'add': return stepAdd(A, B!);
      case 'sub': return stepSub(A, B!);
      case 'mul': return stepMul(A, B!);
      case 'transpose': return stepTranspose(A);
      case 'det': return stepDet(A);
      case 'inverse': return stepInverse(A);
      default: return { success: false, steps: [], error: 'Opération inconnue.' };
    }
  } catch (e) {
    return { success: false, steps: [], error: 'Erreur de calcul : ' + (e as Error).message };
  }
}

function fail(msg: string): OperationResult {
  return { success: false, steps: [], error: msg };
}

function stepAdd(A: Matrix, B: Matrix): OperationResult {
  if (!sameDimensions(A, B))
    return fail(`Dimensions incompatibles : A ${A.length}×${A[0].length}, B ${B.length}×${B[0].length}.`);
  const C = add(A, B);
  return {
    success: true,
    result: C,
    steps: [
      { title: '1. Vérification', content: `A et B sont ${A.length}×${A[0].length} → addition valide.` },
      {
        title: '2. Calcul',
        content: A.flatMap((row, i) =>
          row.map((v, j) => `c(${i + 1},${j + 1}) = ${v} + ${B[i][j]} = ${roundValue(C[i][j])}`)
        ).join('\n'),
      },
      { title: '3. Résultat', content: fmt(C) },
    ],
    pythonCode: generatePython('add', A, B, C),
  };
}

function stepSub(A: Matrix, B: Matrix): OperationResult {
  if (!sameDimensions(A, B)) return fail(`Dimensions incompatibles.`);
  const C = sub(A, B);
  return {
    success: true,
    result: C,
    steps: [
      { title: '1. Vérification', content: 'Dimensions identiques → soustraction valide.' },
      {
        title: '2. Calcul',
        content: A.flatMap((row, i) =>
          row.map((v, j) => `c(${i + 1},${j + 1}) = ${v} - ${B[i][j]} = ${roundValue(C[i][j])}`)
        ).join('\n'),
      },
      { title: '3. Résultat', content: fmt(C) },
    ],
    pythonCode: generatePython('sub', A, B, C),
  };
}

function stepMul(A: Matrix, B: Matrix): OperationResult {
  if (!canMultiply(A, B))
    return fail(`Produit impossible : colonnes(A)=${A[0].length} ≠ lignes(B)=${B.length}.`);
  const C = mul(A, B);
  const lines: string[] = [];
  for (let i = 0; i < A.length; i++)
    for (let j = 0; j < B[0].length; j++) {
      const terms = A[i].map((v, k) => `${v}·${B[k][j]}`).join(' + ');
      lines.push(`c(${i + 1},${j + 1}) = ${terms} = ${roundValue(C[i][j])}`);
    }
  return {
    success: true,
    result: C,
    steps: [
      {
        title: '1. Vérification',
        content: `colonnes(A) = lignes(B) = ${A[0].length}. Résultat : ${A.length}×${B[0].length}.`,
      },
      { title: '2. Règle ligne × colonne', content: lines.join('\n') },
      { title: '3. Résultat', content: fmt(C) },
    ],
    pythonCode: generatePython('mul', A, B, C),
  };
}

function stepTranspose(A: Matrix): OperationResult {
  const T = transpose(A);
  return {
    success: true,
    result: T,
    steps: [
      { title: '1. Principe', content: '(Aᵀ)_ij = A_ji.' },
      { title: '2. Résultat', content: fmt(T) },
    ],
    pythonCode: generatePython('transpose', A, null, T),
  };
}

function stepDet(A: Matrix): OperationResult {
  if (!isSquare(A)) return fail(`Le déterminant n'existe que pour les matrices carrées.`);
  const n = A.length;
  const d = determinant(A);
  const steps: Step[] = [];
  if (n === 1) {
    steps.push({ title: 'Cas 1×1', content: `det(A) = ${A[0][0]}` });
  } else if (n === 2) {
    steps.push({ title: '1. Formule 2×2', content: 'det(A) = ad - bc' });
    steps.push({
      title: '2. Application',
      content: `= (${A[0][0]})(${A[1][1]}) - (${A[0][1]})(${A[1][0]}) = ${d}`,
    });
  } else if (n === 3) {
    steps.push({
      title: '1. Règle de Sarrus',
      content:
        'det(A) = (a₁₁a₂₂a₃₃ + a₁₂a₂₃a₃₁ + a₁₃a₂₁a₃₂) - (a₁₃a₂₂a₃₁ + a₁₁a₂₃a₃₂ + a₁₂a₂₁a₃₃)',
    });
    steps.push({ title: '2. Résultat', content: `det(A) = ${roundValue(d)}` });
  } else {
    steps.push({
      title: '1. Développement de Laplace',
      content: 'Développement selon la première ligne.',
    });
    steps.push({ title: '2. Résultat', content: `det(A) = ${roundValue(d)}` });
  }
  return {
    success: true,
    resultScalar: roundValue(d),
    steps,
    pythonCode: generatePython('det', A, null),
  };
}

function stepInverse(A: Matrix): OperationResult {
  if (!isSquare(A)) return fail(`L'inverse n'existe que pour les matrices carrées.`);
  const d = determinant(A);
  if (Math.abs(d) < 1e-10)
    return fail(`Cette matrice n'est pas inversible car son déterminant est nul (det = 0).`);
  const inv = inverse(A);
  if (!inv) return fail(`Erreur lors du calcul de l'inverse.`);
  const prod = mul(A, inv);
  const steps: Step[] = [
    {
      title: '1. Test d\'inversibilité',
      content: `det(A) = ${roundValue(d)} ≠ 0 → A est inversible.`,
    },
    { title: '2. Résultat A⁻¹', content: fmt(inv) },
    {
      title: '3. Vérification A · A⁻¹ = I',
      content: fmt(prod.map((r) => r.map((v) => roundValue(v)))),
    },
  ];
  return {
    success: true,
    result: inv,
    steps,
    pythonCode: generatePython('inverse', A, null, inv),
  };
}