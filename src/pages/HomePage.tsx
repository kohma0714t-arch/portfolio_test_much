import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { worksData } from '../data/worksData';
import { WorkRow } from '../components/WorkRow';
import { Reveal } from '../components/Reveal';
import { SectionLabel } from '../components/SectionLabel';

const lines = ['Building mobile', '& web apps,', 'one idea at a time.'];

export const HomePage: React.FC = () => (
  <>
    <section className="wrap pt-20 sm:pt-32 pb-24 sm:pb-40">
      <p className="label mb-10">koma — Student Engineer / Portfolio 2026</p>
      <h1 className="h-display text-[clamp(2.75rem,9vw,8rem)]">
        {lines.map((line, i) => (
          <span key={line} className="block overflow-hidden pb-[0.08em]">
            <motion.span
              className="block"
              initial={{ y: '105%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              {i === lines.length - 1 ? (
                <>
                  one idea at a <span className="text-accent">time.</span>
                </>
              ) : (
                line
              )}
            </motion.span>
          </span>
        ))}
      </h1>

      <div className="mt-14 sm:mt-20 grid grid-cols-12 gap-6">
        <Reveal delay={0.6} className="col-span-12 sm:col-span-6 sm:col-start-7">
          <p className="text-base text-ink/80">
            情報工学を学ぶ大学生エンジニアです。React Native / Expo / TypeScript を軸に、
            日常の「不便」を起点としたモバイル・Webアプリを企画から実装まで一人で形にしています。
          </p>
          <Link to="/about" className="link-u mt-8 inline-flex items-center gap-2 text-sm">
            About me <ArrowRight size={14} />
          </Link>
        </Reveal>
      </div>
    </section>

    <section className="wrap">
      <SectionLabel no="01" title="Selected Works" />
      <div className="border-b border-line">
        {worksData.map((w) => (
          <WorkRow key={w.id} work={w} />
        ))}
      </div>
    </section>
  </>
);

