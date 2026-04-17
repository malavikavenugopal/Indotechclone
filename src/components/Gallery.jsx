import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null)
  
  const images = [
    { id: 1, title: 'Live at Berlin', color: 'from-orange-500' },
    { id: 2, title: 'Studio Sessions', color: 'from-purple-500' },
    { id: 3, title: 'Tomorrowland', color: 'from-blue-500' },
    { id: 4, title: 'Warehouse Rave', color: 'from-red-500' },
    { id: 5, title: 'Press Shoot', color: 'from-pink-500' },
    { id: 6, title: 'Backstage', color: 'from-green-500' },
  ]

  return (
    <section id="gallery" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="section-heading text-3xl md:text-5xl text-white mb-2 text-center">
          Tour <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-purple-600">Gallery</span>
        </h2>
        <div className="w-24 h-1 bg-red-600 rounded-full mx-auto mb-16" />
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((img, i) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              onClick={() => setSelectedImage(img)}
              className="aspect-square relative overflow-hidden rounded-xl cursor-pointer group bg-gray-900 border border-white/5"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${img.color} to-black opacity-30 group-hover:scale-110 transition-transform duration-700`} />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <svg className="w-8 h-8 text-white mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                  <span className="text-white font-bold uppercase tracking-widest text-xs" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                    {img.title}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lightbox-overlay"
            onClick={() => setSelectedImage(null)}
          >
            <button className="absolute top-6 right-6 text-white hover:text-red-500 transition-colors">
              <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="relative max-w-4xl w-full mx-6 popup-content"
              onClick={e => e.stopPropagation()}
            >
              <div className={`w-full aspect-video bg-gradient-to-br ${selectedImage.color} to-black rounded-lg border border-white/20 flex flex-col items-center justify-center relative overflow-hidden shadow-2xl shadow-${selectedImage.color.split('-')[1]}-600/20`}>
                <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
                <h3 className="text-4xl text-white font-bold z-10 uppercase tracking-widest" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                  {selectedImage.title}
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
