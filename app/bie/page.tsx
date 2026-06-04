import BieHero from '@/components/bie/BieHero';
import BieExecutiveSummary from '@/components/bie/BieExecutiveSummary';
import BieHighlightedProjects from '@/components/bie/BieHighlightedProjects';
import BieNextMonthFocus from '@/components/bie/BieNextMonthFocus';
import BieAiInnovation from '@/components/bie/BieAiInnovation';
import BieAppendix from '@/components/bie/BieAppendix';

export default function BieDashboardPage() {
  return (
    <div className="flex flex-col w-full min-h-screen">
      <BieHero />
      <BieExecutiveSummary />
      <BieHighlightedProjects />
      <BieNextMonthFocus />
      <BieAiInnovation />
      <BieAppendix />
    </div>
  );
}
