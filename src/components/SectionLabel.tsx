import React from 'react';

export const SectionLabel: React.FC<{ no: string; title: string }> = ({ no, title }) => (
  <div className="flex items-center gap-4 mb-8 sm:mb-10">
    <span className="px-label bg-coin text-night px-2 py-1">{no}</span>
    <h2 className="px-label text-cream">{title}</h2>
    <span className="flex-1 border-t-4 border-dotted border-panel2" />
  </div>
);

export const Panel: React.FC<{
  title: string;
  tone?: 'coin' | 'cyan' | 'pink' | 'lime';
  children: React.ReactNode;
}> = ({ title, tone = 'coin', children }) => {
  const toneClass = {
    coin: 'bg-coin text-night',
    cyan: 'bg-cyan text-night',
    pink: 'bg-pink text-night',
    lime: 'bg-lime text-night',
  }[tone];
  return (
    <section className="px-box mb-8">
      <h2 className={`px-label px-4 py-3 ${toneClass}`}>{title}</h2>
      <div className="p-5 sm:p-7">{children}</div>
    </section>
  );
};
