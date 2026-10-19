'use client';

import React, { useState } from 'react';
import { useSettings } from '@/components/SettingsProvider';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { siteName, navAbout, navResearch, navCv, navContact } = useSettings();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 navbar-bg backdrop-blur-md border-b border-soft">
      <div className="navbar-container">
        <div className="navbar-content">
          {/* Sol taraftaki linkler - Desktop */}
          <div className="navbar-links">
            <a href="/" className="navbar-link">
              {navAbout}
            </a>
            <a href="/research" className="navbar-link">
              {navResearch}
            </a>
            <a href="/cv" className="navbar-link">
              {navCv}
            </a>
            <a href="/contact" className="navbar-link">
              {navContact}
            </a>
          </div>

          {/* Ortadaki logo/başlık */}
          <div className="navbar-title">
            {siteName.toUpperCase()}
          </div>

          {/* Sağ tarafta boş alan (denge için) - Desktop */}
          <div className="navbar-spacer"></div>

          {/* Hamburger Menu - Mobile */}
          <button 
            className={`navbar-hamburger ${isMobileMenuOpen ? 'active' : ''}`}
            onClick={toggleMobileMenu}
            aria-label="Toggle mobile menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`navbar-mobile-menu ${isMobileMenuOpen ? 'active' : ''}`}>
        <a href="/" className="navbar-mobile-link" onClick={closeMobileMenu}>
          {navAbout}
        </a>
        <a href="/research" className="navbar-mobile-link" onClick={closeMobileMenu}>
          {navResearch}
        </a>
        <a href="/cv" className="navbar-mobile-link" onClick={closeMobileMenu}>
          {navCv}
        </a>
        <a href="/contact" className="navbar-mobile-link" onClick={closeMobileMenu}>
          {navContact}
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
