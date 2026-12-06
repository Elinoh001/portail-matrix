import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Target } from 'lucide-react';
import { Formula, Inline } from '../components/FormulaBlock';
import CodeBlock from '../components/CodeBlock';
import MatrixDisplay from '../components/MatrixDisplay';

export default function Chapter2() {
  return (
    <article className="space-y-6">
      <div className="card bg-gradient-to-br from-primary-600 to-primary-800 text-white border-0">
        <div className="text-sm text-primary-200 mb-1">Chapitre 2 · Partie 2</div>
        <h1 className="text-3xl font-bold">Addition, soustraction et multiplication</h1>
      </div>

      <div className="card">
        <div className="flex items-center gap-2 text-primary-700 font-semibold mb-3">
          <Target size={18} /> Objectifs
        </div>
        <ul className="list-disc list-inside text-slate-700 space-y-1">
          <li>Appliquer les règles de compatibilité.</li>
          <li>Calculer un produit matriciel.</li>
          <li>Distinguer produit matriciel / terme à terme.</li>
        </ul>
      </div>

      <section className="card space-y-4">
        <h2 className="text-2xl">1. Addition</h2>
        <p className="text-slate-700">Mêmes dimensions requises.</p>
        <Formula tex="(A + B)_{ij} = a_{ij} + b_{ij}" />

        <div className="my-6 p-4 bg-slate-50 rounded-lg">
          <p className="text-sm text-slate-600 text-center mb-4">
            Exemple visuel : addition de deux matrices 2×2
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <MatrixDisplay matrix={[[1, 2], [3, 4]]} label="A" />
            <span className="text-3xl text-slate-400 font-mono">+</span>
            <MatrixDisplay matrix={[[5, 6], [7, 8]]} label="B" />
            <span className="text-3xl text-slate-400 font-mono">=</span>
            <MatrixDisplay matrix={[[6, 8], [10, 12]]} label="A + B" />
          </div>
        </div>

        <CodeBlock
          code={`import numpy as np\nA = np.array([[1, 2], [3, 4]])\nB = np.array([[5, 6], [7, 8]])\nprint(A + B)`}
        />
      </section>

      <section className="card space-y-4">
        <h2 className="text-2xl">2. Produit matriciel</h2>
        <p className="text-slate-700">
          Valide si <Inline tex="\text{colonnes}(A) = \text{lignes}(B)" />.
        </p>
        <Formula tex="(AB)_{ij} = \sum_{k=1}^{n} a_{ik}\, b_{kj}" />
        <CodeBlock
          code={`import numpy as np\nA = np.array([[1, 2], [3, 4]])\nB = np.array([[5, 6], [7, 8]])\nprint(A @ B)`}
        />
      </section>

      <nav className="flex justify-between">
        <Link to="/cours/chapitre-1" className="btn-secondary">
          <ArrowLeft size={16} /> Chapitre 1
        </Link>
        <Link to="/cours/chapitre-3" className="btn-primary">
          Chapitre 3 <ArrowRight size={16} />
        </Link>
      </nav>
    </article>
  );
}