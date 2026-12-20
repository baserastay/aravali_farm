'use client'

import { useState, useEffect } from 'react'
import { photo, srcSetOf } from '@/lib/photos'

const Slideshow = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    // Outdoor shots whose subject stays in frame on a tall phone screen; pos = focus point for the crop
    { key: 'gurgaon-01.jpg', alt: 'Private pool at Aravali Farm Gurgaon, lit up at night', pos: '45% 60%' },
    { key: 'gurgaon-14.jpg', alt: 'Swimming pool and lawn at Aravali Farm Gurgaon', pos: '40% 60%' },
    { key: 'noida-01.jpg', alt: 'Private pool at Aravali Farm Noida', pos: '50% 60%' },
    { key: 'gurgaon-15.jpg', alt: 'Farmhouse garden lit up at night', pos: '55% 55%' },
    { key: 'noida-14.jpg', alt: 'Pool and cottage at Aravali Farm Noida', pos: '45% 55%' },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length)
    }, 5000) // every 5 seconds
    return () => clearInterval(timer)
  }, [slides.length])

  return (
    <div className="slideshow-container" style={{ position: 'relative', top: '0', height: '100vh', margin: '0', padding: '0', overflow: 'hidden', borderRadius: '0', width: '100vw', left: '0', right: '0', zIndex: '1' }}>
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`slide ${index === currentSlide ? 'active' : ''}`}
          style={{
            backgroundColor: 'var(--color-sage-dark)',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            opacity: index === currentSlide ? 1 : 0,
            transition: 'opacity 1s ease-in-out'
          }}
        >
          {/* Only the current and next slide load their photo; the browser picks 640/1280/1920 for the screen */}
          {(index === currentSlide || index === (currentSlide + 1) % slides.length) && (
            <>
              {/* Phones: blurred copy of the same photo fills the screen behind the full, uncropped photo */}
              <img
                className="hero-backdrop"
                src={photo(slide.key, 640)}
                alt=""
                aria-hidden="true"
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
              />
              <img
                className="hero-img"
                src={photo(slide.key, 1280)}
                srcSet={srcSetOf(photo(slide.key, 1280))}
                sizes="100vw"
                alt={slide.alt}
                loading={index === 0 ? 'eager' : 'lazy'}
                fetchPriority={index === 0 ? 'high' : 'low'}
                decoding="async"
                style={{ objectPosition: slide.pos }}
              />
            </>
          )}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.2)'
          }}></div>
        </div>
      ))}

      {/* Overlay content */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>

<div style={{
  textAlign: 'center',
  color: 'white',
  padding: '0 1rem'
}}>
  <div style={{ marginBottom: '1rem' }}>
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }}>
      <h1 style={{
        // The font size remains large and responsive
        fontSize: 'clamp(4rem, 7.5vw, 10rem)',
        
        // This is where the unique font is applied
        // fontFamily: 'var(--font-heading)', // important 
        
        // Reducing letter-spacing to make the unique curves of the font stand out more
        letterSpacing: '0.05em', 
        
        // A bold weight for impact
        fontWeight: '700', 
        
        // Optional: Can use a variable font property for even more unique contrast
        fontVariationSettings: "'opsz' 144, 'wght' 700" 
      }}>
        ARAVALI FARM
      </h1>




    </div>

  </div>

<button
  style={{
    background: 'transparent',
    color: 'white',
    marginTop: '3rem',
    padding: '0.75rem 2.3rem',
    fontSize: '1.125rem',
    fontWeight: '500',
    letterSpacing: '0.1em',
    fontFamily: 'var(--font-body)',
    border: '2px solid rgba(255, 255, 255, 0.95)',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    borderRadius: '10px',
    position: 'relative',
    overflow: 'hidden',
  }}
  onMouseOver={(e) => {
    const target = e.target as HTMLButtonElement
    target.style.background = 'var(--color-cream)'
    target.style.color = 'var(--color-sage-dark)'
    target.style.borderColor = 'var(--color-cream)'
    target.style.transform = 'translateY(-4px) scale(1.05)'
    target.style.boxShadow = '0 8px 24px rgba(45, 42, 38, 0.2)'
  }}
  onMouseOut={(e) => {
    const target = e.target as HTMLButtonElement
    target.style.background = 'transparent'
    target.style.color = 'white'
    target.style.borderColor = 'rgba(255, 255, 255, 0.95)'
    target.style.transform = 'translateY(0) scale(1)'
    target.style.boxShadow = 'none'
  }}

  onClick={() => {
    window.location.href = '/contact'
  }}
>
  Book Now
</button>



        </div>

      </div>

      {/* Scroll Indicator */}
      <div style={{
        position: 'absolute',
        bottom: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        color: 'white',
        textShadow: '1px 1px 2px rgba(0,0,0,0.7)',
        animation: 'bounce 2s infinite'
      }}>
        <div style={{
          fontSize: '0.9rem',
          marginBottom: '0.5rem',
          textAlign: 'center',
          letterSpacing: '0.8px',
          fontFamily: 'var(--font-body)',
          fontWeight: '200',
    //   fontFamily: 'var(--font-body)',
    // fontWeight: '10',
        }}>
          Scroll Down to explore
        </div>
        <div style={{
          width: '1.4px',
          height: '30px',
          background: 'rgba(255, 255, 255, 0.8)',
          borderRadius: '1px',
          position: 'relative',
          overflow: 'hidden'
        }}>
          
          <div style={{
            position: 'absolute',
            top: '0',
            left: '0',
            width: '100%',
            height: '10px',
            background: 'white',
            borderRadius: '1px',
            animation: 'scrollIndicator 2s infinite'
          }}></div>
        </div>
      </div>
      
      {/* Responsive Design */}
      <style jsx>{`
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {
            transform: translateX(-50%) translateY(0);
          }
          40% {
            transform: translateX(-50%) translateY(-10px);
          }
          60% {
            transform: translateX(-50%) translateY(-5px);
          }
        }
        
        @keyframes scrollIndicator {
          0% {
            transform: translateY(-10px);
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translateY(30px);
            opacity: 0;
          }
        }
        
        /* Slideshow responsive styles */
        @media (max-width: 1024px) {
          div[style*="height: 100vh"] {
            height: 100vh !important;
          }
          
          div[style*="marginTop: 0"] {
            margin-top: 0 !important;
          }
        }
        
        @media (max-width: 768px) {
          .slideshow-container { height: 100svh !important; }
          div[style*="height: 100vh"] {
            height: 100svh !important;
          }
          
          div[style*="marginTop: 0"] {
            margin-top: 0 !important;
          }
          
          div[style*="marginLeft: 0"] {
            margin-left: 0 !important;
          }
          
          div[style*="marginRight: 0"] {
            margin-right: 0 !important;
          }
          
          h1[style*="fontSize: clamp(3rem, 8vw, 6rem)"] {
            font-size: clamp(2rem, 6vw, 4rem) !important;
          }
          
          p[style*="fontSize: clamp(1.2rem, 3vw, 1.8rem)"] {
            font-size: clamp(1rem, 2.5vw, 1.4rem) !important;
          }
          
          button[style*="fontSize: clamp(1rem, 2.5vw, 1.3rem)"] {
            font-size: clamp(0.9rem, 2vw, 1.1rem) !important;
          }
        }
        
        @media (max-width: 480px) {
          div[style*="height: 100vh"] {
            height: 100svh !important;
          }
          
          div[style*="marginTop: 0"] {
            margin-top: 0 !important;
          }
          
          div[style*="marginLeft: 0"] {
            margin-left: 0 !important;
          }
          
          div[style*="marginRight: 0"] {
            margin-right: 0 !important;
          }
          
          h1[style*="fontSize: clamp(3rem, 8vw, 6rem)"] {
            font-size: clamp(1.5rem, 5vw, 3rem) !important;
          }
          
          p[style*="fontSize: clamp(1.2rem, 3vw, 1.8rem)"] {
            font-size: clamp(0.9rem, 2vw, 1.2rem) !important;
          }
          
          button[style*="fontSize: clamp(1rem, 2.5vw, 1.3rem)"] {
            font-size: clamp(0.8rem, 1.8vw, 1rem) !important;
            padding: 0.8rem 1.5rem !important;
          }
        }
      `}</style>
    </div>
  )
}

export default Slideshow
