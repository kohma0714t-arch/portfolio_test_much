import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { worksData } from '../data/worksData';
import { WorkShowcaseRow } from '../components/WorkShowcaseRow';
import { SPRING_BOUNCE } from '../components/MotionPrimitives';

const CATEGORIES = ['すべて', 'Mobile App', 'Web', 'Game'] as const;
type FilterCategory = (typeof CATEGORIES)[number];

export const WorksPage: React.FC = () => {
  const [filter, setFilter] = useState<FilterCategory>('すべて');

  const filteredWorks =
    filter === 'すべて'
      ? worksData
      : worksData.filter((w) => w.category === filter);

  return (
    <section className="wrap pt-12 sm:pt-20">
      <div className="border-b border-ink/15 pb-8 sm:pb-10">
        <h1 className="h-1-craft text-ink">Works</h1>
        <p className="mt-4 max-w-[58ch] text-base text-muted">
          これまでに個人開発やハッカソンで制作したモバイルアプリ・Webサービス・ゲームの一覧です。カテゴリから絞り込めます。
        </p>

        {/* Spring filter pills */}
        <div
          role="tablist"
          aria-label="作品カテゴリの絞り込み"
          className="mt-8 inline-flex flex-wrap gap-2 rounded-full border-2 border-ink bg-surface p-1.5 shadow-craft"
        >
          {CATEGORIES.map((category) => {
            const active = filter === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setFilter(category)}
                className={`relative rounded-full px-4 py-1.5 text-sm font-bold transition-colors cursor-pointer ${
                  active ? 'text-surface' : 'text-ink hover:text-cobalt'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="works-filter-pill"
                    transition={SPRING_BOUNCE}
                    className="absolute inset-0 rounded-full bg-cobalt"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22 }}
        >
          {filteredWorks.map((work, index) => (
            <WorkShowcaseRow key={work.id} work={work} index={index} />
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
};
