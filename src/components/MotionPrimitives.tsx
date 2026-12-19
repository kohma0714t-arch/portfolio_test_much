import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const SPRING_BOUNCE = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 20,
  mass: 0.8,
};

export const SPRING_SOFT = {
  type: 'spring' as const,
  stiffness: 260,
  damping: 24,
};

export const PageTransition: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const reduce = useReducedMotion();

  return (
    <motion.main
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
      transition={reduce ? { duration: 0.15 } : { duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
    >
      {!reduce && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed inset-x-0 top-[67px] z-40 h-[3px] origin-left bg-cobalt"
          initial={{ scaleX: 0, opacity: 1 }}
          animate={{ scaleX: [0, 1, 1], opacity: [1, 1, 0] }}
          transition={{ duration: 0.55, times: [0, 0.65, 1], ease: 'easeInOut' }}
        />
      )}
      {children}
    </motion.main>
  );
};

interface ToyButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
}

export const ToyButton: React.FC<ToyButtonProps> = ({
  variant = 'primary',
  className = '',
  children,
  ...rest
}) => (
  <motion.button
    whileHover={{ y: -2, scale: 1.02 }}
    whileTap={{ y: 2, scale: 0.96 }}
    transition={SPRING_BOUNCE}
    className={`${variant === 'primary' ? 'toy-btn-primary' : 'toy-btn-secondary'} ${className}`}
    {...(rest as any)}
  >
    {children}
  </motion.button>
);
