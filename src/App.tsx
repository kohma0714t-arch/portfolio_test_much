import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { PageTransition } from './components/PageTransition';
import { BootScreen } from './components/BootScreen';
import { FxLayer } from './components/FxLayer';
import { HomePage } from './pages/HomePage';
import { WorksPage } from './pages/WorksPage';
import { WorkDetailPage } from './pages/WorkDetailPage';
import { AboutPage } from './pages/AboutPage';

const WIPE_COLUMNS = 10;

const Wipe: React.FC<{ id: string }> = ({ id }) => (
  <div key={id} className="pointer-events-none fixed inset-0 z-[80] flex" aria-hidden>
    {Array.from({ length: WIPE_COLUMNS }).map((_, i) => (
      <motion.div
        key={i}
        className="flex-1 bg-coin"
        style={{ originY: i % 2 === 0 ? 0 : 1 }}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: [0, 1, 1, 0] }}
        transition={{ duration: 0.7, times: [0, 0.4, 0.55, 1], delay: i * 0.015, ease: 'linear' }}
      />
    ))}
  </div>
);

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();
  const reduce = useReducedMotion();
  const first = React.useRef(true);
  const showWipe = !first.current && !reduce;
  React.useEffect(() => {
    first.current = false;
  }, [location.pathname]);

  return (
    <>
      {showWipe && <Wipe id={location.pathname} />}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageTransition><HomePage /></PageTransition>} />
          <Route path="/works" element={<PageTransition><WorksPage /></PageTransition>} />
          <Route path="/works/:id" element={<PageTransition><WorkDetailPage /></PageTransition>} />
          <Route path="/about" element={<PageTransition><AboutPage /></PageTransition>} />
          <Route path="/skills" element={<Navigate to="/about" replace />} />
          <Route path="/achievements" element={<Navigate to="/about" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
    </>
  );
};

const bootNeeded = () => {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return sessionStorage.getItem('koma_boot') !== '1';
  } catch {
    return false;
  }
};

const readCrt = () => {
  try {
    return localStorage.getItem('koma_crt') !== 'off';
  } catch {
    return true;
  }
};

export const App: React.FC = () => {
  const [booting, setBooting] = React.useState(bootNeeded);
  const [crt, setCrt] = React.useState(readCrt);

  const finishBoot = React.useCallback(() => {
    try {
      sessionStorage.setItem('koma_boot', '1');
    } catch {
      /* ignore */
    }
    setBooting(false);
  }, []);

  const toggleCrt = () =>
    setCrt((v) => {
      try {
        localStorage.setItem('koma_crt', v ? 'off' : 'on');
      } catch {
        /* ignore */
      }
      return !v;
    });

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <AnimatePresence>{booting && <BootScreen key="boot" onDone={finishBoot} />}</AnimatePresence>
      <div className="min-h-screen text-cream">
        <Navbar crt={crt} onToggleCrt={toggleCrt} />
        <div className="pt-14">
          <AnimatedRoutes />
        </div>
        <Footer />
      </div>
      <FxLayer />
      {crt && <div className="scanlines pointer-events-none fixed inset-0 z-[95]" aria-hidden />}
    </BrowserRouter>
  );
};

export default App;
