import React from 'react';
import { Link } from 'react-router-dom';

const EMAIL = 'kohma0714.t@gmail.com';
const GITHUB = 'https://github.com/kohma0714t-arch';

export const Footer: React.FC = () => (
  <footer id="contact" className="mt-24 border-t-4 border-cream bg-night">
    <div className="wrap py-16 sm:py-24 text-center">
      <p className="px-label text-pink mb-6">GAME OVER?</p>
      <h2 className="px-title blink text-[clamp(1.75rem,7vw,4rem)] text-coin">CONTINUE?</h2>
      <p className="mt-8 font-dot text-lg text-cream">ご連絡・ご相談はこちらから</p>

      <div className="mt-10 flex flex-col items-center justify-center gap-5 sm:flex-row">
        <a href={`mailto:${EMAIL}`} className="px-btn">
          &#9654; MAIL
        </a>
        <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="px-btn px-btn-ghost">
          &#9654; GITHUB
        </a>
      </div>
      <p className="mt-6 font-mono text-xs text-muted break-all">{EMAIL}</p>

      <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t-4 border-dotted border-panel2 pt-6 sm:flex-row">
        <p className="px-label text-muted">&copy; 2026 KOMA</p>
        <div className="flex gap-6">
          <Link to="/works" className="px-label hover:text-coin transition-colors">WORKS</Link>
          <Link to="/about" className="px-label hover:text-coin transition-colors">ABOUT</Link>
        </div>
      </div>
    </div>
  </footer>
);
