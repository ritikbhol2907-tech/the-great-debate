import { useRef, useEffect, useState, useCallback } from 'react';
import { useTextReveal } from '../hooks/useTextReveal';
import { useMagnetic } from '../hooks/useMagnetic';
import { WordCloud } from './WordCloud';
import './Hero.css';

interface HeroProps {
  onScrollChange: (isScrolled: boolean) => void;
}

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  opacityDir: number;
}

export function Hero({ onScrollChange }: HeroProps) {
  const [visible, setVisible] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animFrameRef = useRef<number>(0);
  const mouseRef = useRef({ x: 0, y: 0 });
  const glowRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef(0);
  const scrollIndicatorRef = useMagnetic({ strength: 0.5 });

  // Text reveal for title
  const titleReveal = useTextReveal({ totalChars: 12, staggerMs: 60, startDelayMs: 1200 });

  const handleScroll = useCallback(() => {
    if (heroRef.current) {
      const scrolled = window.scrollY > 60;
      onScrollChange(scrolled);
      scrollRef.current = window.scrollY;
    }
  }, [onScrollChange]);

  // Initialize particles
  const initParticles = useCallback((width: number, height: number) => {
    const count = Math.min(Math.floor((width * height) / 12000), 60);
    const particles: Particle[] = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2 + 0.5,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.3 - 0.1,
        opacity: Math.random() * 0.5 + 0.1,
        opacityDir: Math.random() > 0.5 ? 1 : -1,
      });
    }
    return particles;
  }, []);

  // Particle animation loop
  const animateParticles = useCallback((_time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    const particles = particlesRef.current;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      // Drift
      p.x += p.speedX;
      p.y += p.speedY;

      // Wrap around
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;
      if (p.y < -10) p.y = height + 10;
      if (p.y > height + 10) p.y = -10;

      // Twinkle
      p.opacity += p.opacityDir * 0.003;
      if (p.opacity > 0.6) p.opacityDir = -1;
      if (p.opacity < 0.05) p.opacityDir = 1;

      // Glow
      const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 4);
      gradient.addColorStop(0, `rgba(181, 138, 80, ${p.opacity * 0.6})`);
      gradient.addColorStop(0.5, `rgba(181, 138, 80, ${p.opacity * 0.2})`);
      gradient.addColorStop(1, 'rgba(181, 138, 80, 0)');

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 4, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();

      // Core dot
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 0.5, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(213, 199, 175, ${p.opacity})`;
      ctx.fill();
    }

    animFrameRef.current = requestAnimationFrame(animateParticles);
  }, []);

  // Resize observer
  useEffect(() => {
    const resize = () => {
      const canvas = canvasRef.current;
      const hero = heroRef.current;
      if (!canvas || !hero) return;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = hero.clientWidth * dpr;
      canvas.height = hero.clientHeight * dpr;
      canvas.style.width = `${hero.clientWidth}px`;
      canvas.style.height = `${hero.clientHeight}px`;
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.scale(dpr, dpr);
      particlesRef.current = initParticles(hero.clientWidth, hero.clientHeight);
    };

    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [initParticles]);

  // Start particle animation
  useEffect(() => {
    animFrameRef.current = requestAnimationFrame(animateParticles);
    return () => cancelAnimationFrame(animFrameRef.current);
  }, [animateParticles]);

  // Initial reveal
  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 300);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [handleScroll]);

  // Parallax effect on scroll
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          // Parallax on orb wrappers (doesn't conflict with float animation on inner orb)
          const wrappers = document.querySelectorAll('.hero__orb-wrapper');
          wrappers.forEach((wrapper, i) => {
            const speed = 0.05 + i * 0.06;
            (wrapper as HTMLElement).style.transform = `translateY(${scrollY * speed}px)`;
          });
          // Subtle parallax on the hero image
          const heroImage = document.querySelector('.hero__image');
          if (heroImage) {
            (heroImage as HTMLElement).style.transform = `translateY(${scrollY * 0.12}px) scale(1.05)`;
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Mouse tracking for glow effect
  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  }, []);

  // Debate topics for ticker
  const debateTopics = [
    'Should the truth always be told, even when it causes harm?',
    'Is democracy always the best form of government?',
    'Feminism',
    'Should public safety outweigh individual privacy?',
    'Is makeup really the way of confidence?',
  ];

  return (
    <section
      id="home"
      ref={heroRef}
      className="hero"
      onMouseMove={handleMouseMove}
    >
      <div className="hero__spacer"></div>

      {/* Cinematic background */}
      <div className="hero__background">
        {/* Hero photography — dark debate scene */}
        <img
          src="/images/podium-bg.jpg"
          alt="Debate podium at the Great Debate 2026"
          className={`hero__image ${visible ? 'hero__image--visible' : ''}`}
          loading="eager"
          decoding="async"
        />
        <div className="hero__gradient-bg"></div>

        {/* Morphing word cloud — debate keywords */}
        <WordCloud active={visible} />

        {/* Breathing ambient orbs */}
        <div className="hero__orb-wrapper hero__orb-wrapper--1">
          <div className="hero__orb hero__orb--burgundy"></div>
        </div>
        <div className="hero__orb-wrapper hero__orb-wrapper--2">
          <div className="hero__orb hero__orb--gold"></div>
        </div>
        <div className="hero__orb-wrapper hero__orb-wrapper--3">
          <div className="hero__orb hero__orb--accent"></div>
        </div>

        {/* Mouse-following glow */}
        <div
          ref={glowRef}
          className="hero__mouse-glow"
          style={{
            left: `${mouseRef.current.x}px`,
            top: `${mouseRef.current.y}px`,
          }}
        ></div>

        <div className={`hero__overlay ${visible ? 'hero__overlay--visible' : ''}`}></div>

        {/* Floating particles */}
        <canvas ref={canvasRef} className="hero__particles"></canvas>

        {/* Film grain */}
        <div className="hero__grain"></div>

        {/* Ticker bar */}
        <div className="hero__ticker">
          <div className="hero__ticker-track">
            {debateTopics.map((topic, i) => (
              <span key={i} className="hero__ticker-item">
                <span>Debate {String(i + 1).padStart(2, '0')}</span>
                <span>{topic}</span>
              </span>
            )).concat(
              debateTopics.map((topic, i) => (
                <span key={`dup-${i}`} className="hero__ticker-item">
                  <span>Debate {String(i + 1).padStart(2, '0')}</span>
                  <span>{topic}</span>
                </span>
              ))
            )}
          </div>
        </div>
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
            <span className="hero__title-line hero__title-line--first">
              {titleReveal.revealedCount > 0 ? (
                'The Great'.split('').map((char, i) => (
                  <span
                    key={`first-${i}`}
                    className="hero__title-char"
                    style={{ opacity: i < titleReveal.revealedCount ? 1 : 0 }}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </span>
                ))
              ) : (
                'The Great'
              )}
            </span>
            <span className="hero__title-line hero__title-line--second">
              {titleReveal.revealedCount > 5 ? (
                'Debate'.split('').map((char, i) => (
                  <span
                    key={`second-${i}`}
                    className="hero__title-char"
                    style={{ opacity: (i + 6) <= titleReveal.revealedCount ? 1 : 0 }}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </span>
                ))
              ) : (
                'Debate'
              )}
            </span>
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

          {/* Event photography gallery */}
          <div className={`hero__photo-prep ${visible ? 'animate-fade-in-up delay-6' : ''}`}>
            <div className="hero__photo-strip">
              <img
                src="/images/debate-bg.jpg"
                alt="Debate session at The Great Debate 2026"
                className="hero__photo-strip-item"
                loading="lazy"
              />
              <img
                src="/images/auditorium-bg.jpg"
                alt="Auditorium stage at The Great Debate 2026"
                className="hero__photo-strip-item"
                loading="lazy"
              />
              <img
                src="/images/event-crowd.jpg"
                alt="Audience at The Great Debate 2026"
                className="hero__photo-strip-item"
                loading="lazy"
              />
            </div>
          </div>

          {/* Spacer — pushes content up so scroll indicator sits at bottom */}
          <div className={`hero__spacer ${visible ? 'animate-fade delay-6' : ''}`}></div>

          {/* Scroll indicator */}
          <div
            ref={scrollIndicatorRef as any}
            className={`hero__scroll-indicator ${visible ? 'animate-fade-in delay-6' : ''}`}
          >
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
