const About = () => {
  return (
    <section
      id="about"
      style={{
        padding: 'var(--spacing-xxl) 0',
        backgroundColor: '#FFFFFF'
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
              src="https://i.pinimg.com/736x/ae/f1/68/aef16895ecb0bdc3cb712f9a91659987.jpg"
              alt="Tailoring workshop"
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
              The Craft Behind the Garment
            </h2>
            
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '1.125rem',
                lineHeight: 1.7,
                color: 'var(--color-primary)',
                marginBottom: '1.5rem',
                opacity: 0.85
              }}
            >
              Elikem The Tailor represents a modern approach to African tailoring, bringing together craftsmanship, individuality and contemporary design.
            </p>
            
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '1rem',
                lineHeight: 1.6,
                color: 'var(--color-primary)',
                marginBottom: '2rem',
                opacity: 0.7
              }}
            >
              Each piece is thoughtfully created with attention to every detail, from the selection of premium African fabrics to the final stitch. Our commitment to quality ensures that every garment not only looks exceptional but feels extraordinary.
            </p>
            
            <button className="btn btn-outline">
              Our Story →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
