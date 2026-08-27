import { useState, useEffect } from 'react';
import { FiSearch, FiShoppingBag, FiMenu, FiX } from 'react-icons/fi';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'HOME', href: '#home' },
    { name: 'ABOUT', href: '#about' },
    { name: 'COLLECTIONS', href: '#collections' },
    { name: 'BESPOKE', href: '#bespoke' },
    { name: 'LOOKBOOK', href: '#lookbook' },
    { name: 'CONTACT', href: '#contact' }
  ];

  return (
    <nav
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: scrolled ? '1rem 2rem' : '2rem',
        transition: 'all 0.3s ease',
        backgroundColor: scrolled ? 'rgba(17, 17, 17, 0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(10px)' : 'none'
      }}
    >
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {/* Logo */}
        <a
          href="#home"
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.5rem',
            fontWeight: 600,
            color: scrolled ? '#FFFFFF' : '#FFFFFF',
            letterSpacing: '0.05em'
          }}
        >
          ELIKEM THE TAILOR
        </a>

        {/* Desktop Navigation */}
        <div
          className="desktop-nav"
          style={{
            display: 'flex',
            gap: '2rem',
            alignItems: 'center'
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.75rem',
                fontWeight: 500,
                letterSpacing: '0.15em',
                color: '#FFFFFF',
                textTransform: 'uppercase',
                transition: 'color 0.2s ease'
              }}
              onMouseEnter={(e) => e.target.style.color = 'var(--color-accent)'}
              onMouseLeave={(e) => e.target.style.color = '#FFFFFF'}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Right Icons */}
        <div
          className="nav-icons"
          style={{
            display: 'flex',
            gap: '1.5rem',
            alignItems: 'center'
          }}
        >
          <button
            aria-label="Search"
            style={{
              background: 'none',
              border: 'none',
              color: '#FFFFFF',
              cursor: 'pointer',
              fontSize: '1.25rem',
              transition: 'color 0.2s ease'
            }}
          >
            <FiSearch />
          </button>
          <button
            aria-label="Shopping bag"
            style={{
              background: 'none',
              border: 'none',
              color: '#FFFFFF',
              cursor: 'pointer',
              fontSize: '1.25rem',
              transition: 'color 0.2s ease'
            }}
          >
            <FiShoppingBag />
          </button>
          <button
            className="btn btn-primary"
            style={{
              padding: '0.75rem 1.5rem',
              fontSize: '0.75rem'
            }}
          >
            BOOK A CONSULTATION
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            color: '#FFFFFF',
            cursor: 'pointer',
            fontSize: '1.5rem'
          }}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div
          className="mobile-menu"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(17, 17, 17, 0.98)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '2rem',
            zIndex: 999
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '2rem',
                color: '#FFFFFF',
                textTransform: 'uppercase',
                letterSpacing: '0.1em'
              }}
            >
              {link.name}
            </a>
          ))}
          <button
            className="btn btn-primary"
            style={{ marginTop: '2rem' }}
            onClick={() => setMobileMenuOpen(false)}
          >
            BOOK A CONSULTATION
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
