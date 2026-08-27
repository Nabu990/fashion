const FabricSection = () => {
  const fabrics = [
    {
      label: 'Heritage',
      image: 'https://i.pinimg.com/736x/02/1e/47/021e47ea7904654f72dfdbe40844e455.jpg'
    },
    {
      label: 'Contemporary',
      image: 'https://i.pinimg.com/736x/0a/58/01/0a58019e67e66138f2691b52375ab538.jpg'
    },
    {
      label: 'Bold',
      image: 'https://i.pinimg.com/736x/19/4b/12/194b1254caddc323a5601ca8ff877f11.jpg'
    },
    {
      label: 'Refined',
      image: 'https://i.pinimg.com/736x/ef/55/3b/ef553bd290d98713bc6fed148838ba5e.jpg'
    }
  ];

  return (
    <section
      style={{
        padding: 'var(--spacing-xxl) 0',
        backgroundColor: '#FFFFFF'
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
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 500,
              color: 'var(--color-primary)',
              marginBottom: '1rem'
            }}
          >
            The Power of Print
          </h2>
          
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1.125rem',
              color: 'var(--color-primary)',
              opacity: 0.7,
              maxWidth: '600px',
              margin: '0 auto'
            }}
          >
            Pattern is more than decoration. It is character, heritage and expression.
          </p>
        </div>
        
        {/* Fabric Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1.5rem'
          }}
        >
          {fabrics.map((fabric, index) => (
            <div
              key={index}
              style={{
                position: 'relative',
                aspectRatio: '1',
                overflow: 'hidden'
              }}
            >
              <img
                src={fabric.image}
                alt={fabric.label}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />
              
              <div
                style={{
                  position: 'absolute',
                  bottom: '1rem',
                  left: '1rem',
                  backgroundColor: 'rgba(17, 17, 17, 0.8)',
                  color: '#FFFFFF',
                  padding: '0.5rem 1rem',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.75rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase'
                }}
              >
                {fabric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FabricSection;
