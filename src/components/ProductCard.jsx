const ProductCard = ({ product, onViewPiece }) => {
  return (
    <div
      style={{
        position: 'relative',
        overflow: 'hidden',
        cursor: 'pointer',
        backgroundColor: '#FFFFFF'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.querySelector('.product-image').style.transform = 'scale(1.05)';
        e.currentTarget.querySelector('.overlay').style.opacity = '1';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.querySelector('.product-image').style.transform = 'scale(1)';
        e.currentTarget.querySelector('.overlay').style.opacity = '0';
      }}
    >
      {/* Product Image */}
      <div
        className="product-image"
        style={{
          position: 'relative',
          aspectRatio: '3/4',
          overflow: 'hidden',
          transition: 'transform 0.5s ease'
        }}
      >
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.5s ease'
          }}
        />
        
        {/* Hover Overlay */}
        <div
          className="overlay"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(17, 17, 17, 0.7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: 0,
            transition: 'opacity 0.3s ease'
          }}
        >
          <button
            className="btn btn-secondary"
            onClick={() => onViewPiece && onViewPiece(product)}
            style={{
              padding: '0.75rem 1.5rem',
              fontSize: '0.75rem'
            }}
          >
            View Piece →
          </button>
        </div>
      </div>
      
      {/* Product Info */}
      <div
        style={{
          padding: '1.5rem',
          textAlign: 'center'
        }}
      >
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.75rem',
            fontWeight: 500,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--color-accent)',
            marginBottom: '0.5rem'
          }}
        >
          {product.category}
        </p>
        
        <h3
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.25rem',
            fontWeight: 500,
            color: 'var(--color-primary)',
            marginBottom: '0.5rem'
          }}
        >
          {product.name}
        </h3>
        
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.875rem',
            color: 'var(--color-primary)',
            opacity: 0.7
          }}
        >
          {product.price}
        </p>
      </div>
    </div>
  );
};

export default ProductCard;
