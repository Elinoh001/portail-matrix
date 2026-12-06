import { useState, useMemo } from 'react';
import { ClipboardList, RotateCcw, CheckCircle2, XCircle } from 'lucide-react';
import { EXERCISES } from '../data/exercises';
import type { Exercise, ExerciseLevel } from '../types/matrix';

const LABELS: Record<ExerciseLevel, string> = { easy: 'Facile', intermediate: 'Intermédiaire', difficult: 'Difficile' };
const COLORS: Record<ExerciseLevel, string> = { easy: 'badge-green', intermediate: 'badge-yellow', difficult: 'badge-red' };

export default function Exercises() {
  const [level, setLevel] = useState<ExerciseLevel>('easy');
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<number | string>('');
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState({ correct: 0, total: 0 });

  const pool = useMemo(() => EXERCISES.filter((e) => e.level === level), [level]);
  const ex: Exercise | undefined = pool[index];

  const restart = (lv: ExerciseLevel = level) => {
    setLevel(lv); setIndex(0); setAnswer(''); setSubmitted(false); setScore({ correct: 0, total: 0 });
  };

  const submit = () => {
    if (!ex || answer === '') return;
    let ok = false;
    if (ex.type === 'qcm') ok = answer === ex.correctIndex;
    else ok = !Number.isNaN(Number(answer)) && Math.abs(Number(answer) - (ex.correctValue ?? 0)) < (ex.tolerance ?? 0.001);
    setSubmitted(true); setScore((s) => ({ correct: s.correct + (ok ? 1 : 0), total: s.total + 1 }));
  };

  const next = () => { if (index + 1 < pool.length) { setIndex(index + 1); setAnswer(''); setSubmitted(false); } };
  const finished = index + 1 === pool.length && submitted;
  const isCorrect = ex && submitted && ((ex.type === 'qcm' && answer === ex.correctIndex) || (ex.type === 'numeric' && Math.abs(Number(answer) - (ex.correctValue ?? 0)) < (ex.tolerance ?? 0.001)));

  return (
    <div className="space-y-6">
      <div className="card bg-gradient-to-br from-primary-600 to-primary-800 text-white border-0">
        <ClipboardList className="w-10 h-10 mb-3 text-primary-200" />
        <h1 className="text-3xl font-bold">Module d'exercices interactifs</h1>
        <p className="text-primary-100 mt-2">Trois niveaux, correction immédiate et explications.</p>
      </div>
      <div className="card flex flex-wrap items-center gap-3">
        <span className="font-semibold text-slate-700">Niveau :</span>
        {(['easy', 'intermediate', 'difficult'] as ExerciseLevel[]).map((lv) => (
          <button key={lv} onClick={() => restart(lv)} className={lv === level ? 'btn-primary' : 'btn-secondary'}>{LABELS[lv]}</button>
        ))}
        <div className="ml-auto flex items-center gap-4 text-sm">
          <span>Score : <strong>{score.correct} / {score.total}</strong></span>
          <button onClick={() => restart()} className="btn-ghost"><RotateCcw size={14} /> Recommencer</button>
        </div>
      </div>
      {ex && (
        <div className="card space-y-4">
          <div className="flex items-center justify-between">
            <span className={COLORS[ex.level]}>{LABELS[ex.level]}</span>
            <span className="text-sm text-slate-500">Question {index + 1} / {pool.length} · Chapitre {ex.chapter}</span>
          </div>
          <p className="text-lg font-medium text-slate-800">{ex.question}</p>
          {ex.type === 'qcm' && ex.options && (
            <div className="space-y-2">
              {ex.options.map((opt, i) => {
                let cls = 'flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition';
                if (!submitted) cls += answer === i ? ' border-primary-500 bg-primary-50' : ' border-slate-200 hover:bg-slate-50';
                else if (i === ex.correctIndex) cls += ' border-green-500 bg-green-50';
                else if (i === answer) cls += ' border-red-500 bg-red-50';
                else cls += ' border-slate-200 opacity-60';
                return (
                  <label key={i} className={cls}>
                    <input type="radio" name={`q-${ex.id}`} disabled={submitted} checked={answer === i} onChange={() => setAnswer(i)} />
                    <span>{opt}</span>
                  </label>
                );
              })}
            </div>
          )}
          {ex.type === 'numeric' && (
            <input type="text" inputMode="decimal" disabled={submitted} value={answer} onChange={(e) => setAnswer(e.target.value)} placeholder="Votre réponse" className="border rounded-lg px-3 py-2 w-48" />
          )}
          {!submitted && <button className="btn-primary" onClick={submit} disabled={answer === ''}>Valider</button>}
          {submitted && (
            <div className={`p-4 rounded-lg border-l-4 ${isCorrect ? 'bg-green-50 border-green-500' : 'bg-red-50 border-red-500'}`}>
              <div className="flex items-center gap-2 font-semibold mb-2">
                {isCorrect ? <><CheckCircle2 size={18} className="text-green-600" /> <span className="text-green-800">Correct</span></> : <><XCircle size={18} className="text-red-600" /> <span className="text-red-800">Incorrect</span></>}
              </div>
              <p className="text-sm text-slate-700">{ex.explanation}</p>
            </div>
          )}
          {finished && (
            <div className="text-center pt-4 border-t">
              <p className="text-lg font-semibold mb-2">Série terminée !</p>
              <p className="text-slate-600 mb-3">Score : {score.correct} / {score.total}</p>
              <button className="btn-primary" onClick={() => restart()}><RotateCcw size={16} /> Recommencer</button>
            </div>
          )}
          {!finished && submitted && <button className="btn-primary" onClick={next}>Question suivante →</button>}
        </div>
      )}
    </div>
  );
}