import React from 'react';
import { motion } from 'framer-motion';
import { stepEase } from './Reveal';

export const PageTransition: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <motion.main
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.28, ease: stepEase }}
  >
    {children}
  </motion.main>
);
