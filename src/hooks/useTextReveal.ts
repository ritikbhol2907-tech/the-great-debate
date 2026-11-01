import { useState, useEffect, useRef, useCallback } from 'react';

interface UseTextRevealOptions {
  totalChars: number;
  staggerMs?: number;
  startDelayMs?: number;
}

interface UseTextRevealReturn {
  revealedCount: number;
  isVisible: boolean;
}

export function useTextReveal({ totalChars, staggerMs = 40, startDelayMs = 800 }: UseTextRevealOptions): UseTextRevealReturn {
  const [revealedCount, setRevealedCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [started, setStarted] = useState(false);
  const rafRef = useRef<number>(0);
  const startTimeRef = useRef<number>(0);

  const animateReveal = useCallback((timestamp: number) => {
    if (!startTimeRef.current) startTimeRef.current = timestamp;
    const elapsed = timestamp - startTimeRef.current;
    const count = Math.min(Math.floor(elapsed / staggerMs), totalChars);
    setRevealedCount(count);
    if (count < totalChars) {
      rafRef.current = requestAnimationFrame(animateReveal);
    } else {
      setIsVisible(true);
    }
  }, [totalChars, staggerMs]);

  useEffect(() => {
    if (started) {
      const timer = setTimeout(() => {
        requestAnimationFrame(animateReveal);
      }, startDelayMs);
      return () => clearTimeout(timer);
    }
  }, [started, animateReveal, startDelayMs]);

  // Start when component mounts
  useEffect(() => {
    const timer = setTimeout(() => setStarted(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return { revealedCount, isVisible };
}
