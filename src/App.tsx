import { useState, useCallback, useEffect, useRef } from 'react';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { SoundProvider, useSound } from './context/SoundContext';
import { Confetti } from './components/Confetti';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { EventInfo } from './components/EventInfo';
import { Results } from './components/Results';
import { DebateDetail } from './components/DebateDetail';
import { About } from './components/About';
import { Footer } from './components/Footer';
import { ThemeToggle } from './components/ThemeToggle';
import { PageLoad } from './components/PageLoad';
import { FloatingParticles } from './components/FloatingParticles';
import { StatsTicker } from './components/StatsTicker';
import { MorphingShapes } from './components/MorphingShapes';
import { DebateTimeline } from './components/DebateTimeline';
import { AudioAtmosphere } from './components/AudioAtmosphere';
import { EasterEggOverlay, useEasterEgg } from './components/EasterEgg';
import { useKonamiCode } from './hooks/useKonamiCode';
import './App.css';

function App() {
  useTheme(); // Ensure theme context is active
  const { playReveal } = useSound();
  const konamiActive = useKonamiCode({
    onComplete: () => {
      playReveal();
    },
  });

  // Page load
  const [isLoading, setIsLoading] = useState(true);

  // Page transition
  const [transitioning, setTransitioning] = useState(false);
  const prevViewRef = useRef<'main' | 'detail'>('main');

  // Easter egg
  const [showEasterEgg, setShowEasterEgg] = useState(false);
  useEasterEgg({
    onComplete: () => setShowEasterEgg(true),
  });

  // Audio atmosphere
  const [audioMuted, setAudioMuted] = useState(true);

  const [isScrolled, setIsScrolled] = useState(false);
  const [view, setView] = useState<'main' | 'detail'>('main');
  const [debateId, setDebateId] = useState<string>('');

  // Detect touch device
  useEffect(() => {
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouch) {
      document.documentElement.classList.add('touch-device');
    }
  }, []);

  const handleScrollChange = useCallback((scrolled: boolean) => {
    setIsScrolled(scrolled);
  }, []);

  // Hash-based routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#results/')) {
        const id = hash.replace('#results/', '');
        if (id.length > 0 && id.length <= 2) {
          setView('detail');
          setDebateId(id);
        } else {
          setView('main');
        }
      } else {
        setView('main');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Initial check

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Scroll to top on route change with page transition
  useEffect(() => {
    if (prevViewRef.current !== view) {
      setTransitioning(true);
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setTimeout(() => setTransitioning(false), 200);
      }, 200);
      prevViewRef.current = view;
    }
  }, [view, debateId]);

  // Handle smooth scrolling for main page anchor links
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a[href^="#"]');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || href.startsWith('#results/')) return;

      const id = href.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        e.preventDefault();
        const offset = view === 'detail' ? 0 : 80;
        const top = element.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [view]);

  // Render individual debate detail
  if (view === 'detail') {
    return (
      <div className={`app ${transitioning ? 'app--transitioning' : ''}`}>
        {isLoading ? null : <FloatingParticles />}
        {isLoading ? null : <StatsTicker />}
        <ScrollProgress />
        <CustomCursor />
        <Navbar isScrolled={false} />
        <DebateDetail id={debateId} />
        <Footer />
        <ThemeToggle />
        <AudioAtmosphere isMuted={audioMuted} onToggle={setAudioMuted} />
        <Confetti active={konamiActive} />
        {showEasterEgg && <EasterEggOverlay visible={showEasterEgg} onClose={() => setShowEasterEgg(false)} />}
      </div>
    );
  }

  // Main page
  return (
    <div className={`app ${transitioning ? 'app--transitioning' : ''}`}>
      {isLoading ? null : <FloatingParticles />}
      {isLoading ? null : <StatsTicker />}
      {isLoading ? null : <MorphingShapes variant="hero" />}
      <PageLoad onComplete={() => setIsLoading(false)} />
      <ScrollProgress />
      <CustomCursor />
      <Navbar isScrolled={isScrolled} />
      <main className="app__main">
        <Hero onScrollChange={handleScrollChange} />
        <EventInfo />
        <Results />
        <DebateTimeline />
        <About />
      </main>
      <Footer />
      <ThemeToggle />
      <AudioAtmosphere isMuted={audioMuted} onToggle={setAudioMuted} />
      <Confetti active={konamiActive} />
      {showEasterEgg && <EasterEggOverlay visible={showEasterEgg} onClose={() => setShowEasterEgg(false)} />}
    </div>
  );
}

// Root wrapper to provide theme and sound context
function AppWrapper() {
  return (
    <ThemeProvider>
      <SoundProvider>
        <App />
      </SoundProvider>
    </ThemeProvider>
  );
}

export default AppWrapper;
