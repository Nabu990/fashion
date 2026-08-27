import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const Lightbox = ({ image, onClose, onPrevious, onNext, isOpen }) => {
  if (!isOpen || !image) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.95)',
        zIndex: 2000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem'
      }}
      onClick={onClose}
    >
      {/* Close Button */}
      <button
        onClick={onClose}
        style={{
          position: 'absolute',
          top: '2rem',
          right: '2rem',
          background: 'none',
          border: 'none',
          color: '#FFFFFF',
          cursor: 'pointer',
          fontSize: '2rem',
          zIndex: 2001
        }}
        aria-label="Close lightbox"
      >
        <FiX />
      </button>

      {/* Previous Button */}
      {onPrevious && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onPrevious();
          }}
          style={{
            position: 'absolute',
            left: '2rem',
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'none',
            border: 'none',
            color: '#FFFFFF',
            cursor: 'pointer',
            fontSize: '2rem',
            zIndex: 2001
          }}
          aria-label="Previous image"
        >
          <FiChevronLeft />
        </button>
      )}

      {/* Image */}
      <img
        src={image.image}
        alt={image.title}
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '90%',
          maxHeight: '90%',
          objectFit: 'contain'
        }}
      />

      {/* Next Button */}
      {onNext && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          style={{
            position: 'absolute',
            right: '2rem',
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'none',
            border: 'none',
            color: '#FFFFFF',
            cursor: 'pointer',
            fontSize: '2rem',
            zIndex: 2001
          }}
          aria-label="Next image"
        >
          <FiChevronRight />
        </button>
      )}

      {/* Title */}
      {image.title && (
        <div
          style={{
            position: 'absolute',
            bottom: '2rem',
            left: '50%',
            transform: 'translateX(-50%)',
            color: '#FFFFFF',
            fontFamily: 'var(--font-heading)',
            fontSize: '1.25rem',
            zIndex: 2001
          }}
        >
          {image.title}
        </div>
      )}
    </div>
  );
};

export default Lightbox;
