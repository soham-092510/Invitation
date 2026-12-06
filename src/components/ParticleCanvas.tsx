import React, { useEffect, useImperativeHandle, useRef } from 'react';

export interface ParticleCanvasHandle {
  triggerEntranceBurst: () => void;
  triggerOpeningOrbsBurst: () => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  kind: 'orb' | 'gold' | 'petal';
  orbTone?: 'white' | 'ivory' | 'champagne';
  angle: number;
  spin: number;
  swayPhase: number;
}

/**
 * Renders both gentle ambient petals/gold motes AND celebratory 3D glossy
 * White, Soft Ivory & Champagne-Gold spheres rising upward (inspired by Image 5,
 * matched 100% to our White & Antique Gold palette).
 */
export const ParticleCanvas = React.forwardRef<
  ParticleCanvasHandle,
  { active: boolean }
>(({ active }, ref) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const risingOrbsRef = useRef<Particle[]>([]);

  const spawnRisingOrbs = (count: number) => {
    const canvas = canvasRef.current;
    const w = canvas?.clientWidth || window.innerWidth;
    const h = canvas?.clientHeight || window.innerHeight;
    const tones: Array<'white' | 'ivory' | 'champagne'> = [
      'white',
      'ivory',
      'champagne',
    ];

    for (let i = 0; i < count; i++) {
      risingOrbsRef.current.push({
        x: w * (0.08 + Math.random() * 0.84),
        y: h * (0.65 + Math.random() * 0.55),
        vx: (Math.random() - 0.5) * 0.55,
        vy: -(1.35 + Math.random() * 2.1),
        size: 6 + Math.random() * 10,
        alpha: 0.72 + Math.random() * 0.25,
        kind: 'orb',
        orbTone: tones[i % tones.length],
        angle: 0,
        spin: 0,
        swayPhase: Math.random() * Math.PI * 2,
      });
    }
  };

  useImperativeHandle(ref, () => ({
    triggerOpeningOrbsBurst: () => {
      const isMobile = window.innerWidth < 640;
      spawnRisingOrbs(isMobile ? 28 : 44);
    },
    triggerEntranceBurst: () => {
      const isMobile = window.innerWidth < 640;
      spawnRisingOrbs(isMobile ? 16 : 26);
    },
  }));

  useEffect(() => {
    if (!active) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const seedAmbientParticles = () => {
      const isMobile = window.innerWidth < 640;
      const count = isMobile ? 22 : 38;
      const tones: Array<'white' | 'ivory' | 'champagne'> = [
        'white',
        'ivory',
        'champagne',
      ];
      const list: Particle[] = [];

      for (let i = 0; i < count; i++) {
        const isAmbientOrb = i % 4 === 0;
        list.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.24,
          vy: isAmbientOrb ? -(0.35 + Math.random() * 0.45) : 0.26 + Math.random() * 0.4,
          size: isAmbientOrb
            ? 4.5 + Math.random() * 5.5
            : i % 3 === 0
            ? 5 + Math.random() * 4.5
            : 1.7 + Math.random() * 2.2,
          alpha: isAmbientOrb ? 0.38 + Math.random() * 0.3 : 0.25 + Math.random() * 0.42,
          kind: isAmbientOrb ? 'orb' : i % 3 === 0 ? 'petal' : 'gold',
          orbTone: tones[i % tones.length],
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.018,
          swayPhase: Math.random() * Math.PI * 2,
        });
      }
      particlesRef.current = list;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (particlesRef.current.length === 0) {
        seedAmbientParticles();
      }
    };

    resize();
    window.addEventListener('resize', resize);

    const drawGlossyOrb = (p: Particle) => {
      const grad = ctx.createRadialGradient(
        -p.size * 0.3,
        -p.size * 0.32,
        p.size * 0.1,
        0,
        0,
        p.size
      );

      if (p.orbTone === 'champagne') {
        grad.addColorStop(0, `rgba(255, 255, 255, ${p.alpha})`);
        grad.addColorStop(0.45, `rgba(245, 235, 212, ${p.alpha * 0.92})`);
        grad.addColorStop(1, `rgba(198, 161, 91, ${p.alpha * 0.65})`);
      } else if (p.orbTone === 'ivory') {
        grad.addColorStop(0, `rgba(255, 255, 255, ${p.alpha})`);
        grad.addColorStop(0.55, `rgba(255, 252, 247, ${p.alpha * 0.9})`);
        grad.addColorStop(1, `rgba(232, 213, 163, ${p.alpha * 0.68})`);
      } else {
        grad.addColorStop(0, `rgba(255, 255, 255, ${p.alpha})`);
        grad.addColorStop(0.6, `rgba(250, 246, 238, ${p.alpha * 0.88})`);
        grad.addColorStop(1, `rgba(218, 201, 168, ${p.alpha * 0.52})`);
      }

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, p.size, 0, Math.PI * 2);
      ctx.fill();
    };

    let tick = 0;
    const render = () => {
      if (document.hidden) {
        rafId = window.requestAnimationFrame(render);
        return;
      }

      tick += 0.016;
      ctx.clearRect(0, 0, width, height);

      // 1. Ambient continuous particles (rising subtle orbs, falling white petals, gold motes)
      const list = particlesRef.current;
      for (let i = 0; i < list.length; i++) {
        const p = list[i];
        p.x += p.vx + Math.sin(tick + p.swayPhase) * 0.24;
        p.y += p.vy;
        p.angle += p.spin;

        if (p.vy < 0 && p.y < -24) {
          p.y = height + 20;
          p.x = Math.random() * width;
        } else if (p.vy > 0 && p.y > height + 20) {
          p.y = -18;
          p.x = Math.random() * width;
        }
        if (p.x > width + 20) p.x = -16;
        if (p.x < -20) p.x = width + 16;

        ctx.save();
        ctx.translate(p.x, p.y);
        if (p.kind === 'orb') {
          drawGlossyOrb(p);
        } else if (p.kind === 'gold') {
          const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size * 2.3);
          glow.addColorStop(0, `rgba(232, 213, 163, ${p.alpha})`);
          glow.addColorStop(0.5, `rgba(198, 161, 91, ${p.alpha * 0.45})`);
          glow.addColorStop(1, 'rgba(198, 161, 91, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 2.3, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.rotate(p.angle);
          ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(0.85, p.alpha + 0.2)})`;
          ctx.strokeStyle = `rgba(198, 161, 91, ${p.alpha * 0.5})`;
          ctx.lineWidth = 0.65;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 0.65, p.size, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
        ctx.restore();
      }

      // 2. Celebratory rising pearl/ivory/gold spheres burst (on door open & scroll explore)
      const bursts = risingOrbsRef.current;
      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        b.x += b.vx + Math.sin(tick * 1.4 + b.swayPhase) * 0.45;
        b.y += b.vy;
        if (b.y < height * 0.22) {
          b.alpha -= 0.012;
        }
        if (b.alpha <= 0.02 || b.y < -30) {
          bursts.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.translate(b.x, b.y);
        drawGlossyOrb(b);
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="particle-canvas-layer"
    />
  );
});

ParticleCanvas.displayName = 'ParticleCanvas';
