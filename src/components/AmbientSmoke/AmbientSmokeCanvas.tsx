import React, { useEffect, useRef } from 'react';

interface AmbientSmokeCanvasProps {
  className?: string;
  tint?: string;
  particleCount?: number;
}

interface Particle {
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  alpha: number;
  maxAlpha: number;
  life: number;
  maxLife: number;
  type: 'smoke' | 'sparkle';
  sparklePhase?: number;
}

export const AmbientSmokeCanvas: React.FC<AmbientSmokeCanvasProps> = ({
  className = '',
  tint = 'rgba(214, 180, 119,',
  particleCount = 36,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    const mouse = { x: -1000, y: -1000, active: false };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    const particles: Particle[] = [];

    const createParticle = (forceType?: 'smoke' | 'sparkle'): Particle => {
      const type = forceType || (Math.random() > 0.4 ? 'smoke' : 'sparkle');
      const maxLife = type === 'smoke' ? 280 + Math.random() * 320 : 180 + Math.random() * 220;

      if (type === 'sparkle') {
        return {
          x: width * 0.2 + Math.random() * width * 0.6,
          y: height * 0.4 + Math.random() * height * 0.55,
          size: 1.0 + Math.random() * 2.2,
          vx: (Math.random() - 0.5) * 0.35,
          vy: -0.4 - Math.random() * 0.6,
          alpha: 0,
          maxAlpha: 0.35 + Math.random() * 0.45,
          life: 0,
          maxLife,
          type: 'sparkle',
          sparklePhase: Math.random() * Math.PI * 2,
        };
      }

      return {
        x: width * 0.5 + (Math.random() - 0.5) * width * 0.5,
        y: height * 0.6 + Math.random() * height * 0.4,
        size: 80 + Math.random() * 160,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -0.3 - Math.random() * 0.4,
        alpha: 0,
        maxAlpha: 0.04 + Math.random() * 0.07,
        life: 0,
        maxLife,
        type: 'smoke',
      };
    };

    for (let i = 0; i < particleCount; i++) {
      const p = createParticle();
      p.life = Math.random() * p.maxLife; // Stagger initial life
      particles.push(p);
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.life++;

        // Gentle fluid horizontal sway
        p.x += p.vx + Math.sin(p.life * 0.015) * 0.22;
        p.y += p.vy;

        // Interactive mouse repulsion
        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = p.type === 'smoke' ? 180 : 100;
          if (dist < maxDist && dist > 0) {
            const force = (1 - dist / maxDist) * 0.8;
            p.x += (dx / dist) * force * 2.5;
            p.y += (dy / dist) * force * 2.5;
          }
        }

        // Fade calculation
        const halfLife = p.maxLife * 0.5;
        if (p.life < halfLife) {
          p.alpha = (p.life / halfLife) * p.maxAlpha;
        } else {
          p.alpha = (1 - (p.life - halfLife) / halfLife) * p.maxAlpha;
        }

        // Re-spawn dead or out-of-bounds particles
        if (p.life >= p.maxLife || p.y < -p.size || p.x < -p.size || p.x > width + p.size) {
          particles[i] = createParticle(p.type);
        }

        if (p.type === 'sparkle') {
          // Fine sparkling golden dust mote with twinkling shimmer
          const twinkle = Math.sin((p.life + (p.sparklePhase || 0)) * 0.12) * 0.3 + 0.7;
          ctx.fillStyle = `rgba(232, 207, 158, ${Math.max(0, p.alpha * twinkle)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();

          // Subtle diamond glint cross for brighter sparkles
          if (p.alpha * twinkle > 0.3) {
            ctx.strokeStyle = `rgba(255, 245, 230, ${(p.alpha * twinkle * 0.5).toFixed(2)})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(p.x - p.size * 2, p.y);
            ctx.lineTo(p.x + p.size * 2, p.y);
            ctx.moveTo(p.x, p.y - p.size * 2);
            ctx.lineTo(p.x, p.y + p.size * 2);
            ctx.stroke();
          }
        } else {
          // Soft billowing volumetric smoke puff
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
          grad.addColorStop(0, `${tint} ${p.alpha})`);
          grad.addColorStop(0.45, `${tint} ${p.alpha * 0.5})`);
          grad.addColorStop(1, `${tint} 0)`);

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [tint, particleCount]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 ${className}`}
      aria-hidden="true"
    />
  );
};
