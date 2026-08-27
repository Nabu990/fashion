const Standards = () => {
  const standards = [
    {
      title: 'Precision Fit',
      description: 'Designed around the individual.'
    },
    {
      title: 'Quality Fabrics',
      description: 'Selected for character, comfort and durability.'
    },
    {
      title: 'African Identity',
      description: 'Contemporary design inspired by African expression.'
    },
    {
      title: 'Attention to Detail',
      description: 'Every stitch contributes to the finished piece.'
    }
  ];

  return (
    <section
      style={{
        padding: 'var(--spacing-xl) 0',
        backgroundColor: 'var(--color-secondary)'
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '3rem'
          }}
        >
          {standards.map((standard, index) => (
            <div
              key={index}
              style={{
                textAlign: 'center'
              }}
            >
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  margin: '0 auto 1.5rem',
                  borderBottom: '2px solid var(--color-accent)'
                }}
              />
              
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.5rem',
                  fontWeight: 500,
                  color: 'var(--color-primary)',
                  marginBottom: '0.75rem'
                }}
              >
                {standard.title}
              </h3>
              
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.875rem',
                  color: 'var(--color-primary)',
                  opacity: 0.7,
                  lineHeight: 1.6
                }}
              >
                {standard.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Standards;
