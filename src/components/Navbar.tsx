import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import { Gamepad2 } from 'lucide-react';
import { SPRING_BOUNCE } from './MotionPrimitives';

interface NavbarProps {
  onOpenGame: () => void;
}

const navItems = [
  { label: 'Works', to: '/works' },
  { label: 'About me', to: '/about' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenGame }) => {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-ink/15 bg-paper/90 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link to="/" className="group inline-flex items-baseline gap-0.5 font-display text-xl font-bold tracking-tight text-ink">
          <span>koma</span>
          <motion.span
            className="inline-block h-2 w-2 rounded-full bg-cobalt"
            whileHover={{ y: -4, scale: 1.3 }}
            transition={SPRING_BOUNCE}
          />
        </Link>

        <nav className="flex items-center gap-4 sm:gap-8">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative whitespace-nowrap py-1 text-sm font-medium transition-colors hover:text-cobalt ${isActive ? 'text-cobalt' : 'text-ink'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={SPRING_BOUNCE}
                      className="absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-cobalt"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="whitespace-nowrap py-1 text-sm font-medium text-ink transition-colors hover:text-cobalt"
          >
            Contact
          </a>

          <motion.button
            type="button"
            onClick={onOpenGame}
            aria-label="息抜きミニゲームを開く"
            title="息抜きに遊ぶ"
            whileHover={{ rotate: -12, scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            transition={SPRING_BOUNCE}
            className="flex h-8 w-8 items-center justify-center rounded-full text-muted transition-colors hover:bg-ink/5 hover:text-cobalt cursor-pointer"
          >
            <Gamepad2 size={16} />
          </motion.button>
        </nav>
      </div>

      {/* Scroll progress indicator */}
      {!reduce && (
        <motion.div
          aria-hidden
          className="h-[2px] w-full origin-left bg-cobalt"
          style={{ scaleX: smoothProgress }}
        />
      )}
    </header>
  );
};
