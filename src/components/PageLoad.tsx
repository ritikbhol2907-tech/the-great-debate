import { useEffect, useState } from 'react';
import './PageLoad.css';

interface PageLoadProps {
  onComplete: () => void;
}

export function PageLoad({ onComplete }: PageLoadProps) {
  const [phase, setPhase] = useState<'loading' | 'reveal' | 'gone'>('loading');

  useEffect(() => {
    // Phase 1: Loading (0-800ms) — gold line draws
    // Phase 2: Reveal (800-1800ms) — content fades in behind
    // Phase 3: Gone (1800-2200ms) — overlay peels away
    const loadTimer = setTimeout(() => setPhase('reveal'), 600);
    const revealTimer = setTimeout(() => setPhase('gone'), 1400);
    const doneTimer = setTimeout(onComplete, 2000);

    return () => {
      clearTimeout(loadTimer);
      clearTimeout(revealTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div className={`page-load ${phase === 'gone' ? 'page-load--hidden' : ''}`}>
      <div className="page-load__line-wrapper">
        <div className="page-load__line"></div>
      </div>
      <div className="page-load__text">
        <span className="page-load__text-char">T</span>
        <span className="page-load__text-char">h</span>
        <span className="page-load__text-char">e</span>
        <span className="page-load__text-char">&nbsp;</span>
        <span className="page-load__text-char">G</span>
        <span className="page-load__text-char">r</span>
        <span className="page-load__text-char">e</span>
        <span className="page-load__text-char">a</span>
        <span className="page-load__text-char">t</span>
      </div>
      <div className="page-load__sub-text">Est. 2026</div>
    </div>
  );
}
