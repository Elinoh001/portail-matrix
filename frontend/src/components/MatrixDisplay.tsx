import type { Matrix } from '../types/matrix';

export default function MatrixDisplay({ matrix, label }: { matrix: Matrix; label?: string }) {
  const fmt = (v: number) => Number.isInteger(v) ? String(v) : v.toFixed(4).replace(/\.?0+$/, '');
  return (
    <div className="inline-block">
      {label && <div className="text-xs uppercase tracking-wide text-slate-500 mb-1">{label}</div>}
      <div className="inline-block border-l-2 border-r-2 border-slate-400 px-3 py-1 font-mono text-sm">
        {matrix.map((row, i) => (
          <div key={i} className="flex gap-4 justify-end">
            {row.map((v, j) => <span key={j} className="w-14 text-right">{fmt(v)}</span>)}
          </div>
        ))}
      </div>
    </div>
  );
}