import ProductCard from './ProductCard';
import { products } from '../data/products';

const ProductGrid = ({ onViewPiece }) => {
  return (
    <section
      id="collections"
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
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.75rem',
              fontWeight: 500,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--color-accent)',
              marginBottom: '1rem'
            }}
          >
            The Signature Collection
          </p>
          
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 500,
              color: 'var(--color-primary)',
              marginBottom: '0.5rem'
            }}
          >
            Premium African Print Suits & Suit Separates
          </h2>
        </div>
        
        {/* Product Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '2rem'
          }}
        >
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onViewPiece={onViewPiece}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
