import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { worksData } from '../data/worksData';
import { Panel } from '../components/SectionLabel';
import { Reveal } from '../components/Reveal';
import { Typewriter } from '../components/Typewriter';

const Bullets: React.FC<{ items: string[]; color: string }> = ({ items, color }) => (
  <ul className="space-y-3">
    {items.map((t, i) => (
      <li key={i} className="flex gap-3 text-[15px] text-cream/90">
        <span className={`${color} px-label pt-1`}>&#9670;</span>
        <span>{t}</span>
      </li>
    ))}
  </ul>
);

export const WorkDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const index = worksData.findIndex((w) => w.id === id);
  if (index < 0) return <Navigate to="/works" replace />;

  const work = worksData[index];
  const next = worksData[(index + 1) % worksData.length];
  const hasNext = next.id !== work.id;

  return (
    <article className="wrap pt-10 sm:pt-16">
      <Link to="/works" className="px-label text-muted hover:text-coin transition-colors">
        &#9664; BACK TO SELECT
      </Link>

      <header className="mt-10">
        <p className="px-label text-cyan">
          STAGE 1-{index + 1} <span className="blink ml-3 text-coin">MISSION START!</span>
        </p>
        <h1 className="px-title mt-6 text-[clamp(1.75rem,8vw,4.5rem)] break-words text-coin">{work.title}</h1>
        <p className="mt-4 font-dot text-xl text-cream/90">{work.subtitle}</p>
      </header>

      <div className="px-box mt-10 p-5 sm:p-6">
        <p className="px-label text-coin mb-3">MISSION</p>
        <p className="min-h-[3.5rem] font-dot text-lg sm:text-xl">
          <Typewriter text={work.tagline} speed={32} />
        </p>
      </div>

      <dl className="px-box mt-8 grid grid-cols-1 gap-x-6 gap-y-4 p-5 sm:grid-cols-12 sm:p-7">
        {work.period && (
          <>
            <dt className="px-label text-cyan sm:col-span-3">PERIOD</dt>
            <dd className="text-[15px] sm:col-span-9">{work.period}</dd>
          </>
        )}
        {work.role && (
          <>
            <dt className="px-label text-cyan sm:col-span-3">ROLE</dt>
            <dd className="text-[15px] sm:col-span-9">{work.role}</dd>
          </>
        )}
        <dt className="px-label text-cyan sm:col-span-3">EQUIPMENT</dt>
        <dd className="flex flex-wrap gap-2 sm:col-span-9">
          {work.techStack.map((t) => (
            <span key={t} className="border-2 border-cyan px-2 py-0.5 font-mono text-xs text-cyan">
              {t}
            </span>
          ))}
        </dd>
        {(work.githubUrl || work.demoUrl) && (
          <>
            <dt className="px-label text-cyan sm:col-span-3">LINKS</dt>
            <dd className="flex flex-wrap gap-4 sm:col-span-9">
              {work.githubUrl && (
                <a href={work.githubUrl} target="_blank" rel="noopener noreferrer" className="px-btn px-btn-ghost !text-[10px] !py-3">
                  &#9654; GITHUB
                </a>
              )}
              {work.demoUrl && (
                <a href={work.demoUrl} target="_blank" rel="noopener noreferrer" className="px-btn !text-[10px] !py-3">
                  &#9654; DEMO
                </a>
              )}
            </dd>
          </>
        )}
      </dl>

      {(work.screenshotImage || work.qrCodeImage) && (
        <Reveal className="mt-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-12">
            {work.screenshotImage && (
              <div className="px-box flex items-center justify-center bg-night sm:col-span-8">
                <img src={work.screenshotImage} alt={`${work.title} screenshot`} className="max-h-[520px] w-full object-contain p-6" />
              </div>
            )}
            {work.qrCodeImage && (
              <div className="px-box flex flex-col items-center justify-center gap-4 p-6 sm:col-span-4">
                <img src={work.qrCodeImage} alt={`${work.title} QR`} className="h-40 w-40 bg-cream object-contain p-2" />
                <p className="px-label text-center text-lime">SCAN WITH EXPO GO</p>
              </div>
            )}
          </div>
        </Reveal>
      )}

      <div className="mt-12">
        <Reveal>
          <Panel title="MISSION BRIEFING" tone="coin">
            <div className="space-y-5 text-[15px] text-cream/90">
              {work.longDescription.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Panel>
        </Reveal>
        <Reveal>
          <Panel title="POWER-UPS" tone="lime">
            <Bullets items={work.highlights} color="text-lime" />
          </Panel>
        </Reveal>
        <Reveal>
          <Panel title="BOSS BATTLE" tone="pink">
            <Bullets items={work.challenges} color="text-pink" />
          </Panel>
        </Reveal>
        {work.architecture && (
          <Reveal>
            <Panel title="MAP" tone="cyan">
              <Bullets items={work.architecture} color="text-cyan" />
            </Panel>
          </Reveal>
        )}
        {work.retrospective && (
          <Reveal>
            <Panel title={`POST-GAME REVIEW / ${work.retrospective.title}`} tone="coin">
              <div className="space-y-6">
                {work.retrospective.items.map((r) => (
                  <div key={r.subtitle}>
                    <h3 className="font-dot text-lg text-coin">{r.subtitle}</h3>
                    <p className="mt-2 text-[15px] text-cream/90">{r.description}</p>
                  </div>
                ))}
              </div>
            </Panel>
          </Reveal>
        )}
        {work.futurePlans && (
          <Reveal>
            <Panel title="NEXT QUEST" tone="cyan">
              <Bullets items={work.futurePlans} color="text-cyan" />
            </Panel>
          </Reveal>
        )}
        {work.disclaimer && (
          <p className="mb-8 text-sm text-muted">{work.disclaimer}</p>
        )}
      </div>

      <Reveal>
        <div className="px-box-y mt-4 p-8 text-center sm:p-12">
          <p className="px-title text-[clamp(1.5rem,6vw,3rem)] text-coin">STAGE CLEAR!</p>
          <p className="px-label mt-4 text-lime blink">&#9733; &#9733; &#9733;</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-5 sm:flex-row">
            {hasNext && (
              <Link to={`/works/${next.id}`} className="px-btn">
                NEXT STAGE &#9654; {next.title}
              </Link>
            )}
            <Link to="/works" className="px-btn px-btn-ghost">
              STAGE SELECT
            </Link>
          </div>
        </div>
      </Reveal>
    </article>
  );
};
