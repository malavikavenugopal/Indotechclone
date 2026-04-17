import { motion } from 'framer-motion'

const releases = [
  { id: 1, title: 'Dark Phase', type: 'Single', cover: 'DP' },
  { id: 2, title: 'Red Matter', type: 'EP', cover: 'RM' },
  { id: 3, title: 'Velocity', type: 'Single', cover: 'VE' },
  { id: 4, title: 'The Grid', type: 'Album', cover: 'TG' },
  { id: 5, title: 'Pulse Rate', type: 'Single', cover: 'PR' },
  { id: 6, title: 'Synthetic', type: 'EP', cover: 'SY' },
]

export default function ProjectsGrid() {
  return (
    <section className="py-24 bg-[#030005]">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="section-heading text-3xl md:text-5xl text-white mb-2">
              All <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">Releases</span>
            </h2>
            <div className="w-24 h-1 bg-purple-600 rounded-full" />
          </div>
          <a href="#" className="text-gray-400 hover:text-white transition-colors uppercase tracking-widest text-sm font-bold hidden sm:block">View All →</a>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {releases.map((item, i) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative"
            >
              <div className="aspect-square w-full rounded-xl overflow-hidden bg-gray-900 border border-white/5 relative z-10 group-hover:border-purple-500/50 transition-colors duration-300">
                {/* Fallback image */}
                <div className="absolute inset-0 flex items-center justify-center bg-[conic-gradient(at_center,_var(--tw-gradient-stops))] from-gray-900 via-gray-800 to-black">
                   <h3 className="text-4xl text-white/10 font-black tracking-widest">
                     {item.cover}
                   </h3>
                </div>
                
                {/* Overlay actions */}
                <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-4 backdrop-blur-sm">
                  <button className="btn-primary py-2 px-6 text-xs w-2/3">Download</button>
                  <button className="btn-outline py-2 px-6 text-xs w-2/3 flex items-center justify-center gap-2 hover:border-green-500 hover:text-green-500 hover:shadow-[0_0_15px_rgba(34,197,94,0.4)]">
                    Spotify
                  </button>
                </div>
              </div>
              
              <div className="mt-4">
                <div className="text-xs text-purple-400 font-bold uppercase tracking-widest mb-1">{item.type}</div>
                <h4 className="text-white text-xl font-bold uppercase" style={{ fontFamily: 'Orbitron, sans-serif' }}>{item.title}</h4>
              </div>
              
              {/* Glow effect on hover */}
              <div className="absolute inset-0 z-0 bg-purple-600/0 group-hover:bg-purple-600/20 blur-xl transition-all duration-300 rounded-full scale-90 top-4" />
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  )
}
