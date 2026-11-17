import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface Props {
  onDone: () => void;
}

export const BootScreen: React.FC<Props> = ({ onDone }) => {
  const [phase, setPhase] = useState<'title' | 'loading'>('title');
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onDone();
        return;
      }
      setPhase('loading');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onDone]);

  useEffect(() => {
    if (phase !== 'loading') return;
    const id = setInterval(() => {
      setPct((p) => Math.min(100, p + Math.random() * 16 + 6));
    }, 110);
    return () => clearInterval(id);
  }, [phase]);

  useEffect(() => {
    if (pct < 100) return;
    const t = setTimeout(onDone, 350);
    return () => clearTimeout(t);
  }, [pct, onDone]);

  const cells = Math.floor(pct / 5);
  const message = pct < 40 ? 'LOADING PORTFOLIO DATA...' : pct < 80 ? 'LOADING STAGES...' : pct < 100 ? 'WARMING UP...' : 'READY!';

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-night px-6 text-center"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: (t: number) => Math.floor(t * 5) / 5 }}
      onPointerDown={() => setPhase('loading')}
    >
      <p className="px-label text-cyan mb-8">KOMA ENTERTAINMENT SYSTEM</p>
      <h1 className="px-title text-[clamp(1.75rem,8vw,4.5rem)] text-coin">
        KOMA&apos;S
        <br />
        PORTFOLIO
      </h1>

      {phase === 'title' ? (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setPhase('loading');
          }}
          className="px-label blink mt-14 text-cream text-[12px] sm:text-sm"
        >
          PRESS START
        </button>
      ) : (
        <div className="mt-14 w-full max-w-md">
          <p className="px-label text-cream mb-4">{message}</p>
          <div className="flex gap-1 border-4 border-cream p-1" aria-hidden>
            {Array.from({ length: 20 }).map((_, i) => (
              <span key={i} className={`h-4 flex-1 ${i < cells ? 'bg-lime' : 'bg-panel2'}`} />
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onDone();
        }}
        className="px-label absolute bottom-6 right-6 text-muted hover:text-coin transition-colors"
      >
        SKIP &gt;&gt; (ESC)
      </button>
    </motion.div>
  );
};

