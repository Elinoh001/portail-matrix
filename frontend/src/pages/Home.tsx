import { Link } from 'react-router-dom';
import { BookOpen, Calculator, ClipboardList, Sigma, ArrowRight, Target } from 'lucide-react';
import { MEMBERS } from '../data/members';

const FEATURES = [
  { icon: BookOpen, title: 'Cours interactif', desc: '4 chapitres progressifs.', to: '/cours' },
  { icon: Calculator, title: 'Calculateur matriciel', desc: 'Opérations avec étapes et code Python.', to: '/calculateur' },
  { icon: ClipboardList, title: 'Exercices auto-corrigés', desc: '3 niveaux, score et explications.', to: '/exercices' },
];
const CHAPTERS = [
  { num: 1, title: 'Introduction et définitions', desc: 'Notion de matrice, typologie.' },
  { num: 2, title: 'Addition, soustraction, multiplication', desc: 'Compatibilité et produit ligne × colonne.' },
  { num: 3, title: 'Déterminant et matrice inverse', desc: 'Sarrus, Laplace, Gauss-Jordan.' },
  { num: 4, title: 'Applications pratiques', desc: 'Systèmes, transformations, Markov.' },
];

export default function Home() {
  return (
    <div className="space-y-16">
      <section className="text-center py-12">
        <div className="inline-flex items-center gap-2 bg-primary-50 text-primary-700 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
          <Sigma size={16} /> Portail pédagogique · Calcul numérique
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 max-w-4xl mx-auto leading-tight">
          Étude des opérations fondamentales sur les matrices en calcul numérique
        </h1>
        <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto">
          Une plateforme interactive pour comprendre, manipuler et maîtriser les matrices.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link to="/cours" className="btn-primary">Découvrir le cours <ArrowRight size={16} /></Link>
          <Link to="/calculateur" className="btn-secondary">Essayer le calculateur</Link>
        </div>
      </section>

      <section className="card max-w-4xl mx-auto">
        <div className="flex items-center gap-2 text-primary-700 font-semibold mb-3"><Target size={18} /> Contexte</div>
        <p className="text-slate-600 leading-relaxed">
          Dans le cadre du calcul numérique — extension des objets de calculs aux matrices — 
          cette application propose une étude interactive des opérations fondamentales sur les matrices.
        </p>
      </section>

      <section>
        <h2 className="text-2xl text-center mb-8">Fonctionnalités principales</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {FEATURES.map((f) => (
            <Link key={f.title} to={f.to} className="card hover:shadow-md hover:border-primary-300 transition group">
              <f.icon className="w-8 h-8 text-primary-600 mb-3 group-hover:scale-110 transition" />
              <h3 className="font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-slate-600">{f.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl text-center mb-8">Les 4 parties du cours</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {CHAPTERS.map((c) => (
            <Link key={c.num} to="/cours" className="card flex gap-4 hover:shadow-md transition">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary-600 text-white flex items-center justify-center font-bold text-lg">{c.num}</div>
              <div><h3 className="font-semibold">{c.title}</h3><p className="text-sm text-slate-600 mt-1">{c.desc}</p></div>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl text-center mb-8">Répartition du travail</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {MEMBERS.map((m) => (
            <div key={m.id} className="card text-center">
              <div className="w-14 h-14 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center mx-auto mb-3 font-bold">{m.id}</div>
              <h3 className="font-semibold text-sm">{m.name}</h3>
              <p className="text-xs text-slate-500 mt-1">{m.chapter}</p>
              <p className="text-xs text-slate-600 mt-2">{m.part}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}