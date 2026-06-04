import DashboardHero from '@/components/shared/DashboardHero';

export default function HrgsHero() {
  return (
    <DashboardHero
      category="HR General Services · VNG Group"
      name="HR General Services"
      description="Workforce intelligence, HR system governance, and compliance operations — consolidated monthly view."
      period="May 2026"
      accentColor="#1a6b9e"
      kpis={[
        { label: 'Net Headcount',  value: '3,314' },
        { label: 'YTD Turnover',   value: '9.1%',  unit: '↓ vs 21.3% FY\'25' },
        { label: 'ATS Closure',    value: '46%',   unit: 'target 05 Jun' },
        { label: 'Cash Comp FC',   value: '2,998B', unit: 'VND · 98.3% plan' },
      ]}
    />
  );
}
