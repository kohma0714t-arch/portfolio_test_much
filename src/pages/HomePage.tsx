import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { worksData } from '../data/worksData';
import { HeroCardStack } from '../components/HeroCardStack';
import { WorkShowcaseRow } from '../components/WorkShowcaseRow';
import { SectionHeading } from '../components/SectionHeading';
import { SPRING_BOUNCE } from '../components/MotionPrimitives';

export const HomePage: React.FC = () => {
  return (
    <>
      {/* Hero */}
      <section className="wrap pt-14 pb-20 sm:pt-24 sm:pb-32">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h1 className="h-1-craft text-ink">
              日常の「不便」を、
              <br />
              手触りの良いアプリへ。
            </h1>

            <p className="mt-6 max-w-[54ch] text-base sm:text-lg text-muted">
              情報工学を学ぶ学生エンジニア koma です。React Native・Expo・TypeScript・生成AIを軸に、企画からUI設計、実装までを一貫して手がけています。動けばいいで終わらせず、使う人の指先に馴染む体験を大切にしています。
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <motion.a
                href="#selected-works"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('selected-works')?.scrollIntoView({ behavior: 'smooth' });
                }}
                whileHover={{ y: -2 }}
                whileTap={{ y: 2, scale: 0.96 }}
                transition={SPRING_BOUNCE}
                className="toy-btn-primary"
              >
                <span>View Works</span>
              </motion.a>

              <motion.div
                whileHover={{ y: -2 }}
                whileTap={{ y: 2, scale: 0.96 }}
                transition={SPRING_BOUNCE}
              >
                <Link to="/about" className="toy-btn-secondary">
                  <span>About me</span>
                </Link>
              </motion.div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroCardStack />
          </div>
        </div>
      </section>

      {/* Works Showcase */}
      <section id="selected-works" className="wrap scroll-mt-24 pt-6 sm:pt-12">
        <SectionHeading
          title="Works"
          lead="モバイルアプリ・Webゲーム・ハッカソンで形にしたWebサービスまで。カードまたはボタンから設計・実装の詳細をご覧いただけます。"
        />

        <div>
          {worksData.map((work, index) => (
            <WorkShowcaseRow key={work.id} work={work} index={index} />
          ))}
        </div>
      </section>

      {/* About Callout */}
      <section className="wrap pt-20 sm:pt-28">
        <div className="rounded-2xl border-2 border-ink bg-surface p-8 sm:p-12 shadow-craft-lg grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
          <div className="md:col-span-8">
            <h2 className="h-2-craft text-ink">作り方とスキルについて</h2>
            <p className="mt-4 max-w-[58ch] text-base text-muted">
              大学での基礎学習と個人開発、チームハッカソンでの受賞経験を通じて身につけた技術スキルや、AIを活用した開発プロセスをまとめています。
            </p>
          </div>
          <div className="md:col-span-4 flex md:justify-end">
            <motion.div
              whileHover={{ y: -2 }}
              whileTap={{ y: 2, scale: 0.96 }}
              transition={SPRING_BOUNCE}
            >
              <Link to="/about" className="toy-btn-primary">
                <span>プロフィールを見る</span>
                <ArrowUpRight size={16} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};
