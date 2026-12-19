import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion, PanInfo } from 'framer-motion';
import { Layers, ArrowUpRight } from 'lucide-react';
import { worksData } from '../data/worksData';
import { SPRING_BOUNCE, SPRING_SOFT } from './MotionPrimitives';

const STACK_WORKS = worksData.filter((w) => Boolean(w.screenshotImage)).slice(0, 3);

export const HeroCardStack: React.FC = () => {
  const [order, setOrder] = useState<number[]>([0, 1, 2]);
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const fanAnglePos = useTransform(scrollY, [0, 500], [0, reduce ? 0 : 6]);
  const fanAngleNeg = useTransform(scrollY, [0, 500], [0, reduce ? 0 : -5]);
  const fanOffsetPos = useTransform(scrollY, [0, 500], [0, reduce ? 0 : 16]);
  const fanOffsetNeg = useTransform(scrollY, [0, 500], [0, reduce ? 0 : -12]);

  const cycleCard = () => {
    setOrder((prev) => {
      const [first, ...rest] = prev;
      return [...rest, first];
    });
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 65 || Math.abs(info.velocity.x) > 400) {
      cycleCard();
    }
  };

  const currentWork = STACK_WORKS[order[0]];

  return (
    <div className="relative mx-auto w-full max-w-[400px] select-none pt-4 pb-8">
      <div className="relative h-[400px] sm:h-[430px]">
        {order.map((workIndex, stackPos) => {
          const work = STACK_WORKS[workIndex];
          const isFront = stackPos === 0;
          const baseRotate = stackPos === 0 ? 0 : stackPos === 1 ? 4 : -4;
          const baseY = stackPos * 10;
          const baseScale = 1 - stackPos * 0.045;
          const outerStyle =
            stackPos === 1
              ? { zIndex: STACK_WORKS.length - stackPos, rotate: fanAnglePos, x: fanOffsetPos }
              : stackPos === 2
              ? { zIndex: STACK_WORKS.length - stackPos, rotate: fanAngleNeg, x: fanOffsetNeg }
              : { zIndex: STACK_WORKS.length - stackPos };

          return (
            <motion.div
              key={work.id}
              style={outerStyle}
              className={`absolute inset-x-0 top-0 ${isFront ? '' : 'pointer-events-none'}`}
            >
              <motion.div
                initial={false}
                animate={{
                  scale: baseScale,
                  y: baseY,
                  rotate: baseRotate,
                  opacity: 1,
                }}
                transition={SPRING_SOFT}
                drag={isFront && !reduce ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.45}
                onDragEnd={isFront ? handleDragEnd : undefined}
                whileDrag={{ scale: 1.02, rotate: -3 }}
                whileHover={isFront ? { y: -4 } : undefined}
                onClick={isFront ? cycleCard : undefined}
                className={`rounded-2xl border-2 border-ink bg-surface p-5 shadow-craft-lg ${
                  isFront ? 'cursor-grab active:cursor-grabbing' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="inline-flex items-center rounded-full border-2 border-ink bg-tangerine px-3 py-0.5 text-xs font-bold text-ink">
                    {work.category}
                  </span>
                  <span className="text-xs font-medium text-muted">
                    {isFront ? 'スワイプまたはクリック' : ''}
                  </span>
                </div>

                <div className="flex h-[220px] sm:h-[245px] items-center justify-center overflow-hidden rounded-xl border-2 border-ink bg-paper p-3">
                  {work.screenshotImage && (
                    <img
                      src={work.screenshotImage}
                      alt={work.title}
                      draggable={false}
                      className="h-full w-full object-contain"
                    />
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="h-3-craft truncate text-ink">{work.title}</h3>
                    <p className="truncate text-sm text-muted">{work.subtitle}</p>
                  </div>

                  {isFront && (
                    <Link
                      to={`/works/${work.id}`}
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`${work.title}の詳細を開く`}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-cobalt text-surface shadow-craft transition-transform hover:scale-105 active:scale-95"
                    >
                      <ArrowUpRight size={18} />
                    </Link>
                  )}
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Controls below stack */}
      <div className="mt-4 flex items-center justify-between px-2">
        <div className="flex items-center gap-2">
          {STACK_WORKS.map((w, idx) => {
            const active = order[0] === idx;
            return (
              <motion.button
                key={w.id}
                type="button"
                aria-label={`${w.title}を手前に表示`}
                onClick={() => {
                  const pos = order.indexOf(idx);
                  if (pos > 0) {
                    setOrder([...order.slice(pos), ...order.slice(0, pos)]);
                  }
                }}
                animate={{ width: active ? 24 : 10 }}
                transition={SPRING_BOUNCE}
                className={`h-2.5 rounded-full border border-ink cursor-pointer ${
                  active ? 'bg-cobalt' : 'bg-surface'
                }`}
              />
            );
          })}
        </div>

        <motion.button
          type="button"
          onClick={cycleCard}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.94 }}
          transition={SPRING_BOUNCE}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-ink hover:text-cobalt transition-colors cursor-pointer"
        >
          <Layers size={14} />
          <span>{currentWork.title} をめくる</span>
        </motion.button>
      </div>
    </div>
  );
};
