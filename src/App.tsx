import { useState, useCallback, useEffect } from 'react';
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

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
      <div className="app">
        <ScrollProgress />
        <CustomCursor />
        <Navbar isScrolled={false} />
        <DebateDetail id={debateId} />
        <Footer />
        <ThemeToggle />
        <Confetti active={konamiActive} />
      </div>
    );
  }

  // Main page
  return (
    <div className="app">
      <ScrollProgress />
      <CustomCursor />
      <Navbar isScrolled={isScrolled} />
      <main className="app__main">
        <Hero onScrollChange={handleScrollChange} />
        <EventInfo />
        <Results />
        <About />
      </main>
      <Footer />
      <ThemeToggle />
      <Confetti active={konamiActive} />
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
