import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface Props {
  text: string;
  speed?: number;
  className?: string;
}

export const Typewriter: React.FC<Props> = ({ text, speed = 38, className }) => {
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? text.length : 0);

  useEffect(() => {
    if (reduce) {
      setN(text.length);
      return;
    }
    setN(0);
    const id = setInterval(() => {
      setN((v) => {
        if (v >= text.length) {
          clearInterval(id);
          return v;
        }
        return v + 1;
      });
    }, speed);
    return () => clearInterval(id);
  }, [text, speed, reduce]);

  return (
    <span className={className}>
      {text.slice(0, n)}
      <span className="blink text-coin">{n < text.length ? '\u258C' : '\u25BC'}</span>
    </span>
  );
};

