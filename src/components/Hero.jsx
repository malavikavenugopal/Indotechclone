import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black overflow-x-hidden">
      {/* Background Gradient & Glow effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-[#0a0005] to-[#12001a] z-0" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600/20 rounded-full blur-[120px] z-0 mix-blend-screen mix-blend-screen pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-700/20 rounded-full blur-[120px] z-0 mix-blend-screen pointer-events-none" />
      
      {/* Container */}
      <div className="max-w-7xl mx-auto px-6 w-full h-full flex flex-col md:flex-row items-center justify-between relative z-10 pt-20">
        
        {/* Left Content */}
        <div className="w-full md:w-1/2 flex flex-col items-start justify-center pt-20 pb-10 md:py-0 relative z-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-red-500 font-bold uppercase tracking-[0.2em] text-sm md:text-base mb-4" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
              Welcome to the future of sound
            </h2>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-tight uppercase mb-6" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              Avatar <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-pink-500 to-purple-600">
                Indotech
              </span>
              <br/> Project
            </h1>
            <p className="text-gray-400 text-lg md:text-xl mb-10 max-w-md font-light">
              Experience the convergence of dark techno aesthetics and high-voltage energy.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <a href="#album" className="btn-primary flex items-center gap-2">
                Latest Release
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="btn-outline flex items-center gap-2">
                Instagram
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Content / Image */}
        <div className="w-full md:w-1/2 h-full flex items-center justify-center pt-10 md:pt-20 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative w-full max-w-lg aspect-square lg:aspect-[4/5] object-contain flex items-center justify-center"
          >
            {/* The DJ image container - we use a placeholder styling since we don't have images */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10 bottom-0" />
            <div className="w-full h-full rounded-2xl bg-gray-900 border border-white/5 overflow-hidden flex items-center justify-center relative relative group">
              
              <div className="absolute inset-0 bg-gradient-to-br from-red-600/30 to-purple-800/30 opacity-50 group-hover:opacity-70 transition-opacity duration-500 blur-xl" />
              
              {/* Abstract graphic imitating a DJ / Silhouette */}
              <svg className="w-4/5 h-4/5 text-white/10" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 14.5c-2.49 0-4.5-2.01-4.5-4.5S9.51 7.5 12 7.5s4.5 2.01 4.5 4.5-2.01 4.5-4.5 4.5zM12 9c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
              </svg>
              
              {/* Overlay Text */}
              <div className="absolute bottom-10 left-0 w-full text-center z-20">
                <span className="text-gray-500 font-bold tracking-[0.5em] uppercase text-xs">Indotech DJ Set</span>
              </div>
            </div>
            
            {/* Decorative elements around image */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border-t-2 border-r-2 border-red-500/50 rounded-tr-3xl" />
            <div className="absolute -bottom-4 -left-4 w-24 h-24 border-b-2 border-l-2 border-purple-500/50 rounded-bl-3xl" />
          </motion.div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-gray-500 text-xs uppercase tracking-widest font-bold">Scroll</span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-red-500 to-transparent" />
      </motion.div>
    </section>
  )
}
