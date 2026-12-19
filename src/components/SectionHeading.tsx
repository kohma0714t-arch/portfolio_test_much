import React from 'react';

interface SectionHeadingProps {
  title: string;
  lead?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({ title, lead }) => (
  <div className="mb-12 sm:mb-16 border-b border-ink/15 pb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
    <h2 className="h-2-craft text-ink">{title}</h2>
    {lead && <p className="text-sm text-muted max-w-md">{lead}</p>}
  </div>
);
