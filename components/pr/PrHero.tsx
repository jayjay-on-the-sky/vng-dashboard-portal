// components/pr/PrHero.tsx
import DashboardHero from '@/components/shared/DashboardHero'

export default function PrHero() {
  return (
    <DashboardHero
      category="Public Relations · CBC"
      name="Public Relations"
      description="Managing corporate communication, building media relationships, and protecting brand health."
      period="May 2026"
      accentColor="#1A1A2E"
      kpis={[
        { label: 'Total Projects',    value: '7'       },
        { label: 'Total Articles',    value: '194'     },
        { label: 'Media Value (VND)', value: '~3.49B'  },
        { label: 'Avg ROI',           value: '~3,372%' },
      ]}
    />
  )
}
