import React, { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

interface Props {
  crt: boolean;
  onToggleCrt: () => void;
}

const readHi = () => {
  try {
    return parseInt(localStorage.getItem('koma_hi') ?? '0', 10) || 0;
  } catch {
    return 0;
  }
};

export const Navbar: React.FC<Props> = ({ crt, onToggleCrt }) => {
  const [hi, setHi] = useState(readHi);

  useEffect(() => {
    const onHi = (e: Event) => setHi((e as CustomEvent<number>).detail);
    window.addEventListener('koma-hiscore', onHi);
    return () => window.removeEventListener('koma-hiscore', onHi);
  }, []);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `px-label whitespace-nowrap transition-colors hover:text-coin ${isActive ? 'text-coin' : 'text-cream'}`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b-4 border-cream bg-night">
      <div className="mx-auto flex h-14 max-w-[1100px] items-center justify-between gap-3 px-3 sm:px-8">
        <Link to="/" className="px-label text-coin whitespace-nowrap text-[11px] sm:text-xs">
          1UP KOMA
        </Link>

        <span className="px-label hidden text-cyan md:block">
          HI {String(hi).padStart(5, '0')}
        </span>

        <nav className="flex items-center gap-3 sm:gap-6">
          {([['WORKS', '/works'], ['ABOUT', '/about']] as const).map(([label, to]) => (
            <NavLink key={to} to={to} className={linkClass}>
              {({ isActive }) => (
                <>
                  <span className={isActive ? 'blink' : 'invisible'}>&#9654;</span>
                  {label}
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
            className="px-label whitespace-nowrap hover:text-coin transition-colors"
          >
            CONTACT
          </a>
          <button
            type="button"
            onClick={onToggleCrt}
            aria-pressed={crt}
            title="CRTエフェクトの切り替え"
            className={`px-label border-2 px-2 py-1 transition-colors ${
              crt ? 'border-lime text-lime' : 'border-muted text-muted'
            }`}
          >
            CRT
          </button>
        </nav>
      </div>
    </header>
  );
};
