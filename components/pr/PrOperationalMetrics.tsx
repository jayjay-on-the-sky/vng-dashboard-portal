import React from 'react';

interface Metric {
  label: string;
  value: string;
  subtext: string;
  highlight?: boolean;   // navy header strip + large value
  span?: number;
}

const METRICS: Metric[] = [
  // ROW 1
  {
    label: 'TOTAL PROJECTS',
    value: '7',
    subtext: 'May 2026',
  },
  {
    label: 'TOTAL ARTICLES',
    value: '194',
    subtext: 'All formats, 7 projects',
  },
  {
    label: 'PRESS RELEASES ISSUED',
    value: '7',
    subtext: 'Across all 7 projects',
  },
  {
    label: 'TOTAL MEDIA VALUE SAVING',
    value: '3.49B',
    subtext: 'VND estimated - 7 projects',
    highlight: true,
  },
  {
    label: 'TOTAL EARNED RATE',
    value: '51.5%',
    subtext: '100 of 194 articles are organic earned',
  },
  {
    label: 'AVERAGE ROI',
    value: '~3,372%',
    subtext: '1M spent -> ~8.2M media value',
  },

  // ROW 2
  {
    label: 'HIGHEST ROI',
    value: '7,950%',
    subtext: 'Q1 2026 - 8M spent -> 644M value',
  },
  {
    label: 'POSITIVE SENTIMENT',
    value: '99.1%',
    subtext: '192 of 194 articles positive (2 negative in Q1 2026)',
    highlight: true,
    span: 2,
  },

  // ROW 3
  {
    label: 'TOP-TIER OUTLETS',
    value: '46+',
    subtext: 'Unique top-tier outlets covered',
  },
  {
    label: 'FEATURED ON GOV. FANPAGE',
    value: '3 times',
    subtext: 'Within one week (May 1-11, 2026)',
  },
  {
    label: 'INTERNATIONAL ARTICLES',
    value: '7+',
    subtext: 'DealStreet, TechinAsia, TechNode, VOV EN, VNA...',
  },
  {
    label: 'TV BROADCAST SECURED',
    value: '6+',
    subtext: 'HTV, VTV, HTV9, HTV Thể Thao, SCTV...',
  },
  {
    label: 'TOTAL ARTICLES VIA PRESS RELEASE',
    value: '68',
    subtext: 'Press release coverage across 7 projects',
  },
  {
    label: 'TOTAL ARTICLES PITCHING',
    value: '14',
    subtext: 'Pitching coverage (GameVerse & PTT)',
  },

  // ROW 4
  {
    label: 'TOTAL ARTICLES BOOKING',
    value: '7',
    subtext: 'Paid placements',
  },
  {
    label: 'TOTAL ARTICLES EARNED',
    value: '100',
    subtext: 'Organic & earned media',
  },
];

function StandardCard({ metric }: { metric: Metric }) {
  return (
    <div className={`nb-card p-5 flex flex-col gap-3${metric.span === 2 ? ' col-span-2' : ''}`}>
      {/* top accent strip */}
      <div
        className="w-8 h-1 rounded-full"
        style={{ background: 'linear-gradient(90deg, #F05A22, #FF8C42)' }}
      />
      <p className="nb-label">{metric.label}</p>
      <p className="text-4xl font-black tracking-tight" style={{ color: '#F05A22' }}>
        {metric.value}
      </p>
      {metric.subtext && (
        <p className="text-xs font-medium text-[var(--t-ink-muted)]">{metric.subtext}</p>
      )}
    </div>
  );
}

function HighlightCard({ metric }: { metric: Metric }) {
  return (
    <div className={`nb-card overflow-hidden${metric.span === 2 ? ' col-span-2' : ''}`}>
      <div
        className="px-5 py-3"
        style={{ background: 'linear-gradient(135deg, #1A1F3A 0%, #232850 100%)' }}
      >
        <p className="text-[10px] font-bold uppercase tracking-widest text-white/60">
          {metric.label}
        </p>
      </div>
      <div className="p-5">
        <p className="text-5xl font-black tracking-tight" style={{ color: '#F05A22' }}>
          {metric.value}
        </p>
        <p className="text-sm font-medium text-[var(--t-ink-muted)] mt-1">{metric.subtext}</p>
      </div>
    </div>
  );
}

export default function PrOperationalMetrics() {
  return (
    <section className="nb-section fill-canvas border-t border-[rgba(20,24,33,0.08)]">
      <div className="container mx-auto px-4 md:px-6">

        <div className="mb-8">
          <h2 className="text-5xl md:text-6xl lg:text-[4.5rem] font-black uppercase tracking-tight border-none mb-4 text-[var(--t-orange)]">
            Consolidated Metrics
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 auto-rows-min">
          {METRICS.map((metric, idx) =>
            metric.highlight ? (
              <HighlightCard key={idx} metric={metric} />
            ) : (
              <StandardCard key={idx} metric={metric} />
            )
          )}
        </div>

      </div>
    </section>
  );
}
