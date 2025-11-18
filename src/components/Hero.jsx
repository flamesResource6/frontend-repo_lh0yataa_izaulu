import Spline from '@splinetool/react-spline';
import { motion } from 'framer-motion';

function Hero() {
  return (
    <section className="relative min-h-[92vh] pt-16 overflow-hidden">
      {/* Spline 3D scene */}
      <div className="absolute inset-0">
        <Spline scene="https://prod.spline.design/EF7JOSsHLk16Tlw9/scene.splinecode" style={{ width: '100%', height: '100%' }} />
      </div>

      {/* Gradient, noise and vignette overlays */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900/30 to-slate-900/90" />
      <div className="pointer-events-none absolute inset-0 [background-image:radial-gradient(ellipse_at_center,rgba(244,114,182,0.12),transparent_50%)]" />
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_120px_rgba(2,6,23,0.9)]" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="min-h-[70vh] grid lg:grid-cols-2 items-center gap-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-fuchsia-300 text-xs">
              <span className="w-1.5 h-1.5 bg-fuchsia-400 rounded-full animate-pulse" />
              New drop • Cyber Anime Portal
            </div>
            <h1 className="mt-5 text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight bg-gradient-to-br from-white via-fuchsia-200 to-purple-300 bg-clip-text text-transparent">
              Dive into futuristic anime worlds
            </h1>
            <p className="mt-4 text-slate-300 text-base sm:text-lg max-w-xl">
              Discover neon-drenched adventures, cosmic odysseys, and cybernetic legends. Curated collections, smooth transitions, and an interactive 3D hero scene.
            </p>
            <div className="mt-8 flex items-center gap-4 justify-center lg:justify-start">
              <a href="#featured" className="relative inline-flex h-12 items-center justify-center rounded-xl bg-gradient-to-tr from-fuchsia-600 to-indigo-600 px-6 text-white font-medium shadow-[0_10px_30px_rgba(168,85,247,0.35)] transition-transform hover:scale-[1.02]">
                Explore Featured
              </a>
              <a href="#genres" className="inline-flex h-12 items-center justify-center rounded-xl border border-white/15 px-6 text-slate-200 hover:bg-white/5 transition-colors">
                Browse Genres
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            viewport={{ once: true }}
            className="hidden lg:block"
          >
            {/* Empty column so 3D has space and content balances */}
          </motion.div>
        </div>
      </div>

      {/* Floating glow orbs */}
      <div className="pointer-events-none absolute -left-10 top-1/3 h-40 w-40 rounded-full bg-fuchsia-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-10 bottom-1/4 h-40 w-40 rounded-full bg-indigo-500/10 blur-3xl" />
    </section>
  );
}

export default Hero;
