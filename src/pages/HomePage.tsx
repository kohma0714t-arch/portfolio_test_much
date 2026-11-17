import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { worksData } from '../data/worksData';
import { StageList } from '../components/StageCard';
import { JumpGame } from '../components/JumpGame';
import { Typewriter } from '../components/Typewriter';
import { Reveal, stepEase } from '../components/Reveal';
import { SectionLabel } from '../components/SectionLabel';

const TITLE = 'KOMA';
const LETTER_COLORS = ['text-coin', 'text-cyan', 'text-pink', 'text-lime'];

export const HomePage: React.FC = () => (
  <>
    <section className="wrap pt-12 sm:pt-20 pb-16">
      <p className="px-label text-cyan mb-8">&#9654; 1 PLAYER / PORTFOLIO 2026</p>

      <h1 aria-label="KOMA PORTFOLIO">
        <span className="flex" aria-hidden>
          {TITLE.split('').map((ch, i) => (
            <motion.span
              key={i}
              className={`px-title text-[clamp(3.25rem,17vw,9.5rem)] ${LETTER_COLORS[i % LETTER_COLORS.length]}`}
              initial={{ y: -120, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.12, ease: stepEase }}
            >
              {ch}
            </motion.span>
          ))}
        </span>
        <span className="px-title mt-3 block text-[clamp(1rem,5vw,2.25rem)]" aria-hidden>
          PORTFOLIO
        </span>
      </h1>

      <Reveal delay={0.5}>
        <div className="px-box mt-10 max-w-2xl p-5 sm:p-6">
          <p className="px-label text-coin mb-3">KOMA</p>
          <p className="min-h-[5.5rem] font-dot text-lg leading-relaxed sm:text-xl">
            <Typewriter text="ようこそ！ 情報工学を学ぶ学生エンジニア koma のポートフォリオへ。まずは作品ステージを選んで、冒険を始めよう。" />
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-5 sm:flex-row">
          <a
            href="#stages"
            className="px-btn"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('stages')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            &#9654; STAGE SELECT
          </a>
          <Link to="/about" className="px-btn px-btn-ghost">
            &#9654; STATUS
          </Link>
        </div>
      </Reveal>
    </section>

    <section className="wrap pb-20">
      <Reveal>
        <JumpGame />
      </Reveal>
    </section>

    <section id="stages" className="wrap scroll-mt-20">
      <SectionLabel no="1P" title="STAGE SELECT" />
      <StageList works={worksData} />
    </section>
  </>
);
