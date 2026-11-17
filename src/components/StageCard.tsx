import React from 'react';
import { Link } from 'react-router-dom';
import { WorkItem } from '../types/portfolio';
import { Reveal } from './Reveal';

const StageCard: React.FC<{ work: WorkItem; index: number }> = ({ work, index }) => {
  const image = work.screenshotImage ?? work.iconImage;
  const level = Math.min(5, Math.max(1, work.techStack.length));
  const locked = work.status === 'coming-soon';

  return (
    <Reveal delay={index * 0.06}>
      <Link
        to={`/works/${work.id}`}
        data-stage
        className="group px-box relative grid grid-cols-1 gap-6 p-5 transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-coin focus-visible:border-coin sm:grid-cols-12 sm:p-7"
        style={{ boxShadow: undefined }}
      >
        <span className="absolute right-4 top-4 px-label text-coin opacity-0 blink group-hover:opacity-100 group-focus-visible:opacity-100">
          &#9654; START
        </span>

        <div className="sm:col-span-7">
          <p className="px-label text-cyan">
            STAGE 1-{index + 1} <span className="text-muted">/ {work.category}</span>
            {locked && <span className="ml-3 text-pink">LOCKED</span>}
          </p>
          <h3 className="px-title mt-4 text-[clamp(1.1rem,4.5vw,2rem)] group-hover:text-coin transition-colors">
            {work.title}
          </h3>
          <p className="mt-4 font-dot text-lg text-cream/90">{work.subtitle}</p>

          <div className="mt-5 flex items-center gap-3">
            <span className="px-label text-muted">LEVEL</span>
            <span className="px-label tracking-widest text-coin" aria-label={`難易度 ${level} / 5`}>
              {'\u2605'.repeat(level)}
              <span className="text-panel2">{'\u2605'.repeat(5 - level)}</span>
            </span>
          </div>

          <ul className="mt-5 flex flex-wrap gap-2">
            {work.techStack.slice(0, 5).map((t) => (
              <li key={t} className="border-2 border-muted px-2 py-0.5 font-mono text-[11px] text-muted group-hover:border-cyan group-hover:text-cyan transition-colors">
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="sm:col-span-5">
          <div className="flex aspect-[4/3] items-center justify-center overflow-hidden border-4 border-night bg-night">
            {image && (
              <img
                src={image}
                alt={work.title}
                loading="lazy"
                className="h-full w-full object-contain p-4 transition-transform duration-300 group-hover:scale-105"
              />
            )}
          </div>
        </div>
      </Link>
    </Reveal>
  );
};

export const StageList: React.FC<{ works: WorkItem[] }> = ({ works }) => {
  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    const items = Array.from(e.currentTarget.querySelectorAll<HTMLAnchorElement>('a[data-stage]'));
    const i = items.findIndex((el) => el === document.activeElement);
    if (i < 0) return;
    const next = items[i + (e.key === 'ArrowDown' ? 1 : -1)];
    if (next) {
      e.preventDefault();
      next.focus();
    }
  };

  return (
    <div className="flex flex-col gap-8" onKeyDown={onKeyDown}>
      {works.map((w, i) => (
        <StageCard key={w.id} work={w} index={i} />
      ))}
      <p className="px-label text-muted text-center">&uarr; &darr; : SELECT / ENTER : START</p>
    </div>
  );
};

