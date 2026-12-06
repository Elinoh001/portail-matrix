import type { Step } from '../types/matrix';

export default function StepList({ steps }: { steps: Step[] }) {
  if (steps.length === 0) return null;
  return (
    <ol className="space-y-3">
      {steps.map((s, i) => (
        <li key={i} className="border-l-4 border-primary-500 bg-slate-50 rounded-r-lg p-4">
          <div className="font-semibold text-primary-800 mb-1">{s.title}</div>
          <div className="text-sm font-mono whitespace-pre-wrap text-slate-700 leading-relaxed">{s.content}</div>
        </li>
      ))}
    </ol>
  );
}