import React from 'react';
import { worksData } from '../data/worksData';
import { StageList } from '../components/StageCard';

export const WorksPage: React.FC = () => (
  <section className="wrap pt-12 sm:pt-20">
    <p className="px-label text-cyan mb-6">&#9654; SELECT YOUR STAGE</p>
    <h1 className="px-title mb-12 text-[clamp(1.75rem,8vw,4.5rem)] text-coin">STAGE SELECT</h1>
    <StageList works={worksData} />
  </section>
);
