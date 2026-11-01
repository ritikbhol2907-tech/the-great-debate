import { useEffect, useRef } from 'react';
import './FloatingParticles.css';

export function FloatingParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animRef = useRef<number>(0);

  interface Particle {
    x: number; y: number; vx: number; vy: number;
    size: number; baseOpacity: number; opacity: number;
    life: number; maxLife: number; hue: number;
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Initialize particles
    const count = Math.min(Math.floor((canvas.width * canvas.height) / 40000), 40);
    particlesRef.current = [];
    for (let i = 0; i < count; i++) {
      particlesRef.current.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.15,
        vy: -Math.random() * 0.2 - 0.05,
        size: Math.random() * 2 + 0.5,
        baseOpacity: Math.random() * 0.25 + 0.05,
        opacity: 0,
        life: 0,
        maxLife: 300 + Math.random() * 400,
        hue: 35 + Math.random() * 15, // warm gold hues
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const particles = particlesRef.current;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.life++;

        // Fade in
        if (p.life < 60) {
          p.opacity = p.baseOpacity * (p.life / 60);
        }
        // Fade out
        else if (p.life > p.maxLife - 60) {
          p.opacity = p.baseOpacity * ((p.maxLife - p.life) / 60);
        }

        // Move
        p.x += p.vx;
        p.y += p.vy;

        // Slight drift
        p.vx += (Math.random() - 0.5) * 0.01;

        // Wrap or reset
        if (p.life > p.maxLife || p.x < -20 || p.x > canvas.width + 20 || p.y < -20 || p.y > canvas.height + 20) {
          p.x = Math.random() * canvas.width;
          p.y = canvas.height + 10;
          p.life = 0;
          p.opacity = 0;
          p.vx = (Math.random() - 0.5) * 0.15;
          p.vy = -Math.random() * 0.2 - 0.05;
          p.maxLife = 300 + Math.random() * 400;
        }

        // Draw particle
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3);
        gradient.addColorStop(0, `hsla(${p.hue}, 40%, 75%, ${p.opacity})`);
        gradient.addColorStop(0.4, `hsla(${p.hue}, 35%, 70%, ${p.opacity * 0.4})`);
        gradient.addColorStop(1, `hsla(${p.hue}, 30%, 65%, 0)`);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Bright center
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.3, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 50%, 90%, ${p.opacity * 1.5})`;
        ctx.fill();
      }

      animRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="floating-particles" aria-hidden="true" />;
}
