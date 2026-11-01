import { useState, useEffect, useRef, useCallback } from 'react';

interface UseKonamiCodeOptions {
  onComplete?: () => void;
}

export function useKonamiCode({ onComplete }: UseKonamiCodeOptions = {}) {
  const [active, setActive] = useState(false);
  const sequenceRef = useRef<number[]>([]);
  const konamiCode = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // ↑↑↓↓←→←→BA

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    sequenceRef.current.push(e.keyCode);
    // Keep only last 10 keys
    if (sequenceRef.current.length > 10) {
      sequenceRef.current.shift();
    }

    if (JSON.stringify(sequenceRef.current) === JSON.stringify(konamiCode)) {
      setActive(true);
      sequenceRef.current = [];
      onComplete?.();
      // Reset after triggering
      setTimeout(() => setActive(false), 3000);
    }
  }, [onComplete]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return active;
}
