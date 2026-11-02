import { useEffect, useRef, useCallback } from 'react';

interface EasterEggOptions {
  onComplete: () => void;
}

// Secret: Type "debate" on the keyboard to unlock hidden trivia
export function useEasterEgg({ onComplete }: EasterEggOptions) {
  const bufferRef = useRef('');
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  const handleKey = useCallback((e: KeyboardEvent) => {
    // Only track printable characters
    if (e.key.length !== 1) return;
    bufferRef.current += e.key.toLowerCase();

    // Keep only last 6 chars
    if (bufferRef.current.length > 6) {
      bufferRef.current = bufferRef.current.slice(-6);
    }

    // Check for "debate"
    if (bufferRef.current === 'debate') {
      onComplete();
      bufferRef.current = '';
      return;
    }

    // Reset if sequence breaks
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      bufferRef.current = '';
    }, 2000);
  }, [onComplete]);

  useEffect(() => {
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      clearTimeout(timeoutRef.current);
    };
  }, [handleKey]);

  return null;
}

// Hidden trivia overlay
export function EasterEggOverlay({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  if (!visible) return null;

  const trivia = [
    { topic: 'Should the truth always be told?', funFact: 'This is known as the "Nazi at the door" problem in philosophy — famously discussed by Immanuel Kant, who argued truth-telling is absolute, vs. utilitarian philosophers who say consequences matter.' },
    { topic: 'Is democracy always best?', funFact: 'Plato wrote "The Republic" over 2,400 years ago arguing that democracy inevitably degenerates into tyranny. Aristotle called it one of three "deviant" constitutions.' },
    { topic: 'Feminism', funFact: 'The word "feminism" was first coined in 1837 by French philosopher Charles Fourier. The first wave focused on suffrage; intersectional feminism was coined by Kimberlé Crenshaw in 1989.' },
    { topic: 'Privacy vs. Safety', funFact: 'The term "privacy" was first used in 1890 by Louis Brandeis and Samuel Warren in their famous Harvard Law Review article "The Right to Privacy," sparked by intrusive tabloid photography.' },
    { topic: 'Is makeup really the way of confidence?', funFact: 'The word "makeup" dates to the 1600s. Cleopatra wore kohl eyeliner not for beauty — but because it protected her eyes from infection. Ancient Egyptians spent years on their makeup routines.' },
  ];

  return (
    <div className="easter-egg-overlay" onClick={onClose}>
      <div className="easter-egg-card" onClick={e => e.stopPropagation()}>
        <button className="easter-egg-close" onClick={onClose}>×</button>
        <h3 className="easter-egg-card__title">🤫 Secret Debate Trivia</h3>
        <p className="easter-egg-card__subtitle">You found the hidden layer. Here are fun facts about each debate topic:</p>
        {trivia.map((item, i) => (
          <div key={i} className="easter-egg-trivia">
            <span className="easter-egg-trivia__topic">{item.topic}</span>
            <p className="easter-egg-trivia__fact">{item.funFact}</p>
          </div>
        ))}
        <p className="easter-egg-card__footer">Tip: Type "debate" on your keyboard to reveal this. There may be more secrets hidden on this site...</p>
      </div>
    </div>
  );
}
