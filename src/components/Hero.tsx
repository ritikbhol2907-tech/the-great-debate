import { useRef, useEffect, useState, useCallback } from 'react';
import './Hero.css';

interface HeroProps {
  onScrollChange: (isScrolled: boolean) => void;
}

export function Hero({ onScrollChange }: HeroProps) {
  const [visible, setVisible] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  const handleScroll = useCallback(() => {
    if (heroRef.current) {
      const scrolled = window.scrollY > 60;
      onScrollChange(scrolled);
    }
  }, [onScrollChange]);

  useEffect(() => {
    // Initial reveal
    const timer = setTimeout(() => setVisible(true), 300);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [handleScroll]);

  return (
    <section id="home" ref={heroRef} className="hero">
      <div className="hero__spacer"></div>
      {/* Cinematic background */}
      <div className="hero__background">
        <div className="hero__gradient-bg"></div>
        <div className={`hero__overlay ${visible ? 'hero__overlay--visible' : ''}`}></div>
        {/* Film grain overlay */}
        <div className="hero__grain"></div>
      </div>

      {/* Content */}
      <div className="hero__content">
        {/* Main content block */}
        <div className="hero__text-block">
          {/* Top label */}
          <div className={`hero__label ${visible ? 'animate-fade-in-up delay-2' : ''}`}>
            <span className="hero__label-line"></span>
            <span className="hero__label-text text-uppercase">
              1 VS 1 Debate Competition
            </span>
            <span className="hero__label-line"></span>
          </div>

          {/* Main title */}
          <h1 className={`hero__title ${visible ? 'animate-fade-in-up delay-3' : ''}`}>
            <span className="hero__title-line hero__title-line--first">The Great</span> <span className="hero__title-line hero__title-line--second">Debate</span>
          </h1>

          {/* Subtitle / Year */}
          <div className={`hero__subtitle ${visible ? 'animate-fade-in-up delay-4' : ''}`}>
            <span className="hero__subtitle-year">Results 2026</span>
            <div className="hero__subtitle-divider"></div>
            <span className="hero__subtitle-epigraph editorial-heading">
              Five Debates. Ten Voices. One Intellectual Stage.
            </span>
          </div>

          {/* Date & Venue */}
          <div className={`hero__meta ${visible ? 'animate-fade-in-up delay-5' : ''}`}>
            <span className="hero__meta-date text-uppercase">28 October 2026</span>
            <span className="hero__meta-separator">·</span>
            <span className="hero__meta-venue">
              National Forensic Sciences University, Tripura Campus.
            </span>
          </div>

          {/* Organizational credit */}
          <div className={`hero__credit ${visible ? 'animate-fade-in-up delay-6' : ''}`}>
            <span className="hero__credit-label text-uppercase text-small">Organized by</span>
            <span className="hero__credit-name editorial-heading">
              Literature and Public Speaking Division, Cultural Club
            </span>
          </div>

          {/* Photography preparation slot — reserve space for event photograph */}
          <div className={`hero__photo-prep ${visible ? 'animate-fade-in-up delay-6' : ''}`}>
            <span className="hero__photo-prep-text text-small text-sand">
              Event photography forthcoming
            </span>
          </div>

          {/* Spacer — pushes content up so scroll indicator sits at bottom */}
          <div className={`hero__spacer ${visible ? 'animate-fade delay-6' : ''}`}></div>

          {/* Scroll indicator */}
          <div className={`hero__scroll-indicator ${visible ? 'animate-fade-in delay-6' : ''}`}>
            <span className="hero__scroll-text text-small text-uppercase">Scroll</span>
            <span className="hero__scroll-line">
              <span className="hero__scroll-dot"></span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
