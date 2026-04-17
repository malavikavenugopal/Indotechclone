import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './App.css';

// Import Components
import FeaturedCarousel from './components/FeaturedCarousel';

// Import Assets
import heroImg from './assets/hero.png';
import aboutImg from './assets/about_new_v2.png';
import albumBanner from './assets/album_banner.png';
import g1 from './assets/g1.png';
import g2 from './assets/g2.png';
import g3 from './assets/g3.png';
import g4 from './assets/g4.png';
import g5 from './assets/g5.png';
import g6 from './assets/g6.png';
import g7 from './assets/g7.png';
import g8 from './assets/g8.png';
import g9 from './assets/g9.png';
import eventsBg from './assets/events_bg.png';
import socialInsta from './assets/social_insta.png';
import album1 from './assets/album1.png';
import album2 from './assets/album2.png';
import album3 from './assets/album3.png';
import album4 from './assets/album4.png';
import album5 from './assets/album5.png';
import album6 from './assets/album6.png';
import album7 from './assets/album7.png';
import album8 from './assets/album8.png';
import concertImg from './assets/concert.png';

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  const cursorGlowRef = useRef(null);
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Entrance
      const tl = gsap.timeline({ delay: 0.3 });
      tl.from('.hero-logo-main h1', { opacity: 0, x: -30, duration: 0.8 })
        .from('.mega-text', { opacity: 0, y: 30, duration: 1, ease: 'power4.out' }, '-=.5')
        .from('.sub-text', { opacity: 0, x: -20, duration: 0.8 }, '-=.4')
        .from('.hero-portrait', { opacity: 0, scale: 1.1, duration: 1.5, ease: 'power2.out' }, '-=1.5');

      // Scroll Reveals
      gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' },
          opacity: 0,
          y: 40,
          duration: 1,
          ease: 'power3.out'
        });
      });

      // About Section Pinned Parallax
      gsap.fromTo(".about-bg-image", 
        { opacity: 0 },
        {
          scrollTrigger: {
            trigger: ".about-section-v2",
            start: "top 80%",
            end: "bottom top",
            scrub: true,
            // Keep it visible until the next section covers it
          },
          opacity: 0.8,
          ease: "none"
        }
      );
    });

    // Cursor Glow
    const onMouseMove = (e) => {
      if (cursorGlowRef.current) {
        cursorGlowRef.current.style.left = e.clientX + 'px';
        cursorGlowRef.current.style.top = e.clientY + 'px';
      }
    };
    document.addEventListener('mousemove', onMouseMove);

    return () => {
      ctx.revert();
      document.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <div className="app-container">
      <div className="cursor-glow" ref={cursorGlowRef}></div>

      {/* HERO SECTION */}
      <section className="hero" ref={heroRef}>
        <div className="hero-top-logo">
          <img src={aboutImg} style={{ width: '40px', borderRadius: '50%' }} alt="Logo Icon" />
          <span>SONIC ARCHIVE</span>
          <span style={{ fontSize: '8px', opacity: 0.6 }}>PROJECT</span>
        </div>

        <img src={heroImg} className="hero-portrait" alt="Artist Hero" />
        
        <div className="hero-content">
          <div className="hero-title-group">
            <div className="hero-avatar-text" style={{ paddingLeft: '10px' }}>A V A T T A R</div>
            <div className="hero-main-logo-text">sonic archive</div>
            <div className="hero-project-text" style={{ paddingLeft: '10px' }}>P R O J E C T</div>
          </div>
        </div>

        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hero-social-bottom">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
          </svg>
          Instagram
        </a>
      </section>

      {/* FEATURED CAROUSEL SECTION */}
      <FeaturedCarousel />

      {/* ABOUT SECTION V2 */}
      <section className="about-section-v2">
        <div className="about-bg-image-wrapper">
          <img src={aboutImg} className="about-bg-image" alt="Artist Profile" />
        </div>
        
        <div className="about-content-right reveal">
          <h2>Welcome to the Future of Sound</h2>
          <p>
            SONIC ARCHIVE is a revolutionary music project that blends the infectious energy of Bollywood 
            with the pulsating beats of Tech House. We're more than just music; we're a global movement 
            breaking down barriers and uniting people through the power of sound along with spectacular visual experience.
          </p>
          <p>
            Born from a desire to create something fresh and exciting, SONIC ARCHIVE takes the familiar 
            sounds of Bollywood and infuses them with the driving rhythms of Tech House. The result? 
            A unique and electrifying sound that's captivating audiences worldwide.
          </p>
          <p>
            Our innovative fusion has garnered incredible responses across the globe. Fans everywhere 
            are loving the unexpected yet strangely perfect marriage of these two genres.
          </p>
          <p>
            Get ready to experience music like never before! We're just getting started, and soon, 
            the SONIC ARCHIVE sound will be taking over cities around the world. Stay tuned for tour 
            dates and upcoming releases.
          </p>
        </div>
      </section>

      {/* ALBUMS SECTION REDESIGN */}
      <section id="albums" className="albums-section-v3">
        <div className="album-title-header reveal">
           <h2>ALBUM</h2>
           <div className="title-line"></div>
        </div>

        <div className="main-album-wrapper reveal">
           <div className="main-album-card" style={{ backgroundImage: `url(${albumBanner})` }}>
              <div className="album-overlay-v3">
                <div className="album-top-brand">A V A T T A R</div>
                
                <div className="album-body-v3">
                  <div className="tracklist-column">
                    {[
                      "ABHI TOH PARTY X BAM BAM",
                      "LUTT LE GAYA X BRASIL",
                      "CHOLI X HALAB",
                      "BHOOL BHULAIYA X CALI PACHANGUERO",
                      "DARLING X UNA VELITA",
                      "KOI LADKI X LET IT DROP NOW",
                      "LAK 28 X TIKTOK",
                      "MAST KALANDAR X DAME UN BESO",
                      "DAKAIT X SASKIN - DHURANDHAR",
                      "MERE KHWABON MEIN JO X ALICANTE",
                      "SAATSAMUNDAR X LETS GO",
                      "BREAKUP PARTY X DRUMS"
                    ].map((track, i) => (
                      <div key={i} className="track-row-v3">
                        {track} - <span>AVATTAR</span>
                      </div>
                    ))}
                  </div>

                  <div className="tracklist-vertical-tag">
                    T R A C K L I S T
                  </div>
                </div>
              </div>
           </div>
           
           <div className="album-actions-v3">
              <button className="download-btn-v3">
                 <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                   <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/>
                 </svg>
                 DOWNLOAD
              </button>
           </div>
        </div>
      </section>

      {/* RELEASE MASTER SECTION (New Layout) */}
      <section className="release-master-section">
        <div className="release-highlight-container reveal">
           <div className="release-master-card large" style={{ backgroundImage: `url(${album2})` }}>
              <div className="release-card-left">
                 <span className="release-brand">A V A T T A R</span>
                 <h2 className="release-main-title">KARVAAN</h2>
                 <h3 className="release-sub-title">X SIMULATION</h3>
              </div>
              <div className="release-card-right">
                 <img src={album2} alt="Karvaan" />
              </div>
           </div>
           <div className="release-action-center">
              <button className="download-btn-v3">
                 <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                   <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/>
                 </svg>
                 DOWNLOAD
              </button>
           </div>
        </div>

        <div className="release-grid-container reveal">
           {[
             { title: 'KOI YAHAN', sub: 'X BAM BAM', img: album3 },
             { title: 'GHAFOOR', sub: 'A SONIC JOURNEY', img: album4 },
             { title: 'ZOHRA', sub: 'FUTURE RHYTHMS', img: album5 },
             { title: 'BREAKUP', sub: 'X DRUMS', img: album1 },
             { title: 'NEON CITY', sub: 'X SIMULATION', img: album6 },
             { title: 'DARK FOREST', sub: 'X MYSTERY', img: album7 }
           ].map((rel, i) => (
             <div key={i} className="release-grid-item">
                <div className="release-master-card small" style={{ backgroundImage: `url(${rel.img})` }}>
                   <div className="release-card-left">
                      <h4 className="release-title-small">{rel.title}</h4>
                      <p className="release-sub-small">{rel.sub}</p>
                   </div>
                   <div className="release-card-right">
                      <img src={rel.img} alt={rel.title} />
                   </div>
                </div>
                <div className="release-action-center">
                   <button className="download-btn-v3" style={{ padding: '8px 30px', fontSize: '12px' }}>
                      <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/>
                      </svg>
                      DOWNLOAD
                   </button>
                </div>
             </div>
           ))}
        </div>
      </section>
      <section id="gallery" className="gallery-section-v3">
        <div className="gallery-title-header reveal">
           <h2>GALLERY</h2>
           <div className="title-line"></div>
        </div>

        <div className="gallery-grid-mosaic reveal">
           <div className="mosaic-col col-1">
              <div className="mosaic-item">
                 <img src={g1} alt="Gallery 1" />
              </div>
              <div className="mosaic-item vertical">
                 <img src={g7} alt="Gallery 7" />
              </div>
           </div>
           <div className="mosaic-col col-2">
              <div className="mosaic-item vertical">
                 <img src={g2} alt="Gallery 2" />
              </div>
              <div className="mosaic-item">
                 <img src={g3} alt="Gallery 3" />
              </div>
              <div className="mosaic-item">
                 <img src={g8} alt="Gallery 8" />
              </div>
           </div>
           <div className="mosaic-col col-3">
              <div className="mosaic-item vertical">
                 <img src={g9} alt="Gallery 9" />
              </div>
              <div className="mosaic-item vertical">
                 <img src={g6} alt="Gallery 6" />
              </div>
           </div>
           <div className="mosaic-col col-4">
              <div className="mosaic-item">
                 <img src={g4} alt="Gallery 4" />
              </div>
              <div className="mosaic-item">
                 <img src={g5} alt="Gallery 5" />
              </div>
           </div>
        </div>
      </section>

      {/* CONCERT DIVIDER */}
      <div className="concert-divider" style={{ backgroundImage: `url(${concertImg})` }}></div>

      {/* EVENTS SECTION V3 */}
      <section id="events" className="events-section-v3" style={{ backgroundImage: `url(${eventsBg})` }}>
        <div className="events-overlay-v3">
          <div className="events-title-header reveal">
             <h2>EVENTS</h2>
             <div className="title-line"></div>
          </div>

          <div className="events-list-container reveal">
            <div className="event-card-v3">
              <div className="event-date-block">
                 <span className="date-main">24</span>
                 <div className="date-details">
                    <span>APR</span>
                    <span>2026</span>
                 </div>
              </div>
              <div className="event-text-block">
                 <h3>Kitty Su</h3>
                 <p>WITH DJ LEMON @ MUMBAI</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOCIAL SECTION V3 */}
      <section className="social-section-v3">
        <a href="#" className="social-box-v3 youtube">
           <div className="social-pattern-overlay"></div>
           <span>YOUTUBE</span>
        </a>
        <a href="#" className="social-box-v3 instagram" style={{ backgroundImage: `url(${socialInsta})` }}>
           <span>INSTAGRAM</span>
        </a>
        <a href="#" className="social-box-v3 booking">
           <div className="social-pattern-overlay"></div>
           <span>BOOKING</span>
        </a>
      </section>

      {/* FOOTER */}
      <footer className="footer-v2">
        <div className="logo-f">A V A T T A R</div>
        <div className="copy">© 2024 SONIC ARCHIVE · All Rights Reserved</div>
      </footer>
    </div>
  );
};

export default App;