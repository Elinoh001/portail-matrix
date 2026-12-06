import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface Props { code: string; title?: string; }

export default function CodeBlock({ code, title = 'Python · NumPy' }: Props) {
  const [copied, setCopied] = useState(false);
  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch { /* ignore */ }
  };
  return (
    <div className="my-4">
      <div className="flex items-center justify-between bg-slate-800 text-slate-100 px-4 py-2 rounded-t-lg text-xs">
        <span className="font-mono">{title}</span>
        <button onClick={onCopy} className="flex items-center gap-1 hover:text-primary-300 transition">
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? 'Copié' : 'Copier'}
        </button>
      </div>
      <pre className="bg-slate-900 text-slate-100 p-4 rounded-b-lg overflow-x-auto text-sm font-mono leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}