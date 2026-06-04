import CnbHero from '@/components/cnb/CnbHero';
import CnbOperations from '@/components/cnb/CnbOperations';
import CnbAiInitiatives from '@/components/cnb/CnbAiInitiatives';

export default function CnbDashboardPage() {
  return (
    <div className="flex flex-col w-full min-h-screen">
      <CnbHero />
      <CnbOperations />
      <CnbAiInitiatives />
    </div>
  );
}
