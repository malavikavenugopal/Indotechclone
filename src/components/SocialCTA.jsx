export default function SocialCTA() {
  return (
    <section id="booking" className="grid grid-cols-1 md:grid-cols-3 w-full border-t border-white/10">
      
      {/* YouTube */}
      <a href="https://youtube.com" target="_blank" rel="noreferrer" className="group relative h-64 md:h-80 flex items-center justify-center overflow-hidden border-b md:border-b-0 md:border-r border-white/10 bg-black">
        <div className="absolute inset-0 bg-gradient-to-br from-red-900/50 to-black grayscale group-hover:grayscale-0 transition-all duration-700" />
        <div className="relative z-10 text-center transform group-hover:scale-110 transition-transform duration-500">
           <svg className="w-12 h-12 text-white/50 group-hover:text-red-600 transition-colors duration-500 mx-auto mb-4" fill="currentColor" viewBox="0 0 24 24">
             <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
           </svg>
           <h3 className="text-white font-bold text-2xl uppercase tracking-widest" style={{ fontFamily: 'Orbitron, sans-serif' }}>YouTube</h3>
           <span className="text-red-500 text-sm mt-2 block opacity-0 group-hover:opacity-100 transition-opacity duration-500">Watch Live Sets</span>
        </div>
      </a>

      {/* Instagram */}
      <a href="https://instagram.com" target="_blank" rel="noreferrer" className="group relative h-64 md:h-80 flex items-center justify-center overflow-hidden border-b md:border-b-0 md:border-r border-white/10 bg-black">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/50 to-black grayscale group-hover:grayscale-0 transition-all duration-700" />
        <div className="relative z-10 text-center transform group-hover:scale-110 transition-transform duration-500">
           <svg className="w-12 h-12 text-white/50 group-hover:text-pink-500 transition-colors duration-500 mx-auto mb-4" fill="currentColor" viewBox="0 0 24 24">
             <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
           </svg>
           <h3 className="text-white font-bold text-2xl uppercase tracking-widest" style={{ fontFamily: 'Orbitron, sans-serif' }}>Instagram</h3>
           <span className="text-pink-500 text-sm mt-2 block opacity-0 group-hover:opacity-100 transition-opacity duration-500">Follow the journey</span>
        </div>
      </a>

      {/* Booking */}
      <a href="mailto:booking@indotechproject.com" className="group relative h-64 md:h-80 flex items-center justify-center overflow-hidden bg-black">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-black grayscale group-hover:grayscale-0 transition-all duration-700" />
        <div className="relative z-10 text-center transform group-hover:scale-110 transition-transform duration-500">
           <svg className="w-12 h-12 text-white/50 group-hover:text-white transition-colors duration-500 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
           </svg>
           <h3 className="text-white font-bold text-2xl uppercase tracking-widest" style={{ fontFamily: 'Orbitron, sans-serif' }}>Booking</h3>
           <span className="text-white text-sm mt-2 block opacity-0 group-hover:opacity-100 transition-opacity duration-500">Available Worldwide</span>
        </div>
      </a>

    </section>
  )
}
