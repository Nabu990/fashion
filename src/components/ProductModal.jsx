import { FiX } from 'react-icons/fi';

const ProductModal = ({ product, isOpen, onClose }) => {
  if (!isOpen || !product) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        zIndex: 2000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem'
      }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: '#FFFFFF',
          maxWidth: '1000px',
          width: '100%',
          maxHeight: '90vh',
          overflowY: 'auto',
          borderRadius: '4px',
          position: 'relative'
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            background: 'none',
            border: 'none',
            color: 'var(--color-primary)',
            cursor: 'pointer',
            fontSize: '1.5rem',
            zIndex: 10
          }}
          aria-label="Close modal"
        >
          <FiX />
        </button>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '3rem',
            padding: '3rem'
          }}
        >
          {/* Image */}
          <div>
            <img
              src={product.image}
              alt={product.name}
              style={{
                width: '100%',
                height: 'auto',
                borderRadius: '4px'
              }}
            />
          </div>

          {/* Details */}
          <div>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.75rem',
                fontWeight: 500,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: 'var(--color-accent)',
                marginBottom: '0.5rem'
              }}
            >
              {product.category}
            </p>

            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '2rem',
                fontWeight: 500,
                color: 'var(--color-primary)',
                marginBottom: '1rem'
              }}
            >
              {product.name}
            </h2>

            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '1.125rem',
                color: 'var(--color-primary)',
                marginBottom: '1.5rem',
                lineHeight: 1.6
              }}
            >
              {product.description}
            </p>

            <p
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.5rem',
                fontWeight: 500,
                color: 'var(--color-primary)',
                marginBottom: '2rem'
              }}
            >
              {product.price}
            </p>

            <div
              style={{
                marginBottom: '1.5rem'
              }}
            >
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  marginBottom: '0.25rem',
                  color: 'var(--color-primary)'
                }}
              >
                Fabric: {product.fabric}
              </p>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  marginBottom: '0.25rem',
                  color: 'var(--color-primary)'
                }}
              >
                Color: {product.color}
              </p>
            </div>

            <div
              style={{
                marginBottom: '2rem'
              }}
            >
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  marginBottom: '0.5rem',
                  color: 'var(--color-primary)'
                }}
              >
                Available Sizes:
              </p>
              <div
                style={{
                  display: 'flex',
                  gap: '0.5rem',
                  flexWrap: 'wrap'
                }}
              >
                {product.sizes.map((size, index) => (
                  <span
                    key={index}
                    style={{
                      padding: '0.5rem 1rem',
                      border: '1px solid #E5E5E5',
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.875rem',
                      color: 'var(--color-primary)'
                    }}
                  >
                    {size}
                  </span>
                ))}
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                gap: '1rem',
                flexDirection: 'column'
              }}
            >
              <button className="btn btn-primary">
                Request This Piece
              </button>
              <button className="btn btn-outline">
                Ask on WhatsApp
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
