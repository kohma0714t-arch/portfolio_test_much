import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { WorkItem } from '../types/portfolio';
import { SPRING_BOUNCE } from './MotionPrimitives';

interface WorkShowcaseRowProps {
  work: WorkItem;
  index: number;
}

export const WorkShowcaseRow: React.FC<WorkShowcaseRowProps> = ({ work, index }) => {
  const image = work.screenshotImage ?? work.iconImage;
  const reverse = index % 2 === 1;

  return (
    <article className="grid grid-cols-1 items-center gap-8 border-b border-ink/15 py-12 sm:py-16 lg:grid-cols-12 lg:gap-12">
      {/* Visual (Toy surface) */}
      <div className={`lg:col-span-7 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}>
        <Link to={`/works/${work.id}`} className="group block focus:outline-none">
          <motion.div
            whileHover={{ y: -4, rotate: reverse ? 0.6 : -0.6 }}
            whileTap={{ y: 2, scale: 0.99 }}
            transition={SPRING_BOUNCE}
            className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-2xl border-2 border-ink bg-surface p-6 sm:p-8 shadow-craft-lg group-focus-visible:ring-2 group-focus-visible:ring-cobalt"
          >
            {image ? (
              <img
                src={image}
                alt={work.title}
                loading="lazy"
                className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
              />
            ) : (
              <div className="flex flex-col items-center justify-center text-center gap-3 p-6">
                <div className="flex gap-2">
                  <span className="h-5 w-5 rounded-full border-2 border-ink bg-paper" />
                  <span className="h-5 w-5 rounded-full border-2 border-ink bg-cobalt" />
                  <span className="h-5 w-5 rounded-full border-2 border-ink bg-tangerine" />
                </div>
                <p className="font-display text-2xl font-bold text-ink">{work.title}</p>
                <p className="text-sm text-muted">Web デザインシステム / 設計記録</p>
              </div>
            )}

            <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink bg-paper text-ink transition-colors group-hover:bg-cobalt group-hover:text-surface">
              <ArrowUpRight size={18} />
            </span>
          </motion.div>
        </Link>
      </div>

      {/* Copy (Calm paper surface) */}
      <div className={`lg:col-span-5 ${reverse ? 'lg:order-1' : 'lg:order-2'}`}>
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="inline-block rounded-full border-2 border-ink bg-paper px-3 py-0.5 text-xs font-bold text-ink">
            {work.category}
          </span>
          {work.period && <span className="text-xs text-muted">{work.period}</span>}
        </div>

        <Link to={`/works/${work.id}`} className="group inline-block">
          <h3 className="h-2-craft text-ink group-hover:text-cobalt transition-colors">
            {work.title}
          </h3>
        </Link>

        <p className="mt-2 font-medium text-ink/90">{work.subtitle}</p>
        <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-muted">
          {work.description}
        </p>

        <ul className="mt-6 flex flex-wrap gap-2">
          {work.techStack.slice(0, 5).map((tech) => (
            <li
              key={tech}
              className="rounded-lg border border-ink/25 bg-surface px-2.5 py-1 text-[13px] font-medium text-ink/80"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-7">
          <motion.div
            className="inline-block"
            whileHover={{ y: -2 }}
            whileTap={{ y: 2, scale: 0.96 }}
            transition={SPRING_BOUNCE}
          >
            <Link to={`/works/${work.id}`} className="toy-btn-secondary">
              <span>詳細を見る</span>
              <ArrowUpRight size={16} />
            </Link>
          </motion.div>
        </div>
      </div>
    </article>
  );
};
