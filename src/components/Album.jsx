import { motion } from 'framer-motion'

export default function Album() {
  return (
    <section id="album" className="py-24 bg-[#080000] relative">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="glass rounded-3xl p-8 md:p-12 relative overflow-hidden border border-red-900/30">
          {/* Overlay elements */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-red-900/20 to-transparent pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-red-600/20 rounded-full blur-[80px]" />
          
          <div className="flex flex-col md:flex-row gap-12 relative z-10">
            
            {/* Tracklist info */}
            <div className="w-full md:w-1/2 flex flex-col justify-center">
              <span className="text-red-500 font-bold uppercase tracking-[0.3em] text-xs mb-2 block">New Release</span>
              <h2 className="text-4xl md:text-5xl font-black text-white mb-6 uppercase" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                Cyber <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-pink-500">Genesis</span> EP
              </h2>
              
              <p className="text-gray-400 mb-8 max-w-md">
                The highly anticipated 4-track EP pushing the boundaries of hard techno. Featuring driving basslines and atmospheric dystopian melodies.
              </p>
              
              <div className="space-y-4 mb-8">
                {[
                  { num: "01", title: "System Override", time: "6:24" },
                  { num: "02", title: "Neon Blood", time: "5:48" },
                  { num: "03", title: "Cyber Genesis", time: "7:12" },
                  { num: "04", title: "Final Protocol", time: "6:05" },
                ].map((track, i) => (
                  <div key={i} className="flex items-center justify-between group hover:bg-white/5 p-2 rounded transition-colors cursor-pointer">
                    <div className="flex items-center gap-4">
                      <span className="text-gray-600 font-bold font-mono">{track.num}</span>
                      <span className="text-gray-300 group-hover:text-red-400 transition-colors font-medium">{track.title}</span>
                    </div>
                    <span className="text-gray-500 text-sm">{track.time}</span>
                  </div>
                ))}
              </div>
              
              <div className="flex gap-4 items-center">
                <button className="btn-primary">Download Now</button>
                <div className="text-gray-500 text-sm uppercase tracking-wider font-bold">Out Everywhere</div>
              </div>
            </div>
            
            {/* Artwork */}
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full md:w-1/2 flex items-center justify-center lg:justify-end"
            >
              <div className="w-full max-w-md aspect-square relative group">
                {/* Glow behind */}
                <div className="absolute inset-0 bg-red-600 opacity-20 blur-2xl group-hover:opacity-40 transition-opacity duration-500 rounded-xl" />
                
                {/* Artwork box */}
                <div className="relative w-full h-full bg-gray-900 border border-white/10 rounded-xl overflow-hidden shadow-2xl z-10 flex items-center justify-center">
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#2a0000] to-black" />
                  
                  {/* Decorative artwork element */}
                  <div className="relative w-2/3 h-2/3 border border-red-500/30 rounded-full flex items-center justify-center rotate-45 group-hover:rotate-90 transition-transform duration-1000">
                    <div className="w-1/2 h-1/2 border-2 border-red-500/50" />
                  </div>
                  
                  <div className="absolute bottom-6 w-full text-center">
                    <span className="text-white font-bold tracking-[0.5em] uppercase text-xl" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                      CYBER <span className="text-red-500">GENESIS</span>
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
            
          </div>
        </div>
        
      </div>
    </section>
  )
}
