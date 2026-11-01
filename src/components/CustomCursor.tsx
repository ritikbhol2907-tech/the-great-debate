import { useEffect, useRef } from 'react';
import './CustomCursor.css';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: -100, y: -100 });
  const ringPosRef = useRef({ x: -100, y: -100 });
  const rafRef = useRef<number>(0);
  const isPointerRef = useRef(false);
  const isHoveringRef = useRef(false);

  useEffect(() => {
    const cursor = cursorRef.current;
    const ring = ringRef.current;
    if (!cursor || !ring) return;

    // Hide default cursor on non-touch devices
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    const handleMouseMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
    };

    const handlePointerEnter = () => {
      isHoveringRef.current = true;
    };

    const handlePointerLeave = () => {
      isHoveringRef.current = false;
    };

    const update = () => {
      // Smooth follow for main cursor
      const currentX = posRef.current.x;
      const currentY = posRef.current.y;
      cursor.style.transform = `translate(${currentX}px, ${currentY}px)`;

      // Smoother follow for ring (lagging behind)
      ringPosRef.current.x += (currentX - ringPosRef.current.x) * 0.15;
      ringPosRef.current.y += (currentY - ringPosRef.current.y) * 0.15;
      const ringScale = isHoveringRef.current ? 1.8 : 1;
      const ringOpacity = isHoveringRef.current ? 0.6 : 0.3;
      ring.style.transform = `translate(${ringPosRef.current.x}px, ${ringPosRef.current.y}px)`;
      ring.style.setProperty('--ring-scale', String(ringScale));
      ring.style.setProperty('--ring-opacity', String(ringOpacity));

      rafRef.current = requestAnimationFrame(update);
    };

    // Track interactive elements
    const updatePointerState = () => {
      const el = document.elementFromPoint(posRef.current.x, posRef.current.y);
      if (el && (el.closest('a, button, [role="button"], input, textarea, .results-card, .navbar__link'))) {
        isPointerRef.current = true;
      } else {
        isPointerRef.current = false;
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('pointerover', handlePointerEnter);
    document.addEventListener('pointerout', handlePointerLeave);

    rafRef.current = requestAnimationFrame(update);

    // Poll for interactive state
    const pollInterval = setInterval(updatePointerState, 100);

    return () => {
      cancelAnimationFrame(rafRef.current);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('pointerover', handlePointerEnter);
      document.removeEventListener('pointerout', handlePointerLeave);
      clearInterval(pollInterval);
    };
  }, []);

  return (
    <>
      <div ref={cursorRef} className="cursor-dot"></div>
      <div ref={ringRef} className="cursor-ring"></div>
    </>
  );
}
