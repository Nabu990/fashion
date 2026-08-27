const SuitSeparates = () => {
  return (
    <section
      id="separates"
      style={{
        padding: 'var(--spacing-xxl) 0',
        backgroundColor: 'var(--color-secondary)'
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
          {/* Image */}
          <div>
            <img
              src="https://i.pinimg.com/736x/e4/24/b6/e424b6b34a9212b7d2201abe5c75c51b.jpg"
              alt="Suit separates styling"
              style={{
                width: '100%',
                height: 'auto',
                borderRadius: '4px'
              }}
            />
          </div>
          
          {/* Text Content */}
          <div>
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
              Build Your Own Signature Look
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
              Pair bold African-print jackets with refined trousers, or create contrast with complementary textures and colors. Our suit separates give you the freedom to express your individual style.
            </p>
            
            <div
              style={{
                marginBottom: '2rem'
              }}
            >
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '1rem',
                  color: 'var(--color-primary)',
                  marginBottom: '0.75rem',
                  opacity: 0.8
                }}
              >
                • African-print blazer + neutral trousers
              </p>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '1rem',
                  color: 'var(--color-primary)',
                  marginBottom: '0.75rem',
                  opacity: 0.8
                }}
              >
                • African-print trousers + solid blazer
              </p>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '1rem',
                  color: 'var(--color-primary)',
                  opacity: 0.8
                }}
              >
                • Patterned jacket + matching shirt
              </p>
            </div>
            
            <button className="btn btn-outline">
              Explore Suit Separates
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SuitSeparates;
