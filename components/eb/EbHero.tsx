// components/eb/EbHero.tsx
import DashboardHero from '@/components/shared/DashboardHero'

export default function EbHero() {
  return (
    <DashboardHero
      category="Employer Brand · CBC"
      name="Employer Branding"
      description="Shaping VNG's reputation as a premier workplace through talent attraction, Life at VNG initiatives, and university partnerships."
      period="May 2026"
      accentColor="#1B2A4A"
      kpis={[
        { label: 'Total Social Followers', value: '653K' },
        { label: 'New Followers (May)',     value: '+10.1K' },
        { label: 'Total Reach',            value: '1.1M' },
        { label: 'Active Projects',        value: '16+' },
      ]}
    />
  )
}
