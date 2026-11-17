import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { coreValues, timelineData } from '../data/aboutData';
import { techSkillsData, workflowDetailedSteps } from '../data/skillsData';
import { achievementsData } from '../data/achievementsData';
import { Reveal, stepEase } from '../components/Reveal';
import { SectionLabel } from '../components/SectionLabel';
import { getAssetUrl } from '../utils/assets';

const clean = (s: string) => s.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '').trim();

const SKILL_LEVELS: Record<string, number> = {
  'TypeScript': 50,
  'React / Next.js': 50,
  'React Native / Expo': 50,
  'Git / GitHub': 50,
  'Antigravity IDE': 60,
  'Figma': 20,
  'C言語': 30,
  'Unity': 30,
};

const levelOf = (name: string) => SKILL_LEVELS[name] ?? 30;

const LevelBar: React.FC<{ level: number }> = ({ level }) => {
  const filled = Math.round(level / 5);
  return (
    <div className="flex gap-[3px] border-2 border-cream p-[3px]" aria-hidden>
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.span
          key={i}
          className={`h-3 flex-1 ${i < filled ? 'bg-lime' : 'bg-panel2'}`}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.04, duration: 0.1, ease: stepEase }}
        />
      ))}
    </div>
  );
};

export const AboutPage: React.FC = () => (
  <div className="wrap pt-12 sm:pt-20">
    <p className="px-label text-cyan mb-6">&#9654; PLAYER INFO</p>
    <h1 className="px-title mb-12 text-[clamp(1.75rem,8vw,4.5rem)] text-coin">STATUS</h1>

    {/* Character sheet */}
    <Reveal>
      <div className="px-box mb-20 grid grid-cols-1 gap-8 p-5 sm:grid-cols-12 sm:p-8">
        <div className="sm:col-span-4">
          <div className="border-4 border-coin bg-night p-2">
            <img src={getAssetUrl('/images/MyImage.png')} alt="koma" className="aspect-square w-full object-cover" />
          </div>
        </div>
        <div className="sm:col-span-8">
          <p className="px-label text-lime">NAME</p>
          <p className="px-title mt-2 text-3xl">KOMA</p>
          <dl className="mt-6 grid grid-cols-12 gap-y-3 text-[15px]">
            <dt className="px-label col-span-4 text-cyan">CLASS</dt>
            <dd className="col-span-8">Student Engineer</dd>
            <dt className="px-label col-span-4 text-cyan">GUILD</dt>
            <dd className="col-span-8">工学部 情報工学科</dd>
            <dt className="px-label col-span-4 text-cyan">WEAPON</dt>
            <dd className="col-span-8">React Native / Expo / TypeScript</dd>
          </dl>
          <p className="mt-6 text-[15px] text-cream/90">
            日常の不便や違和感を起点に、モバイル・Webアプリを企画・設計・実装しています。AIを開発パートナーとして活用しながら、触れたときの心地よさや見やすさといったUI/UXの細部にこだわります。
          </p>
        </div>
      </div>
    </Reveal>

    {/* Passive skills */}
    <section className="mb-20">
      <SectionLabel no="01" title="PASSIVE SKILLS" />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {coreValues.map((v, i) => (
          <Reveal key={v.title} delay={i * 0.08}>
            <div className="px-box h-full p-5">
              <p className="px-label text-coin">0{i + 1}</p>
              <h3 className="px-label mt-3 text-cream leading-relaxed">{v.title}</h3>
              <p className="mt-2 font-dot text-lg text-cyan">{v.subtitle}</p>
              <p className="mt-3 text-sm text-cream/80">{v.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>

    {/* Skills */}
    <section className="mb-20">
      <SectionLabel no="02" title="SKILL LEVELS" />
      <div className="flex flex-col gap-5">
        {techSkillsData.map((s) => {
          const lv = levelOf(s.name);
          return (
            <Reveal key={s.name}>
              <div className="px-box grid grid-cols-12 items-center gap-x-5 gap-y-3 p-4 sm:p-5">
                <h3 className="px-label col-span-8 text-cream sm:col-span-4">{s.name}</h3>
                <p className="px-label col-span-4 text-right text-coin sm:col-span-2 sm:text-left">LV {lv}</p>
                <div className="col-span-12 sm:col-span-6">
                  <LevelBar level={lv} />
                </div>
                <p className="col-span-12 text-sm text-cream/80">{s.description}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>

    {/* Trophies */}
    <section className="mb-20">
      <SectionLabel no="03" title="TROPHIES" />
      <div className="flex flex-col gap-8">
        {achievementsData.map((a) => (
          <Reveal key={a.id}>
            <div className="px-box-y p-5 sm:p-8">
              <p className="px-label text-coin blink">NEW TROPHY!</p>
              <p className="px-label mt-4 text-lime">{clean(a.award)}</p>
              <h3 className="mt-3 font-dot text-2xl text-cream sm:text-3xl">{clean(a.title)}</h3>
              <p className="mt-2 font-mono text-xs text-muted">{a.date} / {a.team}</p>
              <p className="mt-5 text-[15px] text-cream/90">{a.description}</p>
              <p className="mt-4 text-sm"><span className="px-label mr-3 text-cyan">ROLE</span>{a.role}</p>
              {a.photos.length > 0 && (
                <div className="mt-6 grid grid-cols-2 gap-4">
                  {a.photos.slice(0, 2).map((p) => (
                    <img key={p.src} src={p.src} alt={p.alt} loading="lazy" className="aspect-[4/3] w-full border-4 border-night object-cover" />
                  ))}
                </div>
              )}
              {a.externalLink && (
                <a href={a.externalLink} target="_blank" rel="noopener noreferrer" className="px-btn mt-6 !text-[10px] !py-3">
                  {a.linkText ?? 'LINK'} <ArrowUpRight size={14} />
                </a>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </section>

    {/* Quest log */}
    <section className="mb-20">
      <SectionLabel no="04" title="QUEST LOG" />
      <div className="flex flex-col gap-4">
        {timelineData.map((t) => {
          const current = t.badge === 'Current';
          return (
            <Reveal key={t.period + t.title}>
              <div className="px-box grid grid-cols-12 gap-x-4 gap-y-2 p-4 sm:p-5">
                <p className={`px-label col-span-12 sm:col-span-3 ${current ? 'text-coin blink' : 'text-lime'}`}>
                  {current ? '\u25B6 NOW' : '\u2713 CLEAR'} <span className="ml-2 font-mono text-xs text-muted">{t.period}</span>
                </p>
                <div className="col-span-12 sm:col-span-9">
                  <h3 className="font-dot text-xl">{clean(t.title)}</h3>
                  <p className="text-sm text-cyan">{t.subtitle}</p>
                  <p className="mt-2 text-sm text-cream/80">{t.description}</p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>

    {/* Walkthrough */}
    <section>
      <SectionLabel no="05" title="WALKTHROUGH" />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {workflowDetailedSteps.map((s) => (
          <Reveal key={s.step}>
            <div className="px-box h-full p-5">
              <p className="px-label text-coin">STEP {s.step}</p>
              <h3 className="mt-3 font-dot text-xl">{s.title}</h3>
              <p className="mt-1 text-sm text-muted">{s.subtitle}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  </div>
);




