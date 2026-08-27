import { collections } from '../data/collections';

const Collections = () => {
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
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '2rem'
          }}
        >
          {collections.map((collection) => (
            <a
              key={collection.id}
              href={collection.link}
              style={{
                position: 'relative',
                display: 'block',
                aspectRatio: '4/5',
                overflow: 'hidden',
                textDecoration: 'none'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.querySelector('img').style.transform = 'scale(1.1)';
                e.currentTarget.querySelector('.collection-overlay').style.backgroundColor = 'rgba(17, 17, 17, 0.6)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.querySelector('img').style.transform = 'scale(1)';
                e.currentTarget.querySelector('.collection-overlay').style.backgroundColor = 'rgba(17, 17, 17, 0.3)';
              }}
            >
              <img
                src={collection.image}
                alt={collection.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.5s ease'
                }}
              />
              
              <div
                className="collection-overlay"
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  backgroundColor: 'rgba(17, 17, 17, 0.3)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  textAlign: 'center',
                  padding: '2rem',
                  transition: 'background-color 0.3s ease'
                }}
              >
                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '2rem',
                    fontWeight: 500,
                    color: '#FFFFFF',
                    marginBottom: '0.5rem',
                    letterSpacing: '0.05em'
                  }}
                >
                  {collection.title}
                </h3>
                
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '1rem',
                    color: '#FFFFFF',
                    opacity: 0.9
                  }}
                >
                  {collection.subtitle}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Collections;
