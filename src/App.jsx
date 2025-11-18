import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Featured from './components/Featured';
import Genres from './components/Genres';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <Navbar />
      <Hero />
      <Featured />
      <Genres />
      <footer className="relative py-10 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-400">© {new Date().getFullYear()} NeonAnime. All rights reserved.</p>
            <div className="flex items-center gap-4 text-sm">
              <a href="#" className="text-slate-400 hover:text-white">Privacy</a>
              <span className="text-slate-700">•</span>
              <a href="#" className="text-slate-400 hover:text-white">Terms</a>
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </footer>
    </div>
  );
}

export default App;
