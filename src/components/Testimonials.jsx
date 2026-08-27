import { useState } from 'react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      text: "Exceptional attention to detail and a beautiful fit. The craftsmanship is truly remarkable.",
      author: "DEMO CLIENT"
    },
    {
      text: "A perfect blend of traditional African aesthetics with modern tailoring. Absolutely stunning work.",
      author: "DEMO CLIENT"
    },
    {
      text: "The bespoke experience exceeded all expectations. A truly personalized service.",
      author: "DEMO CLIENT"
    }
  ];

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section
      style={{
        padding: 'var(--spacing-xxl) 0',
        backgroundColor: 'var(--color-secondary)'
      }}
    >
      <div className="container">
        <div
          style={{
            maxWidth: '800px',
            margin: '0 auto',
            textAlign: 'center'
          }}
        >
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 500,
              color: 'var(--color-primary)',
              marginBottom: '3rem'
            }}
          >
            What Our Clients Say
          </h2>
          
          <div
            style={{
              position: 'relative',
              padding: '3rem'
            }}
          >
            <p
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                fontWeight: 400,
                fontStyle: 'italic',
                color: 'var(--color-primary)',
                lineHeight: 1.5,
                marginBottom: '2rem',
                opacity: 0.9
              }}
            >
              "{testimonials[currentIndex].text}"
            </p>
            
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.875rem',
                fontWeight: 500,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: 'var(--color-accent)'
              }}
            >
              — {testimonials[currentIndex].author}
            </p>
          </div>
          
          {/* Navigation */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '1rem',
              marginTop: '2rem'
            }}
          >
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  backgroundColor: index === currentIndex 
                    ? 'var(--color-accent)' 
                    : 'var(--color-primary)',
                  opacity: index === currentIndex ? 1 : 0.3,
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'opacity 0.2s ease'
                }}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
