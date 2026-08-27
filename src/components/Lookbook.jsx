import { useState } from 'react';
import { gallery } from '../data/gallery';
import Lightbox from './Lightbox';

const Lookbook = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const categories = ['ALL', 'SUITS', 'SEPARATES', 'AFRICAN WEAR', 'EDITORIAL'];

  const filteredGallery = selectedCategory === 'all' 
    ? gallery 
    : gallery.filter(item => item.category === selectedCategory.toLowerCase());

  const openLightbox = (image) => {
    setSelectedImage(image);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setSelectedImage(null);
  };

  const goToNext = () => {
    const currentIndex = filteredGallery.findIndex(item => item.id === selectedImage.id);
    const nextIndex = (currentIndex + 1) % filteredGallery.length;
    setSelectedImage(filteredGallery[nextIndex]);
  };

  const goToPrevious = () => {
    const currentIndex = filteredGallery.findIndex(item => item.id === selectedImage.id);
    const prevIndex = (currentIndex - 1 + filteredGallery.length) % filteredGallery.length;
    setSelectedImage(filteredGallery[prevIndex]);
  };

  return (
    <section
      id="lookbook"
      style={{
        padding: 'var(--spacing-xxl) 0',
        backgroundColor: 'var(--color-secondary)'
      }}
    >
      <div className="container">
        {/* Section Header */}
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
            The Lookbook
          </h2>
          
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1rem',
              color: 'var(--color-primary)',
              opacity: 0.7,
              letterSpacing: '0.05em'
            }}
          >
            A Study in African Expression and Modern Tailoring.
          </p>
        </div>

        {/* Category Filter */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '1.5rem',
            marginBottom: '3rem',
            flexWrap: 'wrap'
          }}
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category.toLowerCase())}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.75rem',
                fontWeight: 500,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                padding: '0.5rem 1rem',
                background: 'none',
                border: 'none',
                color: selectedCategory === category.toLowerCase() 
                  ? 'var(--color-accent)' 
                  : 'var(--color-primary)',
                cursor: 'pointer',
                opacity: selectedCategory === category.toLowerCase() ? 1 : 0.6,
                transition: 'opacity 0.2s ease'
              }}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Masonry Gallery */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '1.5rem'
          }}
        >
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              onClick={() => openLightbox(item)}
              style={{
                position: 'relative',
                cursor: 'pointer',
                overflow: 'hidden',
                aspectRatio: item.category === 'editorial' ? '3/4' : '1'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.querySelector('img').style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.querySelector('img').style.transform = 'scale(1)';
              }}
            >
              <img
                src={item.image}
                alt={item.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.5s ease'
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <Lightbox
        image={selectedImage}
        isOpen={lightboxOpen}
        onClose={closeLightbox}
        onPrevious={filteredGallery.length > 1 ? goToPrevious : null}
        onNext={filteredGallery.length > 1 ? goToNext : null}
      />
    </section>
  );
};

export default Lookbook;
