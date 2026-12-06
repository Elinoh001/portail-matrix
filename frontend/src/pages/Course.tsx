import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';

const CHAPTERS = [
  { num: 1, title: 'Introduction et définitions', desc: 'Notion de matrice, notation, typologie.', to: '/cours/chapitre-1' },
  { num: 2, title: 'Addition, soustraction et multiplication', desc: 'Compatibilité, règle ligne × colonne.', to: '/cours/chapitre-2' },
  { num: 3, title: 'Déterminant et matrice inverse', desc: 'Sarrus, Laplace, Gauss-Jordan.', to: '/cours/chapitre-3' },
  { num: 4, title: 'Exemples pratiques et conclusion', desc: 'Systèmes, transformations, Markov.', to: '/cours/chapitre-4' },
];

export default function Course() {
  return (
    <div className="space-y-8">
      <div className="card bg-gradient-to-br from-primary-600 to-primary-800 text-white border-0">
        <BookOpen className="w-10 h-10 mb-3 text-primary-200" />
        <h1 className="text-3xl font-bold mb-2">Cours complet</h1>
        <p className="text-primary-100">Quatre chapitres progressifs sur les opérations fondamentales.</p>
      </div>
      <div className="space-y-4">
        {CHAPTERS.map((c) => (
          <Link key={c.num} to={c.to} className="card flex gap-4 hover:shadow-md hover:border-primary-300 transition group">
            <div className="flex-shrink-0 w-14 h-14 rounded-lg bg-primary-600 text-white flex items-center justify-center font-bold text-xl">{c.num}</div>
            <div className="flex-1">
              <h2 className="font-semibold text-lg group-hover:text-primary-700 transition">Chapitre {c.num} — {c.title}</h2>
              <p className="text-sm text-slate-600 mt-1">{c.desc}</p>
            </div>
            <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-primary-600 self-center" />
          </Link>
        ))}
      </div>
    </div>
  );
}