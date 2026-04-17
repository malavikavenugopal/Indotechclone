import { motion } from 'framer-motion'

const events = [
  { id: 1, date: 'OCT 24', time: '23:00 - 06:00', name: 'Techno Syndicate', location: 'Berlin, DE', venue: 'Berghain', status: 'upcoming' },
  { id: 2, date: 'NOV 12', time: '22:00 - 05:00', name: 'Dark Matter Festival', location: 'London, UK', venue: 'Printworks', status: 'upcoming' },
  { id: 3, date: 'DEC 05', time: '23:30 - 07:00', name: 'Awakenings', location: 'Amsterdam, NL', venue: 'Gashouder', status: 'upcoming' },
  { id: 4, date: 'DEC 31', time: '21:00 - 09:00', name: 'NYE Revolution', location: 'Madrid, ES', venue: 'Fabrik', status: 'sold-out' },
]

export default function Events() {
  return (
    <section id="events" className="py-24 bg-[#0a0005]">
      <div className="max-w-4xl mx-auto px-6">
        
        <div className="text-center mb-16">
          <h2 className="section-heading text-3xl md:text-5xl text-white mb-2">
            Upcoming <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-pink-500">Events</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-red-500 to-pink-500 rounded-full mx-auto" />
        </div>
        
        <div className="space-y-4">
          {events.map((event, i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative"
            >
              {/* Card */}
              <div className="bg-gray-900 border border-white/5 rounded-xl p-6 flex flex-col md:flex-row items-center gap-6 relative z-10 overflow-hidden hover:border-red-500/50 transition-colors duration-300">
                {/* Hover gradient */}
                <div className="absolute inset-0 bg-gradient-to-r from-red-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Date */}
                <div className="flex-shrink-0 text-center md:text-left md:w-32">
                  <div className="text-red-500 font-bold text-2xl uppercase" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                    {event.date.split(' ')[0]}
                  </div>
                  <div className="text-white text-3xl font-black">
                    {event.date.split(' ')[1]}
                  </div>
                </div>
                
                {/* Info */}
                <div className="flex-grow text-center md:text-left">
                  <div className="text-gray-400 text-sm mb-1 font-mono">{event.time}</div>
                  <h3 className="text-xl md:text-2xl text-white font-bold uppercase mb-1" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                    {event.name}
                  </h3>
                  <div className="text-gray-500 text-sm flex items-center justify-center md:justify-start gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {event.venue}, {event.location}
                  </div>
                </div>
                
                {/* Action */}
                <div className="flex-shrink-0 w-full md:w-auto mt-4 md:mt-0">
                  {event.status === 'sold-out' ? (
                    <button disabled className="w-full btn-outline border-gray-600 text-gray-500 hover:border-gray-600 hover:text-gray-500 hover:transform-none hover:shadow-none cursor-not-allowed">
                      Sold Out
                    </button>
                  ) : (
                    <button className="w-full btn-outline group-hover:bg-red-600 group-hover:text-white group-hover:border-red-600 transition-colors">
                      Tickets
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <a href="#" className="text-gray-400 hover:text-white transition-colors uppercase tracking-widest text-sm font-bold border-b border-purple-500 pb-1">
            View Full Tour Schedule
          </a>
        </div>
        
      </div>
    </section>
  )
}
