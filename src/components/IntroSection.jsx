const IntroSection = () => {
  return (
    <section
      style={{
        backgroundColor: 'var(--color-secondary)',
        padding: 'var(--spacing-xxl) 0'
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '4rem',
            alignItems: 'center'
          }}
        >
          {/* Text Content */}
          <div>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.75rem',
                fontWeight: 500,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--color-accent)',
                marginBottom: '1rem'
              }}
            >
              The Art of African Tailoring
            </p>
            
            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                fontWeight: 500,
                lineHeight: 1.2,
                marginBottom: '1.5rem',
                color: 'var(--color-primary)'
              }}
            >
              Tradition, Reimagined for the Modern Wardrobe.
            </h2>
            
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '1.125rem',
                lineHeight: 1.7,
                color: 'var(--color-primary)',
                marginBottom: '2rem',
                opacity: 0.85
              }}
            >
              Every garment is created with an appreciation for African expression and a commitment to contemporary craftsmanship. From bold printed suits to refined separates, every piece is designed to make an impression.
            </p>
            
            {/* Decorative Line */}
            <div
              style={{
                width: '60px',
                height: '2px',
                backgroundColor: 'var(--color-accent)',
                marginBottom: '2rem'
              }}
            />
            
            <button className="btn btn-outline">
              Discover The Brand →
            </button>
          </div>
          
          {/* Image */}
          <div
            style={{
              position: 'relative'
            }}
          >
            <img
              src="https://i.pinimg.com/736x/b7/b0/05/b7b0057d0799618157904172e168beca.jpg"
              alt="African tailoring craftsmanship"
              style={{
                width: '100%',
                height: 'auto',
                borderRadius: '4px'
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntroSection;
