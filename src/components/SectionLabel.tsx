import React from 'react';

export const SectionLabel: React.FC<{ no: string; title: string }> = ({ no, title }) => (
  <div className="flex items-baseline gap-4 border-t border-ink pt-4 mb-12 sm:mb-16">
    <span className="label !text-accent">{no}</span>
    <span className="label !text-ink">{title}</span>
  </div>
);

