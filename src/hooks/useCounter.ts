import { useRef, useState, useEffect, useCallback } from 'react';

interface UseCounterOptions {
  end: number;
  duration?: number;
  delay?: number;
  suffix?: string;
}

export function useCounter({ end, duration = 1500, delay = 0, suffix = '' }: UseCounterOptions) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const startTimeRef = useRef<number>(0);

  const animate = useCallback((timestamp: number) => {
    if (!startTimeRef.current) startTimeRef.current = timestamp;
    const elapsed = timestamp - startTimeRef.current;
    const progress = Math.min(elapsed / duration, 1);

    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    setCount(Math.round(eased * end));

    if (progress < 1) {
      requestAnimationFrame(animate);
    }
  }, [end, duration]);

  useEffect(() => {
    if (!started) return;

    const timer = setTimeout(() => {
      requestAnimationFrame(animate);
    }, delay);

    return () => clearTimeout(timer);
  }, [started, animate, delay]);

  // Trigger start when visible
  useEffect(() => {
    if (started) return;
    const el = ref.current;
    if (!el) return;

    const hasIO = typeof window !== 'undefined' && 'IntersectionObserver' in window;
    if (!hasIO) {
      setStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [started]);

  return { count: started ? count : 0, ref, suffix };
}
