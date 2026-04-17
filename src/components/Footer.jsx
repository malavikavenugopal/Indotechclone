export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-black py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          
          {/* Logo / Brand */}
          <div className="flex flex-col items-center md:items-start gap-4">
            <a href="#home" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-600 to-purple-700 flex items-center justify-center">
                <span className="text-white font-bold text-[10px]" style={{ fontFamily: 'Orbitron, sans-serif' }}>IP</span>
              </div>
              <span className="text-white font-bold text-lg tracking-widest uppercase" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                Indotech Project
              </span>
            </a>
            
            <p className="text-gray-500 text-sm max-w-xs">
              Futuristic Techno / Industrial Soundscapes / Cybernetic Beats.
            </p>
          </div>
          
          {/* Contact Details */}
          <div className="flex flex-col gap-2">
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-2" style={{ fontFamily: 'Orbitron, sans-serif' }}>Contact details</h4>
            <a href="mailto:booking@indotechproject.com" className="text-gray-400 hover:text-red-500 transition-colors text-sm font-mono flex items-center justify-center md:justify-start gap-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
              booking@indotechproject.com
            </a>
            <a href="tel:+1234567890" className="text-gray-400 hover:text-purple-500 transition-colors text-sm font-mono flex items-center justify-center md:justify-start gap-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
              +1 234 567 890
            </a>
          </div>
          
        </div>
        
        <div className="w-full h-px bg-white/10 my-8" />
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500 font-mono">
          <p>&copy; {currentYear} Indotech Project. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
        
      </div>
    </footer>
  )
}
