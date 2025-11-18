import { motion } from 'framer-motion';

const genres = [
  'Cyberpunk',
  'Mecha',
  'Space Opera',
  'Isekai',
  'Fantasy',
  'Psychological',
  'Sci-Fi',
  'Slice of Life',
];

function Genres() {
  return (
    <section id="genres" className="relative py-20 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Browse by Genre</h2>
          <p className="text-slate-400 mt-1">Pick a vibe and start exploring.</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {genres.map((g, i) => (
            <motion.button
              key={g}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-4 text-left hover:border-fuchsia-400/40 hover:bg-fuchsia-500/5 transition"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br from-fuchsia-500/10 to-indigo-500/10" />
              <span className="relative z-10 font-medium text-slate-200">{g}</span>
            </motion.button>
          ))}
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
}

export default Genres;
