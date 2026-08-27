const Occasions = () => {
  const occasions = [
    {
      title: 'Weddings',
      description: 'Elegant looks for unforgettable occasions.',
      image: 'https://i.pinimg.com/736x/02/1e/47/021e47ea7904654f72dfdbe40844e455.jpg'
    },
    {
      title: 'Business',
      description: 'Sharp tailoring with distinctive character.',
      image: 'https://i.pinimg.com/736x/0a/58/01/0a58019e67e66138f2691b52375ab538.jpg'
    },
    {
      title: 'Celebrations',
      description: 'African-inspired pieces for important moments.',
      image: 'https://i.pinimg.com/736x/19/4b/12/194b1254caddc323a5601ca8ff877f11.jpg'
    },
    {
      title: 'Everyday Statement',
      description: 'Modern separates for confident everyday style.',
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
              marginBottom: '0.5rem'
            }}
          >
            Dress for Every Occasion
          </h2>
        </div>
        
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem'
          }}
        >
          {occasions.map((occasion, index) => (
            <div
              key={index}
              style={{
                position: 'relative',
                aspectRatio: '3/4',
                overflow: 'hidden',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.querySelector('img').style.transform = 'scale(1.05)';
                e.currentTarget.querySelector('.occasion-overlay').style.backgroundColor = 'rgba(17, 17, 17, 0.6)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.querySelector('img').style.transform = 'scale(1)';
                e.currentTarget.querySelector('.occasion-overlay').style.backgroundColor = 'rgba(17, 17, 17, 0.4)';
              }}
            >
              <img
                src={occasion.image}
                alt={occasion.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.5s ease'
                }}
              />
              
              <div
                className="occasion-overlay"
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  backgroundColor: 'rgba(17, 17, 17, 0.4)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  padding: '2rem',
                  transition: 'background-color 0.3s ease'
                }}
              >
                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.75rem',
                    fontWeight: 500,
                    color: '#FFFFFF',
                    marginBottom: '0.5rem'
                  }}
                >
                  {occasion.title}
                </h3>
                
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.875rem',
                    color: '#FFFFFF',
                    opacity: 0.9
                  }}
                >
                  {occasion.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Occasions;
