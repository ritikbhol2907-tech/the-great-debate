import { useRef, useEffect, useState, useCallback } from 'react';
import './Confetti.css';

interface ConfettiPiece {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  delay: number;
  life: number;
}

interface ConfettiProps {
  active: boolean;
}

export function Confetti({ active }: ConfettiProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const piecesRef = useRef<ConfettiPiece[]>([]);
  const rafRef = useRef<number>(0);
  const [isActive, setIsActive] = useState(false);

  const colors = ['#B58A50', '#D5C7AF', '#F1E9DA', '#792D35', '#C9A66E', '#E8DFCE'];

  const createPieces = useCallback((count: number): ConfettiPiece[] => {
    const pieces: ConfettiPiece[] = [];
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight * 0.5;

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const speed = 3 + Math.random() * 6;
      pieces.push({
        id: i,
        x: centerX,
        y: centerY,
        vx: Math.cos(angle) * speed * (0.5 + Math.random()),
        vy: Math.sin(angle) * speed * (0.5 + Math.random()) - 3,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 3 + Math.random() * 5,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10,
        opacity: 1,
        delay: Math.random() * 300,
        life: 1500 + Math.random() * 1000,
      });
    }
    return pieces;
  }, []);

  useEffect(() => {
    if (active && !isActive) {
      setIsActive(true);
    }
  }, [active, isActive]);

  useEffect(() => {
    if (!isActive) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.scale(dpr, dpr);

    piecesRef.current = createPieces(80);

    const startTime = performance.now();
    const duration = 3000;

    const animate = (timestamp: number) => {
      const elapsed = timestamp - startTime;
      const progress = elapsed / duration;

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      const pieces = piecesRef.current;
      let alive = false;

      for (const piece of pieces) {
        if (elapsed < piece.delay) continue;
        const pieceElapsed = elapsed - piece.delay;
        if (pieceElapsed > piece.life) continue;
        alive = true;

        const pieceProgress = pieceElapsed / piece.life;

        // Physics
        piece.vy += 0.15; // gravity
        piece.x += piece.vx;
        piece.y += piece.vy;
        piece.rotation += piece.rotationSpeed;
        piece.opacity = Math.max(0, 1 - pieceProgress);

        // Fade out at the end
        if (pieceProgress > 0.7) {
          piece.opacity = Math.max(0, 1 - (pieceProgress - 0.7) / 0.3);
        }

        ctx.save();
        ctx.translate(piece.x, piece.y);
        ctx.rotate((piece.rotation * Math.PI) / 180);
        ctx.globalAlpha = piece.opacity;
        ctx.fillStyle = piece.color;

        // Draw rectangle confetti
        ctx.fillRect(-piece.size / 2, -piece.size / 4, piece.size, piece.size / 2);
        ctx.restore();
      }

      if (alive && progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        setIsActive(false);
      }
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafRef.current);
    };
  }, [isActive, createPieces]);

  return (
    <canvas
      ref={canvasRef}
      className="confetti-canvas"
      style={{ display: isActive ? 'block' : 'none' }}
    />
  );
}
