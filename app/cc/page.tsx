import CcHero from '@/components/cc/CcHero';
import CcExecutiveSummary from '@/components/cc/CcExecutiveSummary';
import CcPillars from '@/components/cc/CcPillars';
import CcPriorities from '@/components/cc/CcPriorities';

export default function CcDashboardPage() {
  return (
    <div className="flex flex-col w-full min-h-screen">
      <CcHero />
      <CcExecutiveSummary />
      <CcPillars />
      <CcPriorities />
    </div>
  );
}
