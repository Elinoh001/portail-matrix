import { Link } from 'react-router-dom';
import { ArrowLeft, Target } from 'lucide-react';
import CodeBlock from '../components/CodeBlock';
import { Formula } from '../components/FormulaBlock';

export default function Chapter4() {
  return (
    <article className="space-y-6">
      <div className="card bg-gradient-to-br from-primary-600 to-primary-800 text-white border-0">
        <div className="text-sm text-primary-200 mb-1">Chapitre 4 · Partie 4</div>
        <h1 className="text-3xl font-bold">Exemples pratiques et conclusion</h1>
      </div>
      <div className="card">
        <div className="flex items-center gap-2 text-primary-700 font-semibold mb-3"><Target size={18} /> Objectifs</div>
        <ul className="list-disc list-inside text-slate-700 space-y-1">
          <li>Résoudre un système linéaire.</li>
          <li>Comprendre les applications.</li>
        </ul>
      </div>
      <section className="card space-y-4">
        <h2 className="text-2xl">1. Systèmes linéaires</h2>
        <Formula tex="x = A^{-1} b" />
        <CodeBlock code={`import numpy as np\nA = np.array([[3, 1], [1, 2]], dtype=float)\nb = np.array([9, 8], dtype=float)\nprint(np.linalg.solve(A, b))`} />
      </section>
      <section className="card border-l-4 border-primary-500 space-y-3">
        <h2 className="text-2xl">Conclusion</h2>
        <p className="text-slate-700">Les matrices constituent le socle du calcul numérique moderne.</p>
      </section>
      <nav className="flex justify-between">
        <Link to="/cours/chapitre-3" className="btn-secondary"><ArrowLeft size={16} /> Chapitre 3</Link>
        <Link to="/calculateur" className="btn-primary">Tester le calculateur →</Link>
      </nav>
    </article>
  );
}