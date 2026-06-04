import React from 'react';
import DeptShell from '@/components/shared/DeptShell';
import HrgsHero from '@/components/hrms/HrgsHero';
import HrgsWorkforce from '@/components/hrms/HrgsWorkforce';

export const metadata = {
  title: 'HRGS Dashboard | VNG Portal',
  description: 'HR General Services — Workforce, Systems & Governance · May 2026',
};

export default function HrgsPage() {
  return (
    <DeptShell>
      <div className="flex flex-col w-full min-h-screen bg-background">
        <HrgsHero />
        <HrgsWorkforce />
      </div>
    </DeptShell>
  );
}
