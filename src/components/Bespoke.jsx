const Bespoke = () => {
  const steps = [
    {
      number: '01',
      title: 'Consultation',
      description: 'Discuss your style, occasion and vision.'
    },
    {
      number: '02',
      title: 'Fabric',
      description: 'Select your preferred African print, texture and color.'
    },
    {
      number: '03',
      title: 'Measurements',
      description: 'Precise measurements create the foundation for your fit.'
    },
    {
      number: '04',
      title: 'Fitting',
      description: 'Fine adjustments ensure the garment sits exactly as intended.'
    },
    {
      number: '05',
      title: 'Final Piece',
      description: 'Your finished garment is prepared with attention to every detail.'
    }
  ];

  return (
    <section
      id="bespoke"
      style={{
        padding: 'var(--spacing-xxl) 0',
        backgroundColor: 'var(--color-primary)',
        color: '#FFFFFF'
      }}
    >
      <div className="container">
        {/* Section Header */}
        <div
          style={{
            textAlign: 'center',
            marginBottom: '4rem'
          }}
        >
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              fontWeight: 500,
              color: '#FFFFFF',
              marginBottom: '1rem'
            }}
          >
            Made For You
          </h2>
          
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1.125rem',
              color: '#FFFFFF',
              opacity: 0.8,
              letterSpacing: '0.1em',
              textTransform: 'uppercase'
            }}
          >
            Your Measurements. Your Vision. Your Garment.
          </p>
        </div>
        
        {/* Steps */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '3rem',
            marginBottom: '4rem'
          }}
        >
          {steps.map((step, index) => (
            <div
              key={index}
              style={{
                textAlign: 'center'
              }}
            >
              <p
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '3rem',
                  fontWeight: 300,
                  color: 'var(--color-accent)',
                  marginBottom: '1rem'
                }}
              >
                {step.number}
              </p>
              
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.5rem',
                  fontWeight: 500,
                  color: '#FFFFFF',
                  marginBottom: '0.75rem'
                }}
              >
                {step.title}
              </h3>
              
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.875rem',
                  color: '#FFFFFF',
                  opacity: 0.7,
                  lineHeight: 1.6
                }}
              >
                {step.description}
              </p>
            </div>
          ))}
        </div>
        
        {/* CTA */}
        <div
          style={{
            textAlign: 'center'
          }}
        >
          <button className="btn btn-primary" style={{ backgroundColor: 'var(--color-accent)', color: 'var(--color-primary)' }}>
            Start Your Bespoke Journey
          </button>
        </div>
      </div>
    </section>
  );
};

export default Bespoke;
