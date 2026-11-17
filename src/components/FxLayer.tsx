import React, { useEffect, useRef, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  g: number;
  life: number;
  color: string;
  size: number;
}

const COLORS = ['#FFD93B', '#3DE8FF', '#FF4D8D', '#5CFF7A', '#F4F1DE'];
const KONAMI = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a'];

export const FxLayer: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starRef = useRef<HTMLDivElement>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const star = starRef.current;
    if (!canvas || !star) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(pointer: fine)').matches;
    const particles: Particle[] = [];
    let raf = 0;
    let starRaf = 0;
    const mouse = { x: -100, y: -100 };
    const starPos = { x: -100, y: -100 };
    let buffer: string[] = [];
    let toastTimer = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.vy += p.g;
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 1;
        if (p.life <= 0 || p.y > canvas.height + 20) {
          particles.splice(i, 1);
          continue;
        }
        ctx.fillStyle = p.color;
        ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
      }
      raf = particles.length ? requestAnimationFrame(tick) : 0;
      if (!particles.length) ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
    const start = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const burst = (x: number, y: number, n: number) => {
      for (let i = 0; i < n; i++) {
        const a = (Math.PI * 2 * i) / n + Math.random() * 0.5;
        const s = 2 + Math.random() * 3.5;
        particles.push({
          x, y,
          vx: Math.cos(a) * s,
          vy: Math.sin(a) * s - 1.5,
          g: 0.18,
          life: 28 + Math.random() * 16,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          size: 4 + Math.floor(Math.random() * 2) * 2,
        });
      }
      start();
    };

    const confetti = () => {
      for (let i = 0; i < 140; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: -10 - Math.random() * 200,
          vx: (Math.random() - 0.5) * 2,
          vy: 2 + Math.random() * 3,
          g: 0.05,
          life: 220,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          size: 6 + Math.floor(Math.random() * 2) * 2,
        });
      }
      start();
    };

    const showToast = (msg: string) => {
      setToast(msg);
      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => setToast(null), 3200);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!reduce) burst(e.clientX, e.clientY, 12);
    };

    const starTick = () => {
      starPos.x += (mouse.x - starPos.x) * 0.2;
      starPos.y += (mouse.y - starPos.y) * 0.2;
      star.style.transform = `translate(${Math.round(starPos.x / 4) * 4 + 12}px, ${Math.round(starPos.y / 4) * 4 + 12}px)`;
      const moving = Math.abs(mouse.x - starPos.x) + Math.abs(mouse.y - starPos.y) > 0.8;
      starRaf = moving ? requestAnimationFrame(starTick) : 0;
    };
    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      star.style.opacity = '1';
      if (!starRaf) starRaf = requestAnimationFrame(starTick);
    };

    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) return;
      buffer.push(e.key.toLowerCase());
      buffer = buffer.slice(-KONAMI.length);
      if (buffer.length === KONAMI.length && buffer.every((k, i) => k === KONAMI[i])) {
        buffer = [];
        const root = document.documentElement;
        const on = root.dataset.cheat !== 'on';
        if (on) root.dataset.cheat = 'on';
        else delete root.dataset.cheat;
        showToast(on ? 'CHEAT MODE ON : INVINCIBLE!' : 'CHEAT MODE OFF');
        if (on) confetti();
      }
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKey);
    if (fine && !reduce) window.addEventListener('mousemove', onMove);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
      cancelAnimationFrame(starRaf);
      window.clearTimeout(toastTimer);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-[85]" aria-hidden />
      <div
        ref={starRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[86] h-1 w-1 opacity-0 text-coin"
        style={{
          background: 'currentColor',
          boxShadow: '0 -4px currentColor, 0 4px currentColor, -4px 0 currentColor, 4px 0 currentColor',
        }}
      />
      {toast && (
        <div role="status" className="px-box-y px-label fixed bottom-8 left-1/2 z-[90] -translate-x-1/2 px-5 py-4 text-coin blink-once">
          {toast}
        </div>
      )}
    </>
  );
};

