const Footer = () => {
  return (
    <footer
      style={{
        backgroundColor: 'var(--color-primary)',
        color: '#FFFFFF',
        padding: 'var(--spacing-xl) 0 2rem'
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '3rem',
            marginBottom: '3rem'
          }}
        >
          {/* Brand */}
          <div>
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.5rem',
                fontWeight: 500,
                color: '#FFFFFF',
                marginBottom: '0.5rem'
              }}
            >
              ELIKEM THE TAILOR
            </h3>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.875rem',
                color: '#FFFFFF',
                opacity: 0.7,
                marginBottom: '1.5rem'
              }}
            >
              Crafted to Fit. Designed to Stand Out.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h4
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.75rem',
                fontWeight: 500,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: 'var(--color-accent)',
                marginBottom: '1rem'
              }}
            >
              Explore
            </h4>
            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                margin: 0
              }}
            >
              {['Home', 'About', 'Collections', 'Lookbook', 'Bespoke', 'Contact'].map((item) => (
                <li key={item} style={{ marginBottom: '0.5rem' }}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.875rem',
                      color: '#FFFFFF',
                      opacity: 0.7,
                      textDecoration: 'none',
                      transition: 'opacity 0.2s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.opacity = '1'}
                    onMouseLeave={(e) => e.target.style.opacity = '0.7'}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections */}
          <div>
            <h4
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.75rem',
                fontWeight: 500,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: 'var(--color-accent)',
                marginBottom: '1rem'
              }}
            >
              Collections
            </h4>
            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                margin: 0
              }}
            >
              {['African Print Suits', 'Suit Separates', 'African Wear', 'Bespoke'].map((item) => (
                <li key={item} style={{ marginBottom: '0.5rem' }}>
                  <a
                    href="#collections"
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.875rem',
                      color: '#FFFFFF',
                      opacity: 0.7,
                      textDecoration: 'none',
                      transition: 'opacity 0.2s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.opacity = '1'}
                    onMouseLeave={(e) => e.target.style.opacity = '0.7'}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.75rem',
                fontWeight: 500,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: 'var(--color-accent)',
                marginBottom: '1rem'
              }}
            >
              Connect
            </h4>
            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                margin: 0
              }}
            >
              {['Instagram', 'Facebook', 'WhatsApp', 'Email'].map((item) => (
                <li key={item} style={{ marginBottom: '0.5rem' }}>
                  <a
                    href="#"
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.875rem',
                      color: '#FFFFFF',
                      opacity: 0.7,
                      textDecoration: 'none',
                      transition: 'opacity 0.2s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.opacity = '1'}
                    onMouseLeave={(e) => e.target.style.opacity = '0.7'}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.75rem',
                fontWeight: 500,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: 'var(--color-accent)',
                marginBottom: '1rem'
              }}
            >
              Newsletter
            </h4>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.875rem',
                color: '#FFFFFF',
                opacity: 0.7,
                marginBottom: '1rem'
              }}
            >
              Join our list for collection updates and news.
            </p>
            <div
              style={{
                display: 'flex',
                gap: '0.5rem'
              }}
            >
              <input
                type="email"
                placeholder="Your email address"
                style={{
                  flex: 1,
                  padding: '0.75rem',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.875rem',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '4px',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  color: '#FFFFFF'
                }}
              />
              <button
                className="btn"
                style={{
                  padding: '0.75rem 1rem',
                  backgroundColor: 'var(--color-accent)',
                  color: 'var(--color-primary)',
                  fontSize: '0.75rem'
                }}
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div
          style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            paddingTop: '2rem',
            textAlign: 'center'
          }}
        >
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.75rem',
              color: '#FFFFFF',
              opacity: 0.5
            }}
          >
            © 2026 ELIKEM THE TAILOR — DEMO WEBSITE CONCEPT BY DRAVOX TECHNOLOGIES
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
