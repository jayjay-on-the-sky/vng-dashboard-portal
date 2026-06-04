"use client";

import React from 'react';
import DeptShell from '@/components/shared/DeptShell';
import HrbpLdTabs from '@/components/shared/HrbpLdTabs';
import LdHero from '@/components/ld/LdHero';
import LdMetrics from '@/components/ld/LdMetrics';
import LdDetailedProgress from '@/components/ld/LdDetailedProgress';
import LdNextFocus from '@/components/ld/LdNextFocus';
import LdInnovation from '@/components/ld/LdInnovation';

const tabs = [
  { id: 'metrics', label: 'Metrics' },
  { id: 'programs', label: 'Programs' },
  { id: 'focus', label: 'Focus' },
  { id: 'innovation', label: 'Innovation' }
];

export default function LdDashboard() {
  return (
    <DeptShell>
      <div className="flex flex-col w-full bg-background">
        <HrbpLdTabs />
      </div>
      <div id="metrics">
        <LdHero />
        <LdMetrics />
      </div>

      <div id="programs" className="scroll-mt-24">
        <LdDetailedProgress />
      </div>

      <div id="focus" className="scroll-mt-24">
        <LdNextFocus />
      </div>

      <div id="innovation" className="scroll-mt-24">
        <LdInnovation />
      </div>
    </DeptShell>
  );
}
