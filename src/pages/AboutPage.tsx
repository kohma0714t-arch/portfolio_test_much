import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { coreValues, timelineData } from '../data/aboutData';
import { techSkillsData, workflowDetailedSteps } from '../data/skillsData';
import { achievementsData } from '../data/achievementsData';
import { Reveal } from '../components/Reveal';
import { SectionLabel } from '../components/SectionLabel';
import { getAssetUrl } from '../utils/assets';

const clean = (s: string) => s.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '').trim();

export const AboutPage: React.FC = () => (
  <div className="wrap pt-16 sm:pt-24">
    <p className="label mb-6">About</p>
    <h1 className="h-display text-[clamp(3rem,10vw,9rem)] mb-16 sm:mb-24">
      About<span className="text-accent">.</span>
    </h1>

    {/* Intro */}
    <Reveal>
      <div className="grid grid-cols-12 gap-8 mb-28 sm:mb-40">
        <div className="col-span-12 sm:col-span-4">
          <img
            src={getAssetUrl('/images/MyImage.png')}
            alt="koma"
            className="w-full max-w-[320px] aspect-square object-cover grayscale hover:grayscale-0 transition-[filter] duration-700"
          />
        </div>
        <div className="col-span-12 sm:col-span-8 space-y-5 text-[15px] text-ink/85">
          <p className="text-2xl sm:text-3xl font-medium leading-snug text-ink">
            つくるを楽しむ、学生エンジニア。
          </p>
          <p>
            情報工学を専攻する大学生。日常の不便や違和感を起点に、React Native / Expo / TypeScript で
            モバイル・Webアプリを企画・設計・実装しています。
          </p>
          <p>
            AIを開発パートナーとして活用しながら、触れたときの心地よさや見やすさといったUI/UXの細部にこだわります。
          </p>
        </div>
      </div>
    </Reveal>

    {/* Values */}
    <section className="mb-28 sm:mb-40">
      <SectionLabel no="01" title="Values" />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
        {coreValues.map((v, i) => (
          <Reveal key={v.title} delay={i * 0.08}>
            <p className="font-mono text-xs text-accent mb-4">{String(i + 1).padStart(2, '0')}</p>
            <h3 className="h-display text-2xl">{v.title}</h3>
            <p className="mt-1 text-sm font-medium">{v.subtitle}</p>
            <p className="mt-4 text-sm text-mute">{v.description}</p>
          </Reveal>
        ))}
      </div>
    </section>

    {/* Skills */}
    <section className="mb-28 sm:mb-40">
      <SectionLabel no="02" title="Skills" />
      <div className="border-b border-line">
        {techSkillsData.map((s) => (
          <Reveal key={s.name}>
            <div className="grid grid-cols-12 gap-x-6 gap-y-2 border-t border-line py-6 hover:bg-ink/[0.02] transition-colors">
              <h3 className="col-span-12 sm:col-span-4 font-display text-xl font-semibold">{s.name}</h3>
              <p className="col-span-8 sm:col-span-3 font-mono text-xs text-mute pt-1.5">{s.level}</p>
              <p className="col-span-4 sm:col-span-1 font-mono text-xs text-accent pt-1.5">{s.experience}</p>
              <p className="col-span-12 sm:col-span-4 text-sm text-mute">{s.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>

    {/* Achievements */}
    <section className="mb-28 sm:mb-40">
      <SectionLabel no="03" title="Achievements" />
      {achievementsData.map((a) => (
        <Reveal key={a.id}>
          <div className="grid grid-cols-12 gap-x-6 gap-y-4 border-t border-line py-10">
            <p className="col-span-12 sm:col-span-3 font-mono text-xs text-mute">{a.date}</p>
            <div className="col-span-12 sm:col-span-9">
              <p className="label !text-accent mb-3">{clean(a.award)}</p>
              <h3 className="h-display text-2xl sm:text-4xl leading-tight">{clean(a.title)}</h3>
              <p className="mt-2 text-sm text-mute">{a.team}</p>
              <p className="mt-5 text-[15px] text-ink/85">{a.description}</p>
              <p className="mt-4 text-sm"><span className="label mr-3">Role</span>{a.role}</p>
              {a.photos.length > 0 && (
                <div className="mt-8 grid grid-cols-2 gap-4">
                  {a.photos.slice(0, 2).map((p) => (
                    <img key={p.src} src={p.src} alt={p.alt} loading="lazy" className="w-full aspect-[4/3] object-cover" />
                  ))}
                </div>
              )}
              {a.externalLink && (
                <a href={a.externalLink} target="_blank" rel="noopener noreferrer" className="link-u mt-6 inline-flex items-center gap-1 text-sm">
                  {a.linkText ?? 'Link'} <ArrowUpRight size={14} />
                </a>
              )}
            </div>
          </div>
        </Reveal>
      ))}
      <div className="border-t border-line" />
    </section>

    {/* Timeline */}
    <section className="mb-28 sm:mb-40">
      <SectionLabel no="04" title="Timeline" />
      {timelineData.map((t) => (
        <Reveal key={t.period + t.title}>
          <div className="grid grid-cols-12 gap-x-6 gap-y-2 border-t border-line py-7">
            <p className="col-span-12 sm:col-span-3 font-mono text-xs text-mute">{t.period}</p>
            <div className="col-span-12 sm:col-span-9">
              <h3 className="font-semibold">{clean(t.title)}</h3>
              <p className="text-sm text-mute">{t.subtitle}</p>
              <p className="mt-2 text-sm text-ink/80">{t.description}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </section>

    {/* Process */}
    <section>
      <SectionLabel no="05" title="Process" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12">
        {workflowDetailedSteps.map((s) => (
          <Reveal key={s.step}>
            <div className="border-t border-line py-7">
              <p className="font-mono text-xs text-accent mb-3">{s.step}</p>
              <h3 className="font-display text-xl font-semibold">{s.title}</h3>
              <p className="text-sm text-mute mt-1">{s.subtitle}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  </div>
);

