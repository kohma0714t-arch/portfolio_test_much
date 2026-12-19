import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { coreValues, timelineData } from '../data/aboutData';
import { techSkillsData, workflowDetailedSteps } from '../data/skillsData';
import { achievementsData } from '../data/achievementsData';
import { SectionHeading } from '../components/SectionHeading';
import { SPRING_BOUNCE, SPRING_SOFT } from '../components/MotionPrimitives';
import { getAssetUrl } from '../utils/assets';

const cleanEmoji = (s: string) => s.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '').trim();

const SKILL_LEVELS: Record<string, number> = {
  'TypeScript': 50,
  'React / Next.js': 50,
  'React Native / Expo': 50,
  'Antigravity IDE': 60,
  'Git / GitHub': 50,
  'Figma': 20,
  'C言語': 30,
  'Unity': 30,
};

const levelOf = (name: string) => SKILL_LEVELS[name] ?? 30;

const VALUE_BAR_COLORS = ['bg-cobalt', 'bg-tangerine', 'bg-ink'];

const RulerGauge: React.FC<{ level: number; highlight?: boolean }> = ({ level, highlight }) => {
  const reduce = useReducedMotion();
  return (
    <div className="relative h-4 w-full overflow-hidden rounded-full border-2 border-ink bg-paper">
      <motion.div
        initial={{ width: reduce ? `${level}%` : '0%' }}
        whileInView={{ width: `${level}%` }}
        viewport={{ once: true, margin: '-20px' }}
        transition={reduce ? { duration: 0.01 } : SPRING_SOFT}
        className={`h-full border-r-2 border-ink ${highlight ? 'bg-tangerine' : 'bg-cobalt'}`}
      />
      <div className="pointer-events-none absolute inset-0 flex justify-evenly" aria-hidden>
        <span className="h-full w-px bg-ink/20" />
        <span className="h-full w-px bg-ink/20" />
        <span className="h-full w-px bg-ink/20" />
      </div>
    </div>
  );
};

export const AboutPage: React.FC = () => {
  const reduce = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 65%'],
  });
  const lineScaleY = useTransform(timelineProgress, [0, 1], [0, 1]);

  return (
    <div className="wrap pt-12 sm:pt-20">
      {/* Intro */}
      <section className="mb-24 sm:mb-32">
        <h1 className="h-1-craft text-ink mb-10 sm:mb-14">About me</h1>

        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-4 flex justify-center md:justify-start">
            <motion.div
              initial={reduce ? false : { rotate: -2 }}
              whileHover={{ rotate: 0, y: -4, scale: 1.02 }}
              transition={SPRING_BOUNCE}
              className="w-full max-w-[280px] overflow-hidden rounded-2xl border-2 border-ink bg-surface p-3 shadow-craft-lg"
            >
              <img
                src={getAssetUrl('/images/MyImage.png')}
                alt="komaのプロフィール写真"
                className="aspect-square w-full rounded-xl object-cover"
              />
            </motion.div>
          </div>

          <div className="md:col-span-8 max-w-[60ch] space-y-5 text-base text-ink/90">
            <p className="text-xl sm:text-2xl font-bold leading-snug text-ink">
              つくるを楽しむ、工学部情報工学科の学生エンジニアです。
            </p>
            <p>
              日常で感じた小さな不便や「これがあったら便利なのに」を起点に、React Native / Expo / TypeScript を使ったモバイル・Webアプリを企画から実装まで一人で形にしています。
            </p>
            <p>
              AIを開発パートナーとして積極的に取り入れながらも、触れたときの気持ちよさや迷わないレイアウトといった手触りの部分には自分の目でこだわり抜いています。
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="mb-24 sm:mb-32">
        <SectionHeading title="大切にしていること" />
        <div className="divide-y divide-ink/15 border-y border-ink/15">
          {coreValues.map((value, idx) => (
            <div
              key={value.title}
              className="grid grid-cols-1 gap-4 py-8 sm:grid-cols-12 sm:items-start sm:gap-8"
            >
              <div className="sm:col-span-5 flex items-start gap-4">
                <span className={`mt-1.5 h-10 w-2 shrink-0 rounded-full ${VALUE_BAR_COLORS[idx % VALUE_BAR_COLORS.length]}`} />
                <div>
                  <h3 className="h-3-craft text-ink">{value.subtitle}</h3>
                  <p className="mt-1 text-sm font-medium text-muted">{value.title}</p>
                </div>
              </div>
              <p className="sm:col-span-7 max-w-[60ch] text-base text-ink/85">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Skills (8 items, no years, no proficiency labels) */}
      <section className="mb-24 sm:mb-32">
        <SectionHeading
          title="技術スキル"
          lead="普段の開発で使っている技術スタックと、現在の習熟度イメージです。"
        />

        <div className="divide-y divide-ink/15 border-y border-ink/15">
          {techSkillsData.map((skill) => {
            const lv = levelOf(skill.name);
            const isTop = lv >= 60;
            return (
              <div
                key={skill.name}
                className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-12 sm:items-center sm:gap-6"
              >
                <div className="sm:col-span-4 flex items-center justify-between sm:justify-start gap-3">
                  <h3 className="font-display text-lg font-bold text-ink">{skill.name}</h3>
                  <span
                    className={`inline-block rounded-full border border-ink px-2.5 py-0.5 text-xs font-bold ${isTop ? 'bg-tangerine text-ink' : 'bg-surface text-ink'
                      }`}
                  >
                    Lv.{lv}
                  </span>
                </div>

                <div className="sm:col-span-3">
                  <RulerGauge level={lv} highlight={isTop} />
                </div>

                <p className="sm:col-span-5 text-sm leading-relaxed text-muted max-w-[56ch]">
                  {skill.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Achievements */}
      <section className="mb-24 sm:mb-32">
        <SectionHeading title="実績・受賞" />
        <div className="space-y-10">
          {achievementsData.map((ach) => (
            <div
              key={ach.id}
              className="rounded-2xl border-2 border-ink bg-surface p-6 sm:p-10 shadow-craft-lg"
            >
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="inline-block rounded-full border-2 border-ink bg-tangerine px-3.5 py-0.5 text-xs font-bold text-ink">
                  {cleanEmoji(ach.award)}
                </span>
                <span className="text-sm text-muted">{ach.date}</span>
              </div>

              <h3 className="h-2-craft text-ink">{cleanEmoji(ach.title)}</h3>
              <p className="mt-2 text-sm font-medium text-muted">{ach.team} / {ach.role}</p>

              <p className="mt-5 max-w-[62ch] text-base text-ink/90">{ach.description}</p>

              {ach.photos.length > 0 && (
                <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {ach.photos.slice(0, 2).map((photo) => (
                    <div key={photo.src} className="overflow-hidden rounded-xl border-2 border-ink bg-paper">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}

              {ach.externalLink && (
                <div className="mt-7">
                  <motion.a
                    href={ach.externalLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -2 }}
                    whileTap={{ y: 2, scale: 0.96 }}
                    transition={SPRING_BOUNCE}
                    className="toy-btn-secondary"
                  >
                    <span>{ach.linkText ?? '掲載ページを見る'}</span>
                    <ArrowUpRight size={16} />
                  </motion.a>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Timeline (Scroll-driven line) */}
      <section className="mb-24 sm:mb-32">
        <SectionHeading title="これまでの歩み" />
        <div ref={timelineRef} className="relative pl-8 sm:pl-10">
          <div className="absolute left-2.5 top-2 bottom-2 w-[2px] bg-ink/15" aria-hidden />
          {!reduce && (
            <motion.div
              aria-hidden
              style={{ scaleY: lineScaleY, originY: 0 }}
              className="absolute left-2.5 top-2 bottom-2 w-[2px] bg-cobalt"
            />
          )}

          <div className="space-y-10">
            {timelineData.map((item) => {
              const isCurrent = item.badge === 'Current';
              return (
                <div key={item.period + item.title} className="relative">
                  <span
                    aria-hidden
                    className={`absolute -left-[29px] sm:-left-[37px] top-1.5 h-4 w-4 rounded-full border-2 border-ink ${isCurrent ? 'bg-tangerine' : 'bg-surface'
                      }`}
                  />
                  <p className="text-xs font-bold text-cobalt">{item.period}</p>
                  <h3 className="h-3-craft mt-1 text-ink">{cleanEmoji(item.title)}</h3>
                  <p className="mt-1 text-sm font-medium text-muted">{item.subtitle}</p>
                  <p className="mt-2 max-w-[60ch] text-base text-ink/85">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section>
        <SectionHeading title="制作の進め方" />
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {workflowDetailedSteps.map((step, idx) => (
            <div key={step.step} className="border-t-2 border-ink pt-5">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-ink bg-paper text-xs font-bold text-ink">
                {idx + 1}
              </span>
              <h3 className="h-3-craft mt-3 text-ink">{step.title}</h3>
              <p className="mt-1 text-sm font-medium text-cobalt">{step.subtitle}</p>
              <p className="mt-3 max-w-[54ch] text-sm leading-relaxed text-muted">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
