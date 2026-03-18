import { useState } from 'react';
import { motion } from 'framer-motion';
import { useActiveSection } from '../hooks/useActiveSection';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const activeSection = useActiveSection();

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#faf7f2]">
      <nav className="max-w-6xl mx-auto px-4 md:px-6 py-6 flex justify-between items-center">
        <h1 className="text-3xl font-display text-indigo font-light tracking-wide">Lungi</h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-12">
          <button
            onClick={() => scrollToSection('hero-section')}
            className={`text-indigo hover:text-gold font-light transition focus:outline-2 focus:outline-gold focus:outline-offset-2 relative ${
              activeSection === 'hero-section' ? 'text-gold' : ''
            }`}
            aria-label="Scroll to hero section"
          >
            Home
            {activeSection === 'hero-section' && (
              <motion.div
                className="absolute bottom-0 left-0 h-0.5 bg-gold w-full"
                layoutId="activeUnderline"
                transition={{ duration: 0.3 }}
              />
            )}
          </button>
          <button
            onClick={() => scrollToSection('products-section')}
            className={`text-indigo hover:text-gold font-light transition focus:outline-2 focus:outline-gold focus:outline-offset-2 relative ${
              activeSection === 'products-section' ? 'text-gold' : ''
            }`}
            aria-label="Scroll to products section"
          >
            Collections
            {activeSection === 'products-section' && (
              <motion.div
                className="absolute bottom-0 left-0 h-0.5 bg-gold w-full"
                layoutId="activeUnderline"
                transition={{ duration: 0.3 }}
              />
            )}
          </button>
          <button
            onClick={() => scrollToSection('email-form-section')}
            className={`text-indigo hover:text-gold font-light transition focus:outline-2 focus:outline-gold focus:outline-offset-2 relative ${
              activeSection === 'email-form-section' ? 'text-gold' : ''
            }`}
            aria-label="Scroll to email signup form"
          >
            Join
            {activeSection === 'email-form-section' && (
              <motion.div
                className="absolute bottom-0 left-0 h-0.5 bg-gold w-full"
                layoutId="activeUnderline"
                transition={{ duration: 0.3 }}
              />
            )}
          </button>
        </div>

        {/* Mobile Menu Button - SVG Hamburger */}
        <button
          className="md:hidden p-2 text-indigo hover:text-gold transition focus:outline-2 focus:outline-gold"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            {isMobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-cream border-t border-indigo/10 shadow-lg" id="mobile-menu">
          <button
            onClick={() => scrollToSection('hero-section')}
            className={`block w-full text-left px-4 md:px-6 py-3 text-indigo hover:text-gold hover:bg-indigo/10 transition focus:outline-2 focus:outline-gold focus:outline-offset-0 relative ${
              activeSection === 'hero-section' ? 'text-gold' : ''
            }`}
          >
            Home
            {activeSection === 'hero-section' && (
              <motion.div
                className="absolute bottom-0 left-0 h-0.5 bg-gold w-full"
                layoutId="activeUnderline"
                transition={{ duration: 0.3 }}
              />
            )}
          </button>
          <button
            onClick={() => scrollToSection('products-section')}
            className={`block w-full text-left px-4 md:px-6 py-3 text-indigo hover:text-gold hover:bg-indigo/10 transition focus:outline-2 focus:outline-gold focus:outline-offset-0 relative ${
              activeSection === 'products-section' ? 'text-gold' : ''
            }`}
          >
            Collections
            {activeSection === 'products-section' && (
              <motion.div
                className="absolute bottom-0 left-0 h-0.5 bg-gold w-full"
                layoutId="activeUnderline"
                transition={{ duration: 0.3 }}
              />
            )}
          </button>
          <button
            onClick={() => scrollToSection('email-form-section')}
            className={`block w-full text-left px-4 md:px-6 py-3 text-indigo hover:text-gold hover:bg-indigo/10 transition focus:outline-2 focus:outline-gold focus:outline-offset-0 relative ${
              activeSection === 'email-form-section' ? 'text-gold' : ''
            }`}
          >
            Join
            {activeSection === 'email-form-section' && (
              <motion.div
                className="absolute bottom-0 left-0 h-0.5 bg-gold w-full"
                layoutId="activeUnderline"
                transition={{ duration: 0.3 }}
              />
            )}
          </button>
        </div>
      )}
    </header>
  );
}
