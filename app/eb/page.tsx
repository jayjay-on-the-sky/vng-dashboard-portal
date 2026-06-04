import EbHero from '@/components/eb/EbHero';
import EbExecutiveSummary from '@/components/eb/EbExecutiveSummary';
import EbChannelPerformance from '@/components/eb/EbChannelPerformance';
import EbProjectPerformance from '@/components/eb/EbProjectPerformance';
import EbVnuProject from '@/components/eb/EbVnuProject';
import EbAiAdoption from '@/components/eb/EbAiAdoption';
import EbUpcoming from '@/components/eb/EbUpcoming';
import EbAppendix from '@/components/eb/EbAppendix';

export default function EbDashboardPage() {
  return (
    <div className="flex flex-col w-full min-h-screen">
      <EbHero />
      <EbExecutiveSummary />
      <EbChannelPerformance />
      <EbProjectPerformance />
      <EbVnuProject />
      <EbAiAdoption />
      <EbUpcoming />
      <EbAppendix />
    </div>
  );
}
