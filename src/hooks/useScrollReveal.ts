import { useRef, useState, useEffect, useCallback } from 'react';

interface UseScrollRevealOptions {
  threshold?: number;
  rootMargin?: string;
}

export function useScrollReveal(
  options: UseScrollRevealOptions = {}
): { ref: React.RefObject<HTMLDivElement | null>; visible: boolean; revealed: boolean } {
  const { threshold = 0.1, rootMargin = '0px 0px -40px 0px' } = options;
  const ref = useRef<HTMLDivElement>(null);

  // Derive during render: IO availability never changes during the component lifetime
  const hasIO = typeof window !== 'undefined' && 'IntersectionObserver' in window;
  // When IO is unsupported, reveal immediately so images are visible by default
  const [revealed, setRevealed] = useState(() => !hasIO);

  const handleIntersect = useCallback((entries: IntersectionObserverEntry[]) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !revealed) {
        setRevealed(true);
      }
    });
  }, [revealed]);

  useEffect(() => {
    const el = ref.current;
    // Missing ref target — reveal immediately rather than leaving content clipped
    if (!el) {
      // oxlint-disable-next-line react(set-state-in-effect)
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(handleIntersect, {
      threshold,
      rootMargin,
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin, handleIntersect, hasIO]);

  return { ref, visible: revealed, revealed };
}
