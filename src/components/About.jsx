import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id="about" className="py-24 bg-black relative overflow-hidden">
      {/* Abstract background shapes */}
      <div className="absolute center right-0 w-[500px] h-[500px] bg-red-900/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-purple-900/10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left: Image */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-tr from-red-600 to-purple-600 rounded-3xl transform rotate-6 opacity-30 blur-sm" />
              <div className="absolute inset-0 border-2 border-white/10 rounded-3xl transform -rotate-3" />
              <div className="relative w-full h-full bg-gray-900 rounded-3xl overflow-hidden glass p-4 flex items-center justify-center">
                {/* Minimalist representation of artist */}
                <div className="w-3/4 h-3/4 border border-white/5 rounded-full flex flex-col items-center justify-center relative overflow-hidden">
                   <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-red-500/20 via-transparent to-transparent opacity-60" />
                   <svg className="w-1/2 h-1/2 text-white/20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                  </svg>
                </div>
              </div>
            </div>
          </motion.div>
          
          {/* Right: Content */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2"
          >
            <h2 className="section-heading text-3xl md:text-5xl text-white mb-6 uppercase leading-tight">
              Welcome to the <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-purple-600">Future of Sound</span>
            </h2>
            
            <div className="w-16 h-1 bg-red-600 mb-8 rounded-full" />
            
            <div className="space-y-6 text-gray-400 font-light text-lg">
              <p>
                Indotech Project is an immersive electronic music experience that bridges the gap between raw industrial techno and futuristic cybernetic soundscapes.
              </p>
              <p>
                Born from the underground scenes and elevated for festival arenas, every set is a carefully crafted journey through pulsing basslines, hypnotic synths, and relentless rhythm.
              </p>
              
              <ul className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-white/10 text-white/80 font-medium">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-red-500 rounded-full" /> Live DJ Sets
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-purple-500 rounded-full" /> Music Production
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-red-500 rounded-full" /> Festival Events
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-purple-500 rounded-full" /> Sound Design
                </li>
              </ul>
            </div>
            
            <div className="mt-10">
              <a href="#projects" className="btn-outline inline-block">Explore Discography</a>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  )
}
