import { Menu, Search } from "lucide-react";

function Navbar() {
  return (
    <header className="fixed top-0 inset-x-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-slate-900/50 bg-slate-900/40 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-fuchsia-500 via-purple-500 to-blue-500 shadow-lg shadow-fuchsia-500/20" />
          <span className="text-white text-lg font-semibold tracking-tight">NeonAnime</span>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm">
          <a className="text-slate-300 hover:text-white transition-colors" href="#featured">Featured</a>
          <a className="text-slate-300 hover:text-white transition-colors" href="#genres">Genres</a>
          <a className="text-slate-300 hover:text-white transition-colors" href="#new">New</a>
        </nav>
        <div className="flex items-center gap-3">
          <div className="relative hidden sm:block">
            <input
              placeholder="Search anime..."
              className="w-56 bg-white/5 border border-white/10 rounded-xl h-10 pl-10 pr-3 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-fuchsia-500/50"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
          <button className="md:hidden p-2 rounded-lg hover:bg-white/5 text-slate-300">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
