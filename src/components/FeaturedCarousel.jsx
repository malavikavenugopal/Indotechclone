import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Navigation, Autoplay } from 'swiper/modules';

// Swiper styles
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/navigation';

// Import Assets
import album1 from '../assets/album1.png';
import album2 from '../assets/album2.png';
import album3 from '../assets/album3.png';
import album4 from '../assets/album4.png';
import album5 from '../assets/album5.png';

const baseData = [
  { id: 1, title: "BREAKUP PARTY X DRUMS", img: album1 },
  { id: 2, title: "KARVAAN X SIMULATION", img: album2 },
  { id: 3, title: "KOI YAHAN X BAM BAM", img: album3 },
  { id: 4, title: "GHAFOOR", img: album4 },
  { id: 5, title: "ZOHRA", img: album5 },
];

const carouselData = [...baseData, ...baseData];

export default function FeaturedCarousel() {
  return (
    <section className="featured-carousel-section" style={{ background: '#000', padding: '100px 0', overflow: 'hidden', minHeight: '90vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Swiper
        effect={'coverflow'}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={1}
        breakpoints={{
          768: { slidesPerView: 3 },
          1100: { slidesPerView: 5 }
        }}
        loop={true}
        watchSlidesProgress={true}
        coverflowEffect={{
          rotate: 0,
          stretch: -60, /* Balanced stretch */
          depth: 180,
          modifier: 1,
          slideShadows: false,
        }}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        navigation={true}
        modules={[EffectCoverflow, Navigation, Autoplay]}
        className="mySwiper"
        style={{ width: '100%', padding: '80px 0' }}
      >
        {carouselData.map((item, index) => (
          <SwiperSlide key={`${item.id}-${index}`}>
            <div className="carousel-card-inner">
              <img src={item.img} alt={item.title} />
              
              {/* Play Button Overlay */}
              <div className="play-btn-wrapper">
                <div className="play-btn-circle">
                  <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1" width="28" height="28">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>

              {/* Gradient & Text Overlay */}
              <div className="card-overlay">
                <div className="card-text">
                  <div className="artist-tag">AVATTAR</div>
                  <h4>{item.title}</h4>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      
      <style dangerouslySetInnerHTML={{ __html: `
        .mySwiper {
          overflow: visible !important;
          max-width: 1600px;
          margin: 0 auto;
        }
        
        .swiper-slide {
          transition: all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) !important;
          opacity: 0.4 !important;
          transform: scale(0.75) !important;
          filter: blur(1px);
          aspect-ratio: 4 / 5.5;
        }

        .carousel-card-inner {
          position: relative;
          width: 100%;
          height: 100%;
          overflow: hidden;
          background: #111;
          box-shadow: 0 40px 80px rgba(0,0,0,0.9);
          border-radius: 4px;
        }
        
        .carousel-card-inner img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 1.2s cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        .swiper-slide-active {
          opacity: 1 !important;
          transform: scale(1.18) !important; 
          z-index: 100 !important;
          filter: blur(0);
        }

        .swiper-slide-active img {
          transform: scale(1.05);
        }

        .swiper-slide-prev,
        .swiper-slide-next {
          opacity: 0.75 !important;
          transform: scale(0.9) !important;
          z-index: 50 !important;
          filter: blur(0px);
        }

        /* Entrance Animations for active slide content */
        .play-btn-wrapper {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%) scale(0.8);
          z-index: 10;
          opacity: 0;
          transition: all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);
          pointer-events: none;
        }

        .swiper-slide-active .play-btn-wrapper {
          opacity: 1;
          transform: translate(-50%, -50%) scale(1);
        }

        .play-btn-circle {
          width: 54px;
          height: 54px;
          background: rgba(255, 255, 255, 0.02);
          backdrop-filter: blur(4px);
          border: 1px solid rgba(255,255,255,0.3);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        /* Pulsing Ring Animation */
        .play-btn-circle::after {
          content: '';
          position: absolute;
          inset: -10px;
          border: 1px solid rgba(255,255,255,0.15);
          border-radius: 50%;
          animation: pulseRing 3s infinite;
        }

        @keyframes pulseRing {
          0% { transform: scale(0.8); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: scale(1.3); opacity: 0; }
        }

        .card-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.95) 0%, transparent 40%);
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 30px;
          opacity: 0;
          transform: translateY(20px);
          transition: all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) 0.2s;
        }

        .swiper-slide-active .card-overlay {
          opacity: 1;
          transform: translateY(0);
        }

        .card-text {
          text-align: center;
          color: white;
        }
        
        .artist-tag {
          font-size: 10px;
          letter-spacing: 5px;
          margin-bottom: 8px;
          opacity: 0.6;
          text-transform: uppercase;
        }

        .card-text h4 { 
          font-size: 20px; 
          letter-spacing: 1px; 
          text-transform: uppercase; 
          margin: 0; 
          font-weight: 700;
          line-height: 1.2;
        }

        /* Navigation Arrows */
        .swiper-button-next, .swiper-button-prev { 
           color: white !important; 
           background: transparent !important;
           border: none !important;
           width: 30px;
           height: 30px;
           transition: all 0.3s ease;
           opacity: 0.5;
        }
        
        .swiper-button-next:hover, .swiper-button-prev:hover {
          opacity: 1;
          scale: 1.2;
        }

        .swiper-button-next::after, .swiper-button-prev::after {
          font-size: 14px; /* Reduced purely as an arrow icon */
          font-weight: 700;
        }
        
        @media (max-width: 1024px) {
           .mySwiper { max-width: 95%; }
           .swiper-slide { aspect-ratio: 4/5; }
        }
        
        @media (max-width: 768px) {
          .mySwiper { max-width: 100%; }
          .swiper-slide { aspect-ratio: 4/5.5; }
          .swiper-slide-active { transform: scale(1.05) !important; }
          .swiper-button-next, .swiper-button-prev { 
            display: flex !important; 
            top: 50% !important;
            scale: 0.8;
            opacity: 1;
          }
          .card-text h4 { font-size: 16px; }
        }
      `}} />
    </section>
  );
}
