import { BlockMath, InlineMath } from 'react-katex';

export function Formula({ tex }: { tex: string }) {
  return <div className="formula text-lg"><BlockMath math={tex} /></div>;
}
export function Inline({ tex }: { tex: string }) {
  return <InlineMath math={tex} />;
}