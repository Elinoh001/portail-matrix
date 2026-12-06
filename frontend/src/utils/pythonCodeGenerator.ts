import type { Matrix } from '../types/matrix';
const inline = (m: Matrix): string => '[' + m.map((r) => '[' + r.join(', ') + ']').join(', ') + ']';

export function generatePython(op: string, A: Matrix, B: Matrix | null, R?: Matrix): string {
  const resultLine = R ? `\n\n# Résultat attendu :\n# ${R.map((r) => '[' + r.join('  ') + ']').join('\n# ')}` : '';
  switch (op) {
    case 'add': return `import numpy as np\n\nA = np.array(${inline(A)})\nB = np.array(${inline(B!)})\nC = A + B\nprint(C)${resultLine}`;
    case 'sub': return `import numpy as np\n\nA = np.array(${inline(A)})\nB = np.array(${inline(B!)})\nC = A - B\nprint(C)${resultLine}`;
    case 'mul': return `import numpy as np\n\nA = np.array(${inline(A)})\nB = np.array(${inline(B!)})\nC = A @ B  # ou np.dot(A, B)\nprint(C)${resultLine}`;
    case 'transpose': return `import numpy as np\n\nA = np.array(${inline(A)})\nAt = A.T\nprint(At)${resultLine}`;
    case 'det': return `import numpy as np\n\nA = np.array(${inline(A)})\ndet_A = np.linalg.det(A)\nprint(round(det_A, 6))`;
    case 'inverse': return `import numpy as np\n\nA = np.array(${inline(A)}, dtype=float)\ninv_A = np.linalg.inv(A)\nprint(inv_A)\n\nprint(np.allclose(A @ inv_A, np.eye(A.shape[0])))  # True${resultLine}`;
    default: return '';
  }
}