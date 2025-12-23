import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const heroSection = document.querySelector('#hero');
    
    // If hero section doesn't exist (e.g., on other pages), navbar should be solid
    if (!heroSection) {
      setScrolled(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // When hero is NOT intersecting (scrolled past), navbar becomes solid
          // When hero IS intersecting (visible), navbar is transparent
          setScrolled(!entry.isIntersecting);
        });
      },
      {
        threshold: 0,
        rootMargin: '0px',
      }
    );

    observer.observe(heroSection);

    return () => {
      observer.disconnect();
    };
  }, [location.pathname]);

  // Handle scrolling to section after navigation
  useEffect(() => {
    if (location.pathname === '/' && location.hash) {
      const hash = location.hash;
      // Wait a bit for the page to render, then scroll
      const timer = setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          const offset = 100; // Account for fixed navbar
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - offset;
          
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }, 200);
      
      return () => clearTimeout(timer);
    }
  }, [location.pathname, location.hash]);

  const handleLinkClick = (href) => {
    if (href.startsWith('#')) {
      // For hash links, check if we're on home page
      if (location.pathname !== '/') {
        // If not on home, navigate to home with hash
        navigate(`/${href}`);
        // Wait for navigation, then scroll to the section
        setTimeout(() => {
          const element = document.querySelector(href);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 100);
      } else {
        // If on home, just scroll
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
      setIsOpen(false);
    } else {
      setIsOpen(false);
    }
  };

  const handleHomeClick = (e) => {
    e.preventDefault();
    if (location.pathname === '/') {
      // Already on home page, scroll to hero section
      const heroElement = document.querySelector('#hero');
      if (heroElement) {
        heroElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        // Fallback to top if hero not found
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      // Navigate to home page, then scroll to hero
      navigate('/#hero');
      setTimeout(() => {
        const heroElement = document.querySelector('#hero');
        if (heroElement) {
          heroElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
    setIsOpen(false);
  };

  const navLinks = [
    { name: 'Home', href: '/', isRoute: true },
    { name: 'About', href: '#about', isRoute: false },
    { name: 'Services', href: '#services', isRoute: false },
    { name: 'Our Portfolio', href: '/portfolio', isRoute: true },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        <Link to="/" className="logo">MADGICS</Link>

        {/* Desktop Menu */}
        <div className="desktop-menu">
          {navLinks.map((link) => (
            link.isRoute ? (
              <Link 
                key={link.name} 
                to={link.href} 
                className="nav-link"
                onClick={link.href === '/' ? handleHomeClick : undefined}
              >
                {link.name}
              </Link>
            ) : (
              <a 
                key={link.name} 
                href={link.href} 
                className="nav-link"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
              >
                {link.name}
              </a>
            )
          ))}
          <a 
            href="#contact" 
            className="btn-book"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#contact');
            }}
          >
            Contact Us
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="mobile-menu"
          >
            {navLinks.map((link) => (
              link.isRoute ? (
                <Link 
                  key={link.name} 
                  to={link.href} 
                  className="nav-link" 
                  onClick={link.href === '/' ? handleHomeClick : () => setIsOpen(false)}
                  style={{ fontSize: '1.2rem' }}
                >
                  {link.name}
                </Link>
              ) : (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="nav-link" 
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  style={{ fontSize: '1.2rem' }}
                >
                  {link.name}
                </a>
              )
            ))}
            <a 
              href="#contact" 
              className="btn-book" 
              style={{ width: '100%', maxWidth: '300px' }} 
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#contact');
              }}
            >
              Contact Us
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
