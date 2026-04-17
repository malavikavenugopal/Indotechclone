import { motion } from 'framer-motion'

export default function VideoSection() {
  return (
    <section className="relative w-full h-[60vh] md:h-[80vh] overflow-hidden flex items-center justify-center">
      {/* Background container - simulating video */}
      <div className="absolute inset-0 bg-gray-900">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/40 via-black to-black" />
        
        {/* Animated elements representing visualizer/performance */}
        <div className="absolute bottom-0 w-full flex items-end justify-center gap-1 opacity-20 h-1/2">
           {[...Array(20)].map((_, i) => (
             <motion.div 
               key={i}
               animate={{ height: ["10%", "100%", "20%", "80%", "10%"] }}
               transition={{ duration: 1.5 + Math.random() * 2, repeat: Infinity, ease: "easeInOut" }}
               className="w-4 bg-red-600 rounded-t-sm"
             />
           ))}
        </div>
      </div>
      
      {/* Dark overlay for contrast */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
      
      {/* Content */}
      <div className="relative z-10 text-center px-6">
        <motion.div
           initial={{ scale: 0.8, opacity: 0 }}
           whileInView={{ scale: 1, opacity: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
        >
          <button className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mx-auto mb-8 cursor-pointer hover:bg-black/40 hover:border-red-500 hover:glow-red transition-all duration-300 group">
            <svg className="w-10 h-10 text-white ml-2 group-hover:text-red-500 transition-colors" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
            </svg>
          </button>
          
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 uppercase tracking-wider" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            Live at Boiler Room
          </h2>
          <p className="text-gray-300 tracking-widest uppercase text-sm">Experience the energy • 2 hours mixed set</p>
        </motion.div>
      </div>
      
      {/* Noise overlay */}
      <div className="absolute inset-0 noise-overlay pointer-events-none" />
    </section>
  )
}
