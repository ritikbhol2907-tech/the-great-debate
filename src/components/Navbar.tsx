import { useState, useEffect, useRef } from 'react';
import { useSound } from '../context/SoundContext';
import './Navbar.css';

interface NavbarProps {
  isScrolled: boolean;
}

export function Navbar({ isScrolled }: NavbarProps) {
  const { playClick, playWhoosh } = useSound();
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Derive menu ready state during render
  const menuReady = mobileOpen;

  // Focus menu on open
  useEffect(() => {
    if (mobileOpen) {
      menuRef.current?.focus();
    }
  }, [mobileOpen]);

  // Close menu on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleClose = () => {
    playWhoosh();
    setMobileOpen(false);
  };

  const handleToggle = () => {
    playClick();
    playWhoosh();
    setMobileOpen(!mobileOpen);
  };

  return (
    <nav
      className={`navbar ${isScrolled ? 'navbar--scrolled' : ''} ${mobileOpen ? 'navbar--open' : ''}`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="navbar__inner">
        {/* Institutional logos — cohesive left cluster */}
        <div className="navbar__identity">
          <img
            src="/Literature_and_public_speaking_division_logo.png"
            alt="Literature and Public Speaking Division"
            className="navbar__logo navbar__logo--lps"
          />
          <span className="navbar__institution-separator">/</span>
          <img
            src="/nfsu logo.webp"
            alt="NFSU Tripura Campus"
            className="navbar__logo navbar__logo--nfsu"
          />
        </div>

        {/* Center: Event Branding */}
        <div className="navbar__brand">
          <span className="navbar__brand-name">
            The Great Debate
          </span>
          <span className="navbar__brand-year text-small">Results 2026</span>
        </div>

        {/* Right: Navigation Links */}
        <div className="navbar__links">
          <a href="#home" className="navbar__link">Home</a>
          <a href="#event" className="navbar__link">Event</a>
          <a href="#results" className="navbar__link">Results</a>
          <a href="#about" className="navbar__link">About</a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="navbar__hamburger"
          onClick={handleToggle}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
        >
          <span className="navbar__hamburger-line"></span>
          <span className="navbar__hamburger-line"></span>
          <span className="navbar__hamburger-line"></span>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div
          className={`navbar__mobile-overlay ${menuReady ? 'navbar__mobile-overlay--active' : ''}`}
          onClick={handleClose}
          role="presentation"
        >
          <div
            className="navbar__mobile-menu"
            role="menu"
            tabIndex={-1}
            ref={menuRef}
            aria-hidden={!menuReady}
          >
            <a href="#home" className="navbar__mobile-link" onClick={() => { playClick(); handleClose(); }} role="menuitem">Home</a>
            <a href="#event" className="navbar__mobile-link" onClick={() => { playClick(); handleClose(); }} role="menuitem">Event</a>
            <a href="#results" className="navbar__mobile-link" onClick={() => { playClick(); handleClose(); }} role="menuitem">Results</a>
            <a href="#about" className="navbar__mobile-link" onClick={() => { playClick(); handleClose(); }} role="menuitem">About</a>
          </div>
        </div>
      )}
    </nav>
  );
}
