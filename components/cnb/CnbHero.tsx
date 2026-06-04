// components/cnb/CnbHero.tsx
import DashboardHero from '@/components/shared/DashboardHero'

export default function CnbHero() {
  return (
    <DashboardHero
      category="Compensation & Benefits · HR"
      name="Compensation & Benefits"
      description="Driving competitive rewards, ensuring compliance, and optimizing HR operations through data-driven insights and AI innovation."
      period="May 2026"
      accentColor="#92400E"
      kpis={[
        { label: 'Key Operations',   value: '4' },
        { label: 'AI Initiatives',   value: '3' },
        { label: 'Healthcare Cost',  value: '−10%',  unit: 'optimised' },
        { label: 'Process Saved',    value: '~70%',  unit: 'renewal time' },
      ]}
    />
  )
}
