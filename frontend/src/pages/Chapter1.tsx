import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Target } from 'lucide-react';
import { Formula } from '../components/FormulaBlock';
import CodeBlock from '../components/CodeBlock';
import MatrixDisplay from '../components/MatrixDisplay';

const pythonCode = `import numpy as np

I = np.eye(3)
Z = np.zeros((2, 4))
U = np.ones((3, 3))
D = np.diag([1, 2, 3])
A = np.array([[1, 2], [3, 4]])
print(A.shape)  # (2, 2)`;

export default function Chapter1() {
  return (
    <article className="space-y-6">
      <div className="card bg-gradient-to-br from-primary-600 to-primary-800 text-white border-0">
        <div className="text-sm text-primary-200 mb-1">Chapitre 1 · Partie 1</div>
        <h1 className="text-3xl font-bold">Introduction et définitions</h1>
      </div>

      <div className="card">
        <div className="flex items-center gap-2 text-primary-700 font-semibold mb-3">
          <Target size={18} /> Objectifs
        </div>
        <ul className="list-disc list-inside text-slate-700 space-y-1">
          <li>Comprendre la notion de matrice.</li>
          <li>Distinguer dimensions et ordre.</li>
          <li>Reconnaître les types de matrices.</li>
        </ul>
      </div>

      <section className="card space-y-4">
        <h2 className="text-2xl">1. Définition</h2>
        <p className="text-slate-700">
          Une <strong>matrice</strong> est un tableau rectangulaire de nombres.
        </p>
        <Formula tex="A = \begin{pmatrix} a_{11} & \cdots & a_{1n} \\ \vdots & \ddots & \vdots \\ a_{m1} & \cdots & a_{mn} \end{pmatrix}" />
      </section>

      <section className="card space-y-4">
        <h2 className="text-2xl">2. Typologie</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold mb-2">Identité</h3>
            <MatrixDisplay matrix={[[1, 0, 0], [0, 1, 0], [0, 0, 1]]} />
          </div>
          <div>
            <h3 className="font-semibold mb-2">Nulle</h3>
            <MatrixDisplay matrix={[[0, 0, 0], [0, 0, 0]]} />
          </div>
          <div>
            <h3 className="font-semibold mb-2">Diagonale</h3>
            <MatrixDisplay matrix={[[2, 0, 0], [0, -1, 0], [0, 0, 5]]} />
          </div>
          <div>
            <h3 className="font-semibold mb-2">Triangulaire</h3>
            <MatrixDisplay matrix={[[1, 4, 7], [0, 5, 8], [0, 0, 9]]} />
          </div>
        </div>
      </section>

      <section className="card">
        <h2 className="text-2xl mb-4">3. Code Python</h2>
        <CodeBlock code={pythonCode} />
      </section>

      <nav className="flex justify-between">
        <Link to="/cours" className="btn-secondary">
          <ArrowLeft size={16} /> Sommaire
        </Link>
        <Link to="/cours/chapitre-2" className="btn-primary">
          Chapitre 2 <ArrowRight size={16} />
        </Link>
      </nav>
    </article>
  );
}