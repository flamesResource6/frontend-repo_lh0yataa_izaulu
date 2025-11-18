import { motion } from 'framer-motion';

const cards = [
  {
    title: 'Neon City Ronin',
    tag: 'Cyberpunk',
    img: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=1600&auto=format&fit=crop',
  },
  {
    title: 'Starbound Odyssey',
    tag: 'Space Opera',
    img: 'https://images.unsplash.com/photo-1520975922155-0f7b0ddd3eb3?q=80&w=1600&auto=format&fit=crop',
  },
  {
    title: 'Spirit Circuit',
    tag: 'Mecha',
    img: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1600&auto=format&fit=crop',
  },
];

function Featured() {
  return (
    <section id="featured" className="relative py-20 bg-gradient-to-b from-slate-900 to-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Featured Worlds</h2>
          <a href="#" className="text-fuchsia-300 text-sm hover:text-white transition-colors">See all</a>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((c, i) => (
            <motion.article
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5"
            >
              <img src={c.img} alt="" className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />
              <div className="absolute bottom-0 p-5">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-300 text-xs mb-2">
                  {c.tag}
                </div>
                <h3 className="text-white font-semibold text-lg">{c.title}</h3>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* subtle separators */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
}

export default Featured;
