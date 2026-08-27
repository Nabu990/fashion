import { contactInfo } from '../data/services';

const Contact = () => {
  return (
    <section
      id="contact"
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
            Let's Create Something Distinctive.
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '3rem'
          }}
        >
          {/* Contact Information */}
          <div>
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.5rem',
                fontWeight: 500,
                color: 'var(--color-primary)',
                marginBottom: '2rem'
              }}
            >
              Get In Touch
            </h3>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1.5rem'
              }}
            >
              <div>
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.75rem',
                    fontWeight: 500,
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: 'var(--color-accent)',
                    marginBottom: '0.25rem'
                  }}
                >
                  Phone
                </p>
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '1rem',
                    color: 'var(--color-primary)'
                  }}
                >
                  {contactInfo.phone}
                </p>
              </div>

              <div>
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.75rem',
                    fontWeight: 500,
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: 'var(--color-accent)',
                    marginBottom: '0.25rem'
                  }}
                >
                  WhatsApp
                </p>
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '1rem',
                    color: 'var(--color-primary)'
                  }}
                >
                  {contactInfo.whatsapp}
                </p>
              </div>

              <div>
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.75rem',
                    fontWeight: 500,
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: 'var(--color-accent)',
                    marginBottom: '0.25rem'
                  }}
                >
                  Email
                </p>
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '1rem',
                    color: 'var(--color-primary)'
                  }}
                >
                  {contactInfo.email}
                </p>
              </div>

              <div>
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.75rem',
                    fontWeight: 500,
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: 'var(--color-accent)',
                    marginBottom: '0.25rem'
                  }}
                >
                  Location
                </p>
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '1rem',
                    color: 'var(--color-primary)'
                  }}
                >
                  {contactInfo.location}
                </p>
              </div>

              <div>
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.75rem',
                    fontWeight: 500,
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: 'var(--color-accent)',
                    marginBottom: '0.25rem'
                  }}
                >
                  Opening Hours
                </p>
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '1rem',
                    color: 'var(--color-primary)'
                  }}
                >
                  {contactInfo.hours}
                </p>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.5rem',
                fontWeight: 500,
                color: 'var(--color-primary)',
                marginBottom: '2rem'
              }}
            >
              Connect With Us
            </h3>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem'
              }}
            >
              <a
                href="#"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '1rem',
                  color: 'var(--color-primary)',
                  textDecoration: 'none',
                  transition: 'color 0.2s ease'
                }}
                onMouseEnter={(e) => e.target.style.color = 'var(--color-accent)'}
                onMouseLeave={(e) => e.target.style.color = 'var(--color-primary)'}
              >
                Instagram: {contactInfo.instagram}
              </a>
              <a
                href="#"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '1rem',
                  color: 'var(--color-primary)',
                  textDecoration: 'none',
                  transition: 'color 0.2s ease'
                }}
                onMouseEnter={(e) => e.target.style.color = 'var(--color-accent)'}
                onMouseLeave={(e) => e.target.style.color = 'var(--color-primary)'}
              >
                Facebook: {contactInfo.facebook}
              </a>
            </div>
          </div>

          {/* Map */}
          <div>
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.5rem',
                fontWeight: 500,
                color: 'var(--color-primary)',
                marginBottom: '2rem'
              }}
            >
              Find Us
            </h3>

            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31771.123456789!2d-0.123456789!3d5.123456789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNcKwMDcnMjQuNCJOIDDCsDA3JzI0LjAiVw!5e0!3m2!1sen!2sgh!4v1234567890"
              width="100%"
              height="250"
              style={{
                border: '1px solid #E5E5E5',
                borderRadius: '4px'
              }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Elikem Kumordzie THE TAILOR Location"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
