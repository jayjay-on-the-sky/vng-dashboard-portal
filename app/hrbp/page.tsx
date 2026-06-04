import React from 'react';
import DeptShell from '@/components/shared/DeptShell';
import HrbpLdTabs from '@/components/shared/HrbpLdTabs';
import HrbpHero from '@/components/hrbp/HrbpHero';
import HrbpKpis from '@/components/hrbp/HrbpKpis';
import HrbpWorkforce from '@/components/hrbp/HrbpWorkforce';
import HrbpAttritionAndHiring from '@/components/hrbp/HrbpAttritionAndHiring';
import HrbpPrograms from '@/components/hrbp/HrbpPrograms';
import HrbpNextFocus from '@/components/hrbp/HrbpNextFocus';

export const metadata = {
  title: 'HRBP Dashboard | VNG Portal',
  description: 'HR Business Partner Monthly Report',
};

export default function HrbpPage() {
  const hrbpNav = [
    { label: "Overview", href: "#", active: true },
    { label: "Workforce", href: "#" },
    { label: "Turnover & Hiring", href: "#" },
    { label: "Programs", href: "#" },
  ];

  return (
    <DeptShell 
    >
      <div className="flex flex-col w-full min-h-screen bg-background">
        <HrbpLdTabs />
        <HrbpHero />
        <HrbpKpis />
        <HrbpWorkforce />
        <HrbpAttritionAndHiring />
        <HrbpPrograms />
        <HrbpNextFocus />
      </div>
    </DeptShell>
  );
}
