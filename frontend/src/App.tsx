import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Course from './pages/Course';
import Chapter1 from './pages/Chapter1';
import Chapter2 from './pages/Chapter2';
import Chapter3 from './pages/Chapter3';
import Chapter4 from './pages/Chapter4';
import Calculator from './pages/Calculator';
import Exercises from './pages/Exercises';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cours" element={<Course />} />
          <Route path="/cours/chapitre-1" element={<Chapter1 />} />
          <Route path="/cours/chapitre-2" element={<Chapter2 />} />
          <Route path="/cours/chapitre-3" element={<Chapter3 />} />
          <Route path="/cours/chapitre-4" element={<Chapter4 />} />
          <Route path="/calculateur" element={<Calculator />} />
          <Route path="/exercices" element={<Exercises />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}