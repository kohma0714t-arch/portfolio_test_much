import React from 'react';
import { Link, NavLink } from 'react-router-dom';

const links = [
  { label: 'Works', to: '/works' },
  { label: 'About', to: '/about' },
];

export const Navbar: React.FC = () => (
  <header className="fixed inset-x-0 top-0 z-50 bg-paper/85 backdrop-blur border-b border-line">
    <div className="wrap flex h-16 items-center justify-between">
      <Link to="/" className="font-display text-xl font-semibold tracking-tight">
        koma<span className="text-accent">.</span>
      </Link>
      <nav className="flex items-center gap-7 sm:gap-10">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            className={({ isActive }) =>
              `font-mono text-xs uppercase tracking-[0.16em] transition-colors hover:text-accent ${
                isActive ? 'text-accent' : 'text-ink'
              }`
            }
          >
            {l.label}
          </NavLink>
        ))}
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="font-mono text-xs uppercase tracking-[0.16em] transition-colors hover:text-accent"
        >
          Contact
        </a>
      </nav>
    </div>
  </header>
);

