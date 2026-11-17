import React from 'react';
import { motion } from 'framer-motion';

export const stepEase = (t: number) => Math.floor(t * 6) / 6;

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export const Reveal: React.FC<RevealProps> = ({ children, delay = 0, className }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-40px' }}
    transition={{ duration: 0.5, delay, ease: stepEase }}
  >
    {children}
  </motion.div>
);
