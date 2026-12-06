import { useMemo, useState } from 'react';
import { Play, Calculator as CalcIcon, Sparkles } from 'lucide-react';
import type { Matrix, MatrixOperation, OperationResult } from '../types/matrix';
import { runOperation } from '../utils/matrixSteps';
import { parseMatrixInput } from '../utils/validators';
import MatrixInput from '../components/MatrixInput';
import StepList from '../components/StepList';
import CodeBlock from '../components/CodeBlock';
import MatrixDisplay from '../components/MatrixDisplay';

const empty = (r: number, c: number): string[][] =>
  Array.from({ length: r }, () => Array.from({ length: c }, () => ''));

const OPS: { value: MatrixOperation; label: string; needB: boolean }[] = [
  { value: 'add', label: 'A + B', needB: true },
  { value: 'sub', label: 'A − B', needB: true },
  { value: 'mul', label: 'A × B', needB: true },
  { value: 'transpose', label: 'Transposée(A)', needB: false },
  { value: 'det', label: 'Déterminant(A)', needB: false },
  { value: 'inverse', label: 'Inverse(A)', needB: false },
];

const EXAMPLES: { label: string; A: string[][]; B: string[][] | null; op: MatrixOperation }[] = [
  { label: 'Addition 2×2', A: [['1', '2'], ['3', '4']], B: [['5', '6'], ['7', '8']], op: 'add' },
  { label: 'Soustraction 2×2', A: [['5', '6'], ['7', '8']], B: [['1', '2'], ['3', '4']], op: 'sub' },
  { label: 'Multiplication 2×2', A: [['1', '2'], ['3', '4']], B: [['5', '6'], ['7', '8']], op: 'mul' },
  { label: 'Déterminant 2×2', A: [['4', '7'], ['2', '6']], B: null, op: 'det' },
  { label: 'Déterminant 3×3', A: [['1', '2', '3'], ['4', '5', '6'], ['7', '8', '10']], B: null, op: 'det' },
  { label: 'Inverse 2×2', A: [['4', '7'], ['2', '6']], B: null, op: 'inverse' },
  { label: 'Transposée 2×3', A: [['1', '2', '3'], ['4', '5', '6']], B: null, op: 'transpose' },
  { label: 'Cas non inversible', A: [['1', '2'], ['2', '4']], B: null, op: 'inverse' },
];

export default function Calculator() {
  const [rowsA, setRowsA] = useState(2);
  const [colsA, setColsA] = useState(2);
  const [rowsB, setRowsB] = useState(2);
  const [colsB, setColsB] = useState(2);
  const [A, setA] = useState<string[][]>(empty(2, 2));
  const [B, setB] = useState<string[][]>(empty(2, 2));
  const [op, setOp] = useState<MatrixOperation>('add');
  const [result, setResult] = useState<OperationResult | null>(null);

  const currentOp = OPS.find((o) => o.value === op)!;

  const resize = (which: 'A' | 'B', nr: number, nc: number) => {
    nr = Math.max(1, Math.min(4, nr));
    nc = Math.max(1, Math.min(4, nc));
    if (which === 'A') {
      setRowsA(nr);
      setColsA(nc);
      setA(empty(nr, nc));
    } else {
      setRowsB(nr);
      setColsB(nc);
      setB(empty(nr, nc));
    }
    setResult(null);
  };

  const loadExample = (ex: (typeof EXAMPLES)[number]) => {
    const ra = ex.A.length;
    const ca = ex.A[0].length;
    setRowsA(ra);
    setColsA(ca);
    setA(ex.A);

    if (ex.B) {
      const rb = ex.B.length;
      const cb = ex.B[0].length;
      setRowsB(rb);
      setColsB(cb);
      setB(ex.B);
    } else {
      setRowsB(2);
      setColsB(2);
      setB(empty(2, 2));
    }
    setOp(ex.op);
    setResult(null);
  };

  const validation = useMemo(() => {
    const a = parseMatrixInput(A);
    if (!a.matrix) return { ok: false, msg: `Matrice A : ${a.error}` };
    if (!currentOp.needB) return { ok: true, msg: '' };
    const b = parseMatrixInput(B);
    if (!b.matrix) return { ok: false, msg: `Matrice B : ${b.error}` };

    if ((op === 'add' || op === 'sub') && (rowsA !== rowsB || colsA !== colsB))
      return { ok: false, msg: `Dimensions incompatibles : A ${rowsA}×${colsA}, B ${rowsB}×${colsB}.` };
    if (op === 'mul' && colsA !== rowsB)
      return { ok: false, msg: `Produit impossible : colonnes(A)=${colsA} ≠ lignes(B)=${rowsB}.` };
    return { ok: true, msg: '' };
  }, [A, B, op, rowsA, colsA, rowsB, colsB, currentOp.needB]);

  const handleCompute = () => {
    if (!validation.ok) return;
    const a = parseMatrixInput(A).matrix as Matrix;
    const b = currentOp.needB ? (parseMatrixInput(B).matrix as Matrix) : null;
    setResult(runOperation(op, a, b));
  };

  return (
    <div className="space-y-6">
      <div className="card bg-gradient-to-br from-primary-600 to-primary-800 text-white border-0">
        <CalcIcon className="w-10 h-10 mb-3 text-primary-200" />
        <h1 className="text-3xl font-bold">Calculateur matriciel interactif</h1>
        <p className="text-primary-100 mt-2">
          Saisissez deux matrices (1×1 à 4×4), choisissez une opération, obtenez le résultat
          avec les étapes détaillées et le code Python correspondant.
        </p>
      </div>

      <div className="card">
        <div className="flex items-center gap-2 text-primary-700 font-semibold mb-3">
          <Sparkles size={18} /> Exemples prêts à l'emploi
        </div>
        <p className="text-sm text-slate-600 mb-3">
          Cliquez sur un exemple pour remplir automatiquement les matrices et sélectionner l'opération.
        </p>
        <div className="flex flex-wrap gap-2">
          {EXAMPLES.map((ex) => (
            <button
              key={ex.label}
              className="btn-secondary text-sm"
              onClick={() => loadExample(ex)}
            >
              {ex.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-semibold mb-3">Matrice A</h3>
          <div className="flex gap-3 mb-3 text-sm">
            <label className="flex items-center gap-2">
              Lignes
              <input
                type="number"
                min={1}
                max={4}
                value={rowsA}
                onChange={(e) => resize('A', +e.target.value, colsA)}
                className="w-14 border rounded px-2 py-1"
              />
            </label>
            <label className="flex items-center gap-2">
              Colonnes
              <input
                type="number"
                min={1}
                max={4}
                value={colsA}
                onChange={(e) => resize('A', rowsA, +e.target.value)}
                className="w-14 border rounded px-2 py-1"
              />
            </label>
          </div>
          <MatrixInput label="A" matrix={A} onChange={(m) => { setA(m); setResult(null); }} />
        </div>

        <div className="card">
          <h3 className="font-semibold mb-3">Matrice B</h3>
          <div className="flex gap-3 mb-3 text-sm">
            <label className="flex items-center gap-2">
              Lignes
              <input
                type="number"
                min={1}
                max={4}
                value={rowsB}
                onChange={(e) => resize('B', +e.target.value, colsB)}
                className="w-14 border rounded px-2 py-1"
              />
            </label>
            <label className="flex items-center gap-2">
              Colonnes
              <input
                type="number"
                min={1}
                max={4}
                value={colsB}
                onChange={(e) => resize('B', rowsB, +e.target.value)}
                className="w-14 border rounded px-2 py-1"
              />
            </label>
          </div>
          <MatrixInput label="B" matrix={B} onChange={(m) => { setB(m); setResult(null); }} />
        </div>
      </div>

      <div className="card flex flex-wrap items-center gap-3">
        <label className="font-semibold">Opération :</label>
        <select
          className="border rounded-lg px-3 py-2"
          value={op}
          onChange={(e) => { setOp(e.target.value as MatrixOperation); setResult(null); }}
        >
          {OPS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <button className="btn-primary" disabled={!validation.ok} onClick={handleCompute}>
          <Play size={16} /> Calculer
        </button>
        {!validation.ok && validation.msg && (
          <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded px-3 py-1.5">
            ⚠ {validation.msg}
          </div>
        )}
      </div>

      {result && (
        <>
          {result.success ? (
            <>
              <div className="card">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <span className="badge-green">✓ Résultat</span>
                </h3>
                {result.resultScalar !== undefined && (
                  <div className="text-2xl font-mono bg-primary-50 rounded-lg p-4 text-center text-primary-900">
                    det(A) = <strong>{result.resultScalar}</strong>
                  </div>
                )}
                {result.result && (
                  <div className="flex justify-center py-4">
                    <MatrixDisplay matrix={result.result} label="Résultat" />
                  </div>
                )}
              </div>

              <div className="card">
                <h3 className="text-xl font-semibold mb-4">Étapes détaillées</h3>
                <StepList steps={result.steps} />
              </div>

              {result.pythonCode && (
                <div className="card">
                  <h3 className="text-xl font-semibold mb-2">Code Python correspondant</h3>
                  <CodeBlock code={result.pythonCode} />
                </div>
              )}
            </>
          ) : (
            <div className="card border-l-4 border-red-500 bg-red-50">
              <h3 className="text-xl font-semibold text-red-800 mb-2">⚠ Erreur</h3>
              <p className="text-red-700">{result.error}</p>
              {result.steps.length > 0 && <StepList steps={result.steps} />}
            </div>
          )}
        </>
      )}
    </div>
  );
}