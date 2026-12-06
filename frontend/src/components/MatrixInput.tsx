interface Props { label: string; matrix: string[][]; onChange: (m: string[][]) => void; }

export default function MatrixInput({ label, matrix, onChange }: Props) {
  const rows = matrix.length, cols = matrix[0]?.length ?? 0;
  const update = (i: number, j: number, v: string) => {
    const copy = matrix.map((r) => [...r]);
    copy[i][j] = v;
    onChange(copy);
  };
  return (
    <div>
      <div className="text-xs uppercase tracking-wide text-slate-500 mb-2">{label} · {rows}×{cols}</div>
      <div className="inline-grid gap-2 p-3 bg-slate-50 rounded-lg border border-slate-200" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
        {matrix.map((row, i) => row.map((v, j) => {
          const invalid = v.trim() !== '' && Number.isNaN(Number(v));
          return (
            <input key={`${i}-${j}`} type="text" inputMode="decimal"
              className={`matrix-cell ${invalid ? 'invalid' : ''}`}
              value={v} onChange={(e) => update(i, j, e.target.value)} placeholder="0" />
          );
        }))}
      </div>
    </div>
  );
}