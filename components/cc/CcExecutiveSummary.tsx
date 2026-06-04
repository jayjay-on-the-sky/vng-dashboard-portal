import React from 'react';

const METRICS = [
  { value: '4', title: 'Corporate Visits', subtitle: '5/5 satisfaction', color: 'text-[#1A4A2E]' },
  { value: '15', title: 'Partners Engaged', subtitle: 'UpRace ecosystem', color: 'text-[#F05A22]' },
  { value: 'Top 5', title: 'WeChoice CSR', subtitle: '42,500 direct votes', color: 'text-[#1A4A2E]' },
  { value: '#1', title: 'SEO Ranking', subtitle: '18/20 keywords', color: 'text-[#F05A22]' },
  { value: '60%', title: 'Annual Report', subtitle: '2025 · on track', color: 'text-[#1A4A2E]' },
];

const PILLARS = [
  {
    title: 'PARTNERSHIP',
    icon: '★',
    headerColor: '#1A4A2E',
    items: [
      'Opened strategic tracks with institutional partners across government, industry, and international networks',
      'Built a warm corporate partner ecosystem primed for the first-ever Partners\' Day in Q2'
    ]
  },
  {
    title: 'PLATFORM',
    icon: '■',
    headerColor: '#F59E0B',
    items: [
      'Proactively identified and pursued awards opportunities across key industry platforms',
      'Advised and supported BUs through nominations — turning VNG\'s achievements into recognized industry credentials'
    ]
  },
  {
    title: 'PRODUCT',
    icon: '●',
    headerColor: '#10B981',
    items: [
      'Established vng.com.vn as the dominant corporate voice across Google Search',
      'Raised the bar for financial communications — delivering content that earns genuine investor engagement'
    ]
  }
];

export default function CcExecutiveSummary() {
  return (
    <section className="nb-section fill-canvas">
      <div className="container mx-auto px-4 md:px-6">

        <div className="mb-8">
          <h2 className="text-5xl md:text-6xl lg:text-[4.5rem] font-black uppercase tracking-tight border-none mb-4 text-[var(--t-orange)]">
            Executive Summary
          </h2>
          <div className="p-4 bg-[var(--t-canvas)] border-l-4 border-[#10B981] inline-block">
            <p className="text-[var(--t-ink-muted)] italic font-medium md:text-lg">
              Every partnership deepened. Every platform scaled. Every product published — each one serves a business purpose beyond visibility.
            </p>
          </div>
        </div>

        {/* Top Row: Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-5 nb-card mb-8">
          {METRICS.map((metric, idx) => (
            <div
              key={idx}
              className={`p-6 flex flex-col justify-center ${idx !== METRICS.length - 1 ? 'border-b md:border-b-0 md:border-r border-[var(--t-border)]' : ''}`}
            >
              <div className={`text-3xl lg:text-4xl font-black mb-2 tracking-tighter ${metric.color}`}>
                {metric.value}
              </div>
              <h3 className="text-sm font-bold text-[var(--t-ink)] uppercase tracking-widest mb-1">
                {metric.title}
              </h3>
              <p className="text-[11px] text-[var(--t-ink-muted)] font-medium">
                {metric.subtitle}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Row: Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PILLARS.map((pillar, idx) => (
            <div key={idx} className="nb-card flex flex-col h-full overflow-hidden">
              {/* Pillar Header */}
              <div
                className="px-4 py-3 border-b border-[var(--t-border-soft)] flex items-center gap-2"
                style={{ background: pillar.headerColor }}
              >
                <span className="text-white text-sm">{pillar.icon}</span>
                <h3 className="text-white font-bold uppercase tracking-widest text-sm">
                  {pillar.title}
                </h3>
              </div>
              {/* Pillar Content */}
              <div className="p-6 flex-1">
                <ul className="space-y-4">
                  {pillar.items.map((item, i) => (
                    <li key={i} className="flex gap-3 items-start">
                      <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ background: pillar.headerColor }}></span>
                      <p className="text-sm text-[var(--t-ink-muted)] font-medium leading-relaxed">
                        {item}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
