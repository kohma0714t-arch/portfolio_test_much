import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { worksData } from '../data/worksData';
import { Reveal } from '../components/Reveal';

const Block: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <Reveal>
    <div className="grid grid-cols-12 gap-6 border-t border-line py-10 sm:py-14">
      <h2 className="col-span-12 sm:col-span-3 label !text-ink">{title}</h2>
      <div className="col-span-12 sm:col-span-9">{children}</div>
    </div>
  </Reveal>
);

const List: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="space-y-4">
    {items.map((t, i) => (
      <li key={i} className="flex gap-4 text-[15px] text-ink/85">
        <span className="font-mono text-xs text-accent pt-1.5">{String(i + 1).padStart(2, '0')}</span>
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
  const meta = [
    { k: 'Period', v: work.period },
    { k: 'Role', v: work.role },
    { k: 'Stack', v: work.techStack.join(' / ') },
  ].filter((m) => m.v);

  return (
    <article className="wrap pt-12 sm:pt-20">
      <Link to="/works" className="label inline-flex items-center gap-2 hover:text-accent transition-colors">
        <ArrowLeft size={14} /> All works
      </Link>

      <header className="mt-12 sm:mt-16">
        <p className="label mb-6">
          <span className="text-accent">{work.projectNumber}</span> — {work.category}
        </p>
        <h1 className="h-display text-[clamp(3rem,10vw,9rem)] break-words">{work.title}</h1>
        <p className="mt-8 max-w-3xl text-xl sm:text-2xl font-medium leading-snug">{work.tagline}</p>
        <p className="mt-3 text-mute">{work.subtitle}</p>
      </header>

      <dl className="mt-14 grid grid-cols-12 gap-y-5 border-t border-ink pt-6">
        {meta.map((m) => (
          <React.Fragment key={m.k}>
            <dt className="col-span-12 sm:col-span-3 label">{m.k}</dt>
            <dd className="col-span-12 sm:col-span-9 text-[15px] sm:mb-1">{m.v}</dd>
          </React.Fragment>
        ))}
      </dl>

      {(work.githubUrl || work.demoUrl) && (
        <div className="mt-8 flex flex-wrap gap-8 text-sm">
          {work.githubUrl && (
            <a href={work.githubUrl} target="_blank" rel="noopener noreferrer" className="link-u inline-flex items-center gap-1">
              GitHub <ArrowUpRight size={14} />
            </a>
          )}
          {work.demoUrl && (
            <a href={work.demoUrl} target="_blank" rel="noopener noreferrer" className="link-u inline-flex items-center gap-1">
              Demo <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      )}

      {(work.screenshotImage || work.qrCodeImage) && (
        <Reveal className="mt-16 sm:mt-24">
          <div className="grid grid-cols-12 gap-6">
            {work.screenshotImage && (
              <div className="col-span-12 sm:col-span-8 bg-line/60 flex items-center justify-center">
                <img src={work.screenshotImage} alt={`${work.title} screenshot`} className="max-h-[560px] w-full object-contain p-8" />
              </div>
            )}
            {work.qrCodeImage && (
              <div className="col-span-12 sm:col-span-4 border border-line flex flex-col items-center justify-center gap-4 p-8">
                <img src={work.qrCodeImage} alt={`${work.title} QR`} className="w-40 h-40 object-contain" />
                <p className="label text-center">Scan with Expo Go</p>
              </div>
            )}
          </div>
        </Reveal>
      )}

      <div className="mt-16 sm:mt-24">
        <Block title="Overview">
          <div className="space-y-5 text-[15px] text-ink/85">
            {work.longDescription.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </Block>
        <Block title="Highlights">
          <List items={work.highlights} />
        </Block>
        <Block title="Challenges">
          <List items={work.challenges} />
        </Block>
        {work.architecture && (
          <Block title="Architecture">
            <List items={work.architecture} />
          </Block>
        )}
        {work.retrospective && (
          <Block title={work.retrospective.title}>
            <div className="space-y-8">
              {work.retrospective.items.map((r) => (
                <div key={r.subtitle}>
                  <h3 className="font-semibold">{r.subtitle}</h3>
                  <p className="mt-2 text-[15px] text-ink/85">{r.description}</p>
                </div>
              ))}
            </div>
          </Block>
        )}
        {work.futurePlans && (
          <Block title="Next">
            <List items={work.futurePlans} />
          </Block>
        )}
        {work.disclaimer && (
          <Block title="Note">
            <p className="text-sm text-mute">{work.disclaimer}</p>
          </Block>
        )}
      </div>

      {next.id !== work.id && (
        <Link to={`/works/${next.id}`} className="group mt-8 block border-t border-ink py-14 sm:py-20">
          <p className="label mb-4">Next work</p>
          <div className="flex items-center justify-between gap-6">
            <span className="h-display text-4xl sm:text-7xl group-hover:text-accent transition-colors">{next.title}</span>
            <ArrowRight className="shrink-0 transition-transform duration-300 group-hover:translate-x-2 group-hover:text-accent" size={40} />
          </div>
        </Link>
      )}
    </article>
  );
};

