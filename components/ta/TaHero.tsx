// components/ta/TaHero.tsx
import DashboardHero from '@/components/shared/DashboardHero'

export default function TaHero() {
  return (
    <DashboardHero
      category="Talent Acquisition · Corporate Division"
      name="Talent Acquisition"
      description="Building VNG's talent pipeline through strategic hiring, Matchmaker referral programs, and university career partnerships."
      period="May 2026 (YTD)"
      accentColor="#0E4A4A"
      kpis={[
        { label: 'Total Offers (YTD)',   value: '125', unit: 'TA Hires: 87 (70%)' },
        { label: 'In-Progress Requests', value: '27', unit: '2 overdue >3 mo' },
        { label: 'Avg SLA (Req → Offer)',value: '20', unit: 'days' },
        { label: 'HM Survey Score',      value: '4.7', unit: '/ 5' },
      ]}
    />
  )
}
