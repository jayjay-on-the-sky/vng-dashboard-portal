import React from 'react';

const ccColor = '#1A4A2E';

const PRIORITIES = [
  {
    id: '01',
    title: 'Annual Report 2025',
    badge: 'Finalize & Publish',
    accentColor: ccColor,
    bgLight: 'rgba(26,74,46,0.05)',
    metrics: [
      { val: '60%', sub: 'Done' },
      { val: 'Q2', sub: 'Target' }
    ],
    items: [
      'Complete remaining 40% of content & design',
      'Editorial review and final sign-off',
      'Publish to vng.com.vn for investors & partners',
      'Align with investor relations standards'
    ]
  },
  {
    id: '02',
    title: "UpRace Partners' Day",
    badge: 'First-Ever Flagship Event',
    accentColor: '#F59E0B',
    bgLight: 'rgba(245,158,11,0.05)',
    metrics: [
      { val: '15+', sub: 'Partners' },
      { val: 'MOU', sub: 'Signings' }
    ],
    items: [
      'Showcase UpRace Q1 impact to corporate partners',
      'Enable strategic MOU signings on the day',
      'Q1 warm-up activities set the foundation',
      'Community-to-Corporate pipeline activation'
    ]
  },
  {
    id: '03',
    title: 'Website Revamp & SEO',
    badge: 'IR Section + Tech Keywords',
    accentColor: '#10B981',
    bgLight: 'rgba(16,185,129,0.05)',
    metrics: [
      { val: '6mo', sub: 'SEO Push' },
      { val: 'AI', sub: 'Search Pilot' }
    ],
    items: [
      'Launch new IR section on vng.com.vn',
      '6-month technology keyword SEO campaign',
      'Pilot AI search optimization strategy',
      'Expand from 18/20 to full keyword domination'
    ]
  },
  {
    id: '04',
    title: 'Tier-1 Awards Application',
    badge: 'Fortune SEA 500 + Make in Vietnam',
    accentColor: '#E11D48',
    bgLight: 'rgba(225,29,72,0.05)',
    metrics: [
      { val: '2', sub: 'Awards' },
      { val: 'SEA', sub: 'Scope' }
    ],
    items: [
      'Fortune Southeast Asia 500 — full application',
      'Make in Vietnam award submission',
      "Strengthen VNG's regional brand recognition",
      'Align with refreshed Corporate Credentials'
    ]
  }
];

export default function CcPriorities() {
  return (
    <section className="nb-section fill-canvas">
      <div className="container mx-auto px-4 md:px-6">

        {/* Header */}
        <div className="mb-8">
          <h2 className="text-5xl md:text-6xl lg:text-[4.5rem] font-black uppercase tracking-tight border-none mb-4 text-[var(--t-orange)]">
            Q2 2026 — Strategic Priorities &amp; Next Steps
          </h2>
          <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--t-ink-muted)]">
            Looking Ahead
          </h4>
        </div>

        {/* Priorities Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {PRIORITIES.map((item, idx) => (
            <div
              key={idx}
              className="nb-card flex flex-col hover:-translate-y-1 transition-transform overflow-hidden"
              style={{ borderLeftColor: item.accentColor, borderLeftWidth: 3 }}
            >
              {/* Header */}
              <div
                className="p-4 border-b border-[var(--t-border)] flex justify-between items-center"
                style={{ background: item.bgLight }}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="w-7 h-7 flex items-center justify-center text-xs font-bold text-white"
                    style={{ background: item.accentColor, borderRadius: 'var(--r-pill)' }}
                  >
                    {item.id}
                  </span>
                  <h3 className="font-bold text-[var(--t-ink)]">{item.title}</h3>
                </div>
                <div
                  className="px-2 py-1 text-[10px] font-bold border"
                  style={{ color: item.accentColor, borderColor: item.accentColor }}
                >
                  {item.badge}
                </div>
              </div>

              {/* Body */}
              <div className="p-6">
                {/* Metrics */}
                <div className="flex gap-4 mb-6">
                  {item.metrics.map((metric, i) => (
                    <div
                      key={i}
                      className="flex flex-col items-center justify-center w-16 h-16 elev-1"
                      style={{
                        background: item.bgLight,
                        color: item.accentColor,
                        border: `1px solid ${item.accentColor}20`,
                        borderRadius: 'var(--r-sm)',
                      }}
                    >
                      <span className="text-xl font-black leading-none">{metric.val}</span>
                      <span className="text-[9px] uppercase tracking-wider font-bold mt-1 opacity-80">{metric.sub}</span>
                    </div>
                  ))}
                </div>

                {/* List Items */}
                <ul className="space-y-3">
                  {item.items.map((listItem, i) => (
                    <li key={i} className="flex gap-3 items-start">
                      <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ background: item.accentColor }}></span>
                      <p className="text-sm text-[var(--t-ink-muted)] font-medium">
                        {listItem}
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
