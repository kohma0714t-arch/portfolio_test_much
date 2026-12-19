import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react';
import { worksData } from '../data/worksData';
import { SPRING_BOUNCE } from '../components/MotionPrimitives';

const DetailBlock: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="grid grid-cols-1 gap-4 border-t border-ink/15 py-10 sm:grid-cols-12 sm:gap-8 sm:py-12">
    <h2 className="h-3-craft text-ink sm:col-span-4">{title}</h2>
    <div className="sm:col-span-8">{children}</div>
  </div>
);

const BulletList: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="space-y-4">
    {items.map((item, idx) => (
      <li key={idx} className="flex items-start gap-3.5 text-base text-ink/90">
        <span className="mt-2.5 h-2 w-2 shrink-0 rounded-[2px] bg-cobalt" aria-hidden />
        <span className="max-w-[60ch]">{item}</span>
      </li>
    ))}
  </ul>
);

export const WorkDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const index = worksData.findIndex((w) => w.id === id);
  if (index < 0) return <Navigate to="/works" replace />;

  const work = worksData[index];
  const nextWork = worksData[(index + 1) % worksData.length];
  const hasNext = nextWork.id !== work.id;

  return (
    <article className="wrap pt-10 sm:pt-16">
      <Link
        to="/works"
        className="inline-flex items-center gap-2 text-sm font-bold text-ink hover:text-cobalt transition-colors"
      >
        <ArrowLeft size={16} />
        <span>作品一覧へ戻る</span>
      </Link>

      <header className="mt-10 sm:mt-14">
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <span className="inline-block rounded-full border-2 border-ink bg-tangerine px-3.5 py-0.5 text-xs font-bold text-ink">
            {work.category}
          </span>
          {work.status === 'coming-soon' && (
            <span className="inline-block rounded-full border border-ink/30 bg-surface px-3 py-0.5 text-xs font-medium text-muted">
              準備中
            </span>
          )}
        </div>

        <h1 className="h-1-craft text-ink break-words">{work.title}</h1>
        <p className="mt-5 max-w-[54ch] text-xl sm:text-2xl font-bold leading-snug text-ink/90">
          {work.tagline}
        </p>
        <p className="mt-3 text-base text-muted">{work.subtitle}</p>
      </header>

      {/* Metadata */}
      <dl className="mt-10 grid grid-cols-1 gap-y-5 border-y border-ink/15 py-7 sm:grid-cols-12 sm:gap-x-6">
        {work.period && (
          <>
            <dt className="text-sm font-bold text-muted sm:col-span-3">制作期間</dt>
            <dd className="text-base text-ink sm:col-span-9">{work.period}</dd>
          </>
        )}
        {work.role && (
          <>
            <dt className="text-sm font-bold text-muted sm:col-span-3">担当範囲</dt>
            <dd className="text-base text-ink sm:col-span-9">{work.role}</dd>
          </>
        )}
        <dt className="text-sm font-bold text-muted sm:col-span-3">使用技術</dt>
        <dd className="flex flex-wrap gap-2 sm:col-span-9">
          {work.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-ink/25 bg-surface px-2.5 py-1 text-[13px] font-medium text-ink"
            >
              {tech}
            </span>
          ))}
        </dd>
      </dl>

      {(work.githubUrl || work.demoUrl) && (
        <div className="mt-7 flex flex-wrap gap-4">
          {work.demoUrl && (
            <motion.a
              href={work.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ y: 2, scale: 0.96 }}
              transition={SPRING_BOUNCE}
              className="toy-btn-primary"
            >
              <span>{work.category === 'Game' ? 'ゲームをプレイする' : 'デモサイトを開く'}</span>
              <ArrowUpRight size={16} />
            </motion.a>
          )}
          {work.githubUrl && (
            <motion.a
              href={work.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ y: 2, scale: 0.96 }}
              transition={SPRING_BOUNCE}
              className="toy-btn-secondary"
            >
              <span>GitHubを見る</span>
              <ArrowUpRight size={16} />
            </motion.a>
          )}
        </div>
      )}

      {/* Visuals */}
      {work.galleryImages && work.galleryImages.length > 0 ? (
        <div className="mt-12 sm:mt-16 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {work.galleryImages.map((img) => (
            <div
              key={img.src}
              className="flex flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-ink bg-surface p-2.5 sm:p-3 shadow-craft"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full rounded-xl object-contain"
              />
              {img.caption && (
                <p className="mt-2.5 text-center text-xs text-muted">{img.caption}</p>
              )}
            </div>
          ))}
        </div>
      ) : work.screenshotImage ? (
        <div className="mt-12 sm:mt-16 grid grid-cols-1 gap-6 sm:grid-cols-12">
          <div
            className={`flex items-center justify-center overflow-hidden rounded-2xl border-2 border-ink bg-surface p-6 sm:p-10 shadow-craft-lg ${
              work.secondaryImage
                ? 'sm:col-span-6'
                : work.qrCodeImage || work.demoUrl
                ? 'sm:col-span-8'
                : 'sm:col-span-12'
            }`}
          >
            <img
              src={work.screenshotImage}
              alt={`${work.title}のスクリーンショット`}
              className="max-h-[520px] w-full object-contain"
            />
          </div>

          {work.secondaryImage ? (
            <div className="flex flex-col items-center justify-center gap-4 overflow-hidden rounded-2xl border-2 border-ink bg-surface p-6 sm:p-8 shadow-craft-lg sm:col-span-6">
              <img
                src={work.secondaryImage.src}
                alt={work.secondaryImage.alt}
                className="max-h-[460px] w-full object-contain"
              />
              {work.secondaryImage.caption && (
                <p className="text-center text-xs text-muted">{work.secondaryImage.caption}</p>
              )}
            </div>
          ) : work.qrCodeImage ? (
            <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border-2 border-ink bg-surface p-8 text-center shadow-craft sm:col-span-4">
              <img
                src={work.qrCodeImage}
                alt={`${work.title}のExpo Go QRコード`}
                className="h-40 w-40 object-contain"
              />
              <div>
                <p className="font-bold text-sm text-ink">Expo Go で試す</p>
                <p className="mt-1 text-xs text-muted">カメラで読み取ると実機で動かせます</p>
              </div>
            </div>
          ) : work.demoUrl ? (
            <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border-2 border-ink bg-surface p-7 shadow-craft sm:col-span-4">
              <div>
                <span className="inline-block rounded-full border-2 border-ink bg-tangerine px-3 py-0.5 text-xs font-bold text-ink">
                  公開デモ
                </span>
                <h2 className="h-3-craft mt-4 text-ink">ブラウザで試す</h2>
                <p className="mt-2 text-sm text-muted">
                  実際に動作するWebアプリケーションをそのままお試しいただけます。
                </p>
              </div>
              <motion.a
                href={work.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ y: 2, scale: 0.96 }}
                transition={SPRING_BOUNCE}
                className="toy-btn-primary w-full"
              >
                <span>公開サイトへ</span>
                <ExternalLink size={15} />
              </motion.a>
            </div>
          ) : null}
        </div>
      ) : null}

      {/* Body Sections */}
      <div className="mt-12 sm:mt-16">
        <DetailBlock title="背景と概要">
          <div className="space-y-5 text-base text-ink/90 max-w-[62ch]">
            {work.longDescription.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </DetailBlock>

        <DetailBlock title="工夫したポイント">
          <BulletList items={work.highlights} />
        </DetailBlock>

        <DetailBlock title="技術的な課題と解決">
          <BulletList items={work.challenges} />
        </DetailBlock>

        {work.architecture && (
          <DetailBlock title="設計・構成">
            <BulletList items={work.architecture} />
          </DetailBlock>
        )}

        {work.retrospective && (
          <DetailBlock title={work.retrospective.title}>
            <div className="space-y-8 max-w-[62ch]">
              {work.retrospective.items.map((item) => (
                <div key={item.subtitle}>
                  <h3 className="font-bold text-lg text-ink">{item.subtitle}</h3>
                  <p className="mt-2 text-base text-ink/85">{item.description}</p>
                </div>
              ))}
            </div>
          </DetailBlock>
        )}

        {work.futurePlans && (
          <DetailBlock title="今後の展望">
            <BulletList items={work.futurePlans} />
          </DetailBlock>
        )}

        {work.disclaimer && (
          <DetailBlock title="注記">
            <p className="max-w-[62ch] text-sm text-muted">{work.disclaimer}</p>
          </DetailBlock>
        )}
      </div>

      {/* Next Work Navigation */}
      {hasNext && (
        <motion.div
          whileHover={{ y: -3 }}
          whileTap={{ y: 1, scale: 0.99 }}
          transition={SPRING_BOUNCE}
          className="mt-10"
        >
          <Link
            to={`/works/${nextWork.id}`}
            className="group flex items-center justify-between gap-6 rounded-2xl border-2 border-ink bg-surface p-7 sm:p-10 shadow-craft-lg transition-colors hover:bg-cobalt hover:text-surface"
          >
            <div>
              <span className="text-xs font-bold text-muted group-hover:text-surface transition-colors">
                次の作品
              </span>
              <p className="h-2-craft mt-1 text-ink group-hover:text-surface transition-colors">
                {nextWork.title}
              </p>
              <p className="mt-1 text-sm text-muted group-hover:text-surface transition-colors">
                {nextWork.subtitle}
              </p>
            </div>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-paper text-ink transition-transform duration-300 group-hover:translate-x-1">
              <ArrowRight size={20} />
            </span>
          </Link>
        </motion.div>
      )}
    </article>
  );
};
