import { useState } from 'react';
import { services } from '../data/services';

const ConsultationForm = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    service: '',
    preferredDate: '',
    outfitType: '',
    fabricPreference: '',
    budgetRange: '',
    additionalDetails: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In production, this would send data to a backend API
    console.log('Form submitted:', formData);
    setSubmitted(true);
  };

  if (submitted) {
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
              maxWidth: '600px',
              margin: '0 auto',
              textAlign: 'center',
              padding: '3rem',
              backgroundColor: '#FFFFFF',
              borderRadius: '4px'
            }}
          >
            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '2rem',
                fontWeight: 500,
                color: 'var(--color-primary)',
                marginBottom: '1rem'
              }}
            >
              Thank You
            </h2>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '1.125rem',
                color: 'var(--color-primary)',
                opacity: 0.8
              }}
            >
              Your consultation request has been received. We will be in touch shortly.
            </p>
          </div>
        </div>
      </section>
    );
  }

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
            margin: '0 auto'
          }}
        >
          <div
            style={{
              textAlign: 'center',
              marginBottom: '3rem'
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
              Request a Consultation
            </h2>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '1rem',
                color: 'var(--color-primary)',
                opacity: 0.7
              }}
            >
              Let's discuss your vision for the perfect garment.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            style={{
              backgroundColor: '#FFFFFF',
              padding: '3rem',
              borderRadius: '4px'
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1.5rem',
                marginBottom: '1.5rem'
              }}
            >
              <div>
                <label
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.875rem',
                    fontWeight: 500,
                    marginBottom: '0.5rem',
                    color: 'var(--color-primary)'
                  }}
                >
                  Full Name *
                </label>
                <input
                  type="text"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    fontFamily: 'var(--font-body)',
                    fontSize: '1rem',
                    border: '1px solid #E5E5E5',
                    borderRadius: '4px',
                    backgroundColor: '#FFFFFF'
                  }}
                />
              </div>

              <div>
                <label
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.875rem',
                    fontWeight: 500,
                    marginBottom: '0.5rem',
                    color: 'var(--color-primary)'
                  }}
                >
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    fontFamily: 'var(--font-body)',
                    fontSize: '1rem',
                    border: '1px solid #E5E5E5',
                    borderRadius: '4px',
                    backgroundColor: '#FFFFFF'
                  }}
                />
              </div>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label
                style={{
                  display: 'block',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  marginBottom: '0.5rem',
                  color: 'var(--color-primary)'
                }}
              >
                Email *
              </label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  fontFamily: 'var(--font-body)',
                  fontSize: '1rem',
                  border: '1px solid #E5E5E5',
                  borderRadius: '4px',
                  backgroundColor: '#FFFFFF'
                }}
              />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label
                style={{
                  display: 'block',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  marginBottom: '0.5rem',
                  color: 'var(--color-primary)'
                }}
              >
                Service *
              </label>
              <select
                name="service"
                required
                value={formData.service}
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  fontFamily: 'var(--font-body)',
                  fontSize: '1rem',
                  border: '1px solid #E5E5E5',
                  borderRadius: '4px',
                  backgroundColor: '#FFFFFF'
                }}
              >
                <option value="">Select a service</option>
                {services.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1.5rem',
                marginBottom: '1.5rem'
              }}
            >
              <div>
                <label
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.875rem',
                    fontWeight: 500,
                    marginBottom: '0.5rem',
                    color: 'var(--color-primary)'
                  }}
                >
                  Preferred Date
                </label>
                <input
                  type="date"
                  name="preferredDate"
                  value={formData.preferredDate}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    fontFamily: 'var(--font-body)',
                    fontSize: '1rem',
                    border: '1px solid #E5E5E5',
                    borderRadius: '4px',
                    backgroundColor: '#FFFFFF'
                  }}
                />
              </div>

              <div>
                <label
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.875rem',
                    fontWeight: 500,
                    marginBottom: '0.5rem',
                    color: 'var(--color-primary)'
                  }}
                >
                  Budget Range
                </label>
                <select
                  name="budgetRange"
                  value={formData.budgetRange}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    fontFamily: 'var(--font-body)',
                    fontSize: '1rem',
                    border: '1px solid #E5E5E5',
                    borderRadius: '4px',
                    backgroundColor: '#FFFFFF'
                  }}
                >
                  <option value="">Select budget range</option>
                  <option value="100-300">$100 - $300</option>
                  <option value="300-500">$300 - $500</option>
                  <option value="500-1000">$500 - $1,000</option>
                  <option value="1000+">$1,000+</option>
                </select>
              </div>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label
                style={{
                  display: 'block',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  marginBottom: '0.5rem',
                  color: 'var(--color-primary)'
                }}
              >
                Outfit Type
              </label>
              <input
                type="text"
                name="outfitType"
                value={formData.outfitType}
                onChange={handleChange}
                placeholder="e.g., Wedding suit, Business attire"
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  fontFamily: 'var(--font-body)',
                  fontSize: '1rem',
                  border: '1px solid #E5E5E5',
                  borderRadius: '4px',
                  backgroundColor: '#FFFFFF'
                }}
              />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label
                style={{
                  display: 'block',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  marginBottom: '0.5rem',
                  color: 'var(--color-primary)'
                }}
              >
                Fabric / Print Preference
              </label>
              <input
                type="text"
                name="fabricPreference"
                value={formData.fabricPreference}
                onChange={handleChange}
                placeholder="Describe your preferred fabric or print"
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  fontFamily: 'var(--font-body)',
                  fontSize: '1rem',
                  border: '1px solid #E5E5E5',
                  borderRadius: '4px',
                  backgroundColor: '#FFFFFF'
                }}
              />
            </div>

            <div style={{ marginBottom: '2rem' }}>
              <label
                style={{
                  display: 'block',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  marginBottom: '0.5rem',
                  color: 'var(--color-primary)'
                }}
              >
                Additional Details
              </label>
              <textarea
                name="additionalDetails"
                value={formData.additionalDetails}
                onChange={handleChange}
                rows={4}
                placeholder="Any other details about your request..."
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  fontFamily: 'var(--font-body)',
                  fontSize: '1rem',
                  border: '1px solid #E5E5E5',
                  borderRadius: '4px',
                  backgroundColor: '#FFFFFF',
                  resize: 'vertical'
                }}
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{
                width: '100%'
              }}
            >
              Request Consultation
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ConsultationForm;
