// components/cc/CcHero.tsx
import DashboardHero from '@/components/shared/DashboardHero'

export default function CcHero() {
  return (
    <DashboardHero
      category="Corporate Communications · CBC"
      name="Corporate Communications"
      description="Managing VNG's corporate narrative, fostering partnerships, and building digital presence through awards, content, and strategic media."
      period="Q1 2026"
      accentColor="#1A4A2E"
      kpis={[
        { label: 'Corporate Visits',       value: '4',    unit: 'delegations' },
        { label: 'WeChoice CSR Votes',     value: '42.5K' },
        { label: 'Keywords Ranked #1',     value: '18',   unit: '/ 20' },
        { label: 'Annual Report Progress', value: '60',   unit: '%' },
      ]}
    />
  )
}
