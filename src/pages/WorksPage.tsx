import React from 'react';
import { worksData } from '../data/worksData';
import { WorkRow } from '../components/WorkRow';

export const WorksPage: React.FC = () => (
  <section className="wrap pt-16 sm:pt-24">
    <p className="label mb-6">Works — {String(worksData.length).padStart(2, '0')}</p>
    <h1 className="h-display text-[clamp(3rem,10vw,9rem)] mb-16 sm:mb-24">
      Works<span className="text-accent">.</span>
    </h1>
    <div className="border-b border-line">
      {worksData.map((w) => (
        <WorkRow key={w.id} work={w} />
      ))}
    </div>
  </section>
);

