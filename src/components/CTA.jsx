const CTA = () => {
  return (
    <section
      style={{
        position: 'relative',
        height: '60vh',
        minHeight: '500px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        backgroundColor: 'var(--color-primary)'
      }}
    >
      {/* Background Image */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: 'url(https://i.pinimg.com/1200x/e7/d8/92/e7d8928f28f11401f92da7d79d2b258f.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.4
        }}
      />
      
      {/* Content */}
      <div
        className="container"
        style={{
          position: 'relative',
          zIndex: 1,
          textAlign: 'center',
          color: '#FFFFFF',
          maxWidth: '800px'
        }}
      >
        <h2
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: 500,
            lineHeight: 1.2,
            marginBottom: '1rem',
            color: '#FFFFFF'
          }}
        >
          Your Next Signature Look Starts Here.
        </h2>
        
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '1.125rem',
            marginBottom: '2.5rem',
            opacity: 0.9
          }}
        >
          Let's create something made specifically for you.
        </p>
        
        <div
          style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}
        >
          <button className="btn btn-primary">
            Book A Consultation
          </button>
          <button className="btn btn-secondary">
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTA;
