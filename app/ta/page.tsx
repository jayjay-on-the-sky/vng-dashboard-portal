import React from 'react';
import DeptShell from '@/components/shared/DeptShell';
import TaHero from '@/components/ta/TaHero';
import TaOperationalMetrics from '@/components/ta/TaOperationalMetrics';
import TaProgramsAndProjects from '@/components/ta/TaProgramsAndProjects';
import TaInnovationAndAi from '@/components/ta/TaInnovationAndAi';
import TaNextFocus from '@/components/ta/TaNextFocus';
import TaAppendix from '@/components/ta/TaAppendix';

export const metadata = {
  title: 'TA Dashboard | VNG Portal',
  description: 'Talent Acquisition Dashboard',
};

export default function TaDashboardPage() {
  return (
    <DeptShell>
      <div className="flex flex-col w-full min-h-screen bg-background">
        <TaHero />
        <TaOperationalMetrics />
        <TaProgramsAndProjects />
        <TaInnovationAndAi />
        <TaNextFocus />
        <TaAppendix />
      </div>
    </DeptShell>
  );
}
