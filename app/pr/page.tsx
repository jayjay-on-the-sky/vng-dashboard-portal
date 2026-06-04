import PrHero from '@/components/pr/PrHero';
import PrTabbedContent from '@/components/pr/PrTabbedContent';

export default function PrDashboardPage() {
  return (
    <div className="flex flex-col w-full min-h-screen">
      <PrHero />
      <PrTabbedContent />
    </div>
  );
}
