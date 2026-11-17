import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const EMAIL = 'kohma0714.t@gmail.com';
const GITHUB = 'https://github.com/kohma0714t-arch';

export const Footer: React.FC = () => (
  <footer id="contact" className="border-t border-ink mt-24 sm:mt-40">
    <div className="wrap py-20 sm:py-28">
      <p className="label mb-6">Contact</p>
      <a
        href={`mailto:${EMAIL}`}
        className="group inline-flex items-start gap-3 h-display text-[clamp(1.75rem,6.5vw,5rem)] break-all hover:text-accent transition-colors"
      >
        {EMAIL}
        <ArrowUpRight className="mt-2 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" size={36} />
      </a>
      <p className="mt-6 max-w-xl text-sm text-mute">
        制作のご相談、フィードバック、学生エンジニア同士の交流など、お気軽にご連絡ください。
      </p>

      <div className="mt-20 flex flex-col gap-6 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="label">&copy; 2026 koma</p>
        <div className="flex gap-8 font-mono text-xs uppercase tracking-[0.16em]">
          <Link to="/works" className="hover:text-accent transition-colors">Works</Link>
          <Link to="/about" className="hover:text-accent transition-colors">About</Link>
          <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
            GitHub
          </a>
        </div>
      </div>
    </div>
  </footer>
);

