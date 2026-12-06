import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Target } from 'lucide-react';
import { Formula } from '../components/FormulaBlock';
import CodeBlock from '../components/CodeBlock';

export default function Chapter3() {
  return (
    <article className="space-y-6">
      <div className="card bg-gradient-to-br from-primary-600 to-primary-800 text-white border-0">
        <div className="text-sm text-primary-200 mb-1">Chapitre 3 · Partie 3</div>
        <h1 className="text-3xl font-bold">Déterminant et matrice inverse</h1>
      </div>

      <div className="card">
        <div className="flex items-center gap-2 text-primary-700 font-semibold mb-3">
          <Target size={18} /> Objectifs
        </div>
        <ul className="list-disc list-inside text-slate-700 space-y-1">
          <li>Calculer un déterminant.</li>
          <li>Utiliser la condition det(A) ≠ 0.</li>
          <li>Calculer l'inverse.</li>
        </ul>
      </div>

      <section className="card space-y-4">
        <h2 className="text-2xl">1. Déterminant 2×2</h2>
        <Formula tex="\det \begin{pmatrix} a & b \\ c & d \end{pmatrix} = ad - bc" />
      </section>

      <section className="card space-y-4">
        <h2 className="text-2xl">2. Inverse</h2>
        <Formula tex="A^{-1} = \frac{1}{\det A}\,\text{com}(A)^T" />
        <CodeBlock
          code={`import numpy as np\nA = np.array([[4, 7], [2, 6]], dtype=float)\nprint(np.linalg.inv(A))`}
        />
      </section>

      <nav className="flex justify-between">
        <Link to="/cours/chapitre-2" className="btn-secondary">
          <ArrowLeft size={16} /> Chapitre 2
        </Link>
        <Link to="/cours/chapitre-4" className="btn-primary">
          Chapitre 4 <ArrowRight size={16} />
        </Link>
      </nav>
    </article>
  );
}