import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { WorkItem } from '../types/portfolio';
import { Reveal } from './Reveal';

export const WorkRow: React.FC<{ work: WorkItem }> = ({ work }) => {
  const image = work.screenshotImage ?? work.iconImage;
  return (
    <Reveal>
      <Link
        to={`/works/${work.id}`}
        className="group grid grid-cols-12 gap-x-6 gap-y-6 border-t border-line py-10 sm:py-14 items-center"
      >
        <span className="col-span-2 sm:col-span-1 font-mono text-sm text-mute group-hover:text-accent transition-colors">
          {work.projectNumber}
        </span>

        <div className="col-span-10 sm:col-span-6">
          <p className="label mb-3">
            {work.category}
            {work.status === 'coming-soon' && ' / Coming soon'}
          </p>
          <motion.h3
            className="h-display text-4xl sm:text-6xl group-hover:text-accent transition-colors duration-300"
            whileHover={{ x: 12 }}
            transition={{ type: 'spring', stiffness: 300, damping: 24 }}
          >
            {work.title}
          </motion.h3>
          <p className="mt-4 text-sm sm:text-base text-mute">{work.subtitle}</p>
          <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-mute">
            {work.techStack.slice(0, 4).map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>

        <div className="col-span-12 sm:col-span-5 relative">
          <div className="aspect-[4/3] overflow-hidden bg-line/60 flex items-center justify-center">
            {image && (
              <img
                src={image}
                alt={`${work.title}`}
                loading="lazy"
                className="h-full w-full object-contain p-6 transition-transform duration-700 ease-out group-hover:scale-105"
              />
            )}
          </div>
          <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center bg-ink text-paper opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 group-hover:bg-accent">
            <ArrowUpRight size={18} />
          </span>
        </div>
      </Link>
    </Reveal>
  );
};

