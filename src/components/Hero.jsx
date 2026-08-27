import { useState, useEffect } from 'react';
import { FiArrowDown } from 'react-icons/fi';

const Hero = () => {
  const [loaded, setLoaded] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    'https://i.pinimg.com/1200x/e7/d8/92/e7d8928f28f11401f92da7d79d2b258f.jpg',
    'https://i.pinimg.com/736x/b7/b0/05/b7b0057d0799618157904172e168beca.jpg',
    'https://i.pinimg.com/736x/e4/24/b6/e424b6b34a9212b7d2201abe5c75c51b.jpg',
    'https://i.pinimg.com/736x/9a/19/5d/9a195d4d7f5735495a1ec2abd15fa8ed.jpg'
  ];

  useEffect(() => {
    setLoaded(true);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <section
      id="home"
      style={{
        position: 'relative',
        height: '100vh',
        minHeight: '600px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden'
      }}
    >
      {/* Slideshow Background */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0
        }}
      >
        {slides.map((slide, index) => (
          <div
            key={index}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundImage: `url(${slide})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: index === currentSlide ? 1 : 0,
              transition: 'opacity 1s ease-in-out',
              animation: index === currentSlide && loaded ? 'zoom 20s ease-in-out infinite alternate' : 'none'
            }}
          />
        ))}
      </div>
      
      {/* Dark Overlay */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          zIndex: 1
        }}
      />
      
      {/* Navigation Arrows */}
      <button
        onClick={goToPrevious}
        style={{
          position: 'absolute',
          left: '2rem',
          top: '50%',
          transform: 'translateY(-50%)',
          background: 'none',
          border: 'none',
          color: '#FFFFFF',
          cursor: 'pointer',
          fontSize: '2rem',
          zIndex: 10,
          opacity: 0.7,
          transition: 'opacity 0.3s ease'
        }}
        onMouseEnter={(e) => e.target.style.opacity = '1'}
        onMouseLeave={(e) => e.target.style.opacity = '0.7'}
        aria-label="Previous slide"
      >
        ‹
      </button>

      <button
        onClick={goToNext}
        style={{
          position: 'absolute',
          right: '2rem',
          top: '50%',
          transform: 'translateY(-50%)',
          background: 'none',
          border: 'none',
          color: '#FFFFFF',
          cursor: 'pointer',
          fontSize: '2rem',
          zIndex: 10,
          opacity: 0.7,
          transition: 'opacity 0.3s ease'
        }}
        onMouseEnter={(e) => e.target.style.opacity = '1'}
        onMouseLeave={(e) => e.target.style.opacity = '0.7'}
        aria-label="Next slide"
      >
        ›
      </button>
      
      {/* Slide Indicators */}
      <div
        style={{
          position: 'absolute',
          bottom: '4rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: '0.75rem',
          zIndex: 10
        }}
      >
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            style={{
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              backgroundColor: index === currentSlide 
                ? 'var(--color-accent)' 
                : '#FFFFFF',
              opacity: index === currentSlide ? 1 : 0.5,
              border: 'none',
              cursor: 'pointer',
              transition: 'opacity 0.3s ease'
            }}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
      
      {/* Content */}
      <div
        className="container"
        style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          color: '#FFFFFF',
          opacity: loaded ? 1 : 0,
          transition: 'opacity 1s ease 0.5s'
        }}
      >
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.75rem',
            fontWeight: 500,
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            marginBottom: '1rem',
            opacity: 0.9
          }}
        >
          Ghanaian Craftsmanship
        </p>
        
        <h1
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2.5rem, 6vw, 5rem)',
            fontWeight: 500,
            lineHeight: 1.1,
            marginBottom: '1.5rem',
            opacity: 0
          }}
        >
          Elikem The Tailor
        </h1>
        
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(1rem, 2vw, 1.25rem)',
            maxWidth: '600px',
            margin: '0 auto 2.5rem',
            opacity: 0.9,
            lineHeight: 1.6
          }}
        >
          Premium African print suits and bespoke tailoring. Crafted for the modern gentleman who values heritage and distinction.
        </p>
        
        <div
          style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap',
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 0.8s ease 0.9s, transform 0.8s ease 0.9s'
          }}
        >
          <button className="btn btn-primary">
            Explore The Collection
          </button>
          <button className="btn btn-secondary">
            Book A Consultation
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
          color: '#FFFFFF',
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.8s ease 1.2s'
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.75rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase'
          }}
        >
          Scroll to Discover
        </span>
        <FiArrowDown
          style={{
            fontSize: '1.5rem',
            animation: 'bounce 2s ease-in-out infinite'
          }}
        />
      </div>

      <style>{`
        @keyframes zoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.1); }
        }
        
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(10px); }
          60% { transform: translateY(5px); }
        }
      `}</style>
    </section>
  );
};

export default Hero;
