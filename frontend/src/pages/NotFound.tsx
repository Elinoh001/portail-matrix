import { Link } from 'react-router-dom';
import { Home, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="text-center py-20">
      <div className="text-9xl font-bold text-primary-200 mb-4">404</div>
      <h1 className="text-3xl font-bold mb-3">Page introuvable</h1>
      <p className="text-slate-600 mb-8 max-w-md mx-auto">
        La page que vous cherchez n'existe pas ou a été déplacée.
      </p>
      <div className="flex justify-center gap-3">
        <Link to="/" className="btn-primary">
          <Home size={16} /> Retour à l'accueil
        </Link>
        <Link to="/cours" className="btn-secondary">
          <Search size={16} /> Voir le cours
        </Link>
      </div>
    </div>
  );
}
