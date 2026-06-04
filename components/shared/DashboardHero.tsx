// components/shared/DashboardHero.tsx
// ─────────────────────────────────────────────────────────────────────────────
// Single hero layout used by every non-BIE dashboard.
// All visual decisions live here. Dashboards pass data only.
// ─────────────────────────────────────────────────────────────────────────────
import React from 'react'

export interface HeroKpi {
  label: string
  value: string
  unit?: string
}

export interface DashboardHeroProps {
  /** Short department category label, e.g. "HR · CBC" */
  category: string
  /** Department full name, e.g. "Talent Acquisition" */
  name: string
  /** One-line description */
  description: string
  /** Period badge text, e.g. "May 2026" */
  period: string
  /** Up to 4 hero KPIs shown in the right column */
  kpis: HeroKpi[]
  /** Signature accent hex — used on KPI values and accent strip */
  accentColor: string
}

export default function DashboardHero({
  category,
  name,
  description,
  period,
  kpis,
  accentColor,
}: DashboardHeroProps) {
  return (
    <section
      className="w-full bg-white"
      style={{ borderBottom: '1px solid var(--t-border-soft)' }}
    >
      <div className="container mx-auto px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* ── Left: identity ─────────────────────────────────── */}
          <div className="flex flex-col gap-6">

            {/* Badges row */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="nb-badge">DEPT PORTAL</span>
              <span
                className="inline-flex items-center px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white"
                style={{
                  background: `linear-gradient(135deg, ${accentColor} 0%, ${accentColor}CC 100%)`,
                  borderRadius: 'var(--r-pill)',
                  boxShadow: `0 2px 8px ${accentColor}40`,
                }}
              >
                {category}
              </span>
              <span
                className="inline-flex items-center px-3 py-1 text-[10px] font-semibold"
                style={{
                  background: 'rgba(20,24,33,0.05)',
                  borderRadius: 'var(--r-pill)',
                  color: 'var(--t-ink-muted)',
                }}
              >
                {period}
              </span>
            </div>

            {/* Department name */}
            <h1
              className="text-5xl md:text-6xl font-black uppercase tracking-tighter leading-[0.92] text-[var(--t-orange)]"
            >
              {name}
            </h1>

            {/* Description */}
            <p className="text-base font-medium leading-relaxed max-w-lg" style={{ color: 'var(--t-ink-muted)' }}>
              {description}
            </p>

            {/* Accent divider */}
            <div
              className="w-16 h-1"
              style={{
                background: `linear-gradient(90deg, ${accentColor} 0%, ${accentColor}55 100%)`,
                borderRadius: 'var(--r-pill)',
              }}
            />
          </div>

          {/* ── Right: KPI card ─────────────────────────────────── */}
          <div>
            <div
              className="nb-card p-0 overflow-hidden"
              style={{ borderRadius: 'var(--r-lg)' }}
            >
              {/* Card header strip */}
              <div
                className="px-6 py-4 flex items-center justify-between"
                style={{
                  background: 'linear-gradient(135deg, #1A1F3A 0%, #232850 100%)',
                }}
              >
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/60">
                  Key Metrics
                </span>
                <span
                  className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 text-white"
                  style={{
                    background: `${accentColor}33`,
                    borderRadius: 'var(--r-pill)',
                    border: `1px solid ${accentColor}55`,
                  }}
                >
                  {period}
                </span>
              </div>

              {/* KPI grid */}
              <div
                className="grid"
                style={{
                  gridTemplateColumns: kpis.length <= 2 ? '1fr 1fr' : kpis.length === 3 ? 'repeat(3, 1fr)' : 'repeat(2, 1fr)',
                }}
              >
                {kpis.map((kpi, i) => (
                  <div
                    key={i}
                    className="flex flex-col gap-1 p-5"
                    style={{
                      borderRight: (i % 2 === 0 && kpis.length > 2) || (i === 0 && kpis.length === 2) ? '1px solid var(--t-border-soft)' : undefined,
                      borderBottom: i < (kpis.length > 2 ? kpis.length - 2 : 0) ? '1px solid var(--t-border-soft)' : undefined,
                    }}
                  >
                    <span
                      className="text-3xl font-black leading-none tabular-nums"
                      style={{ color: accentColor }}
                    >
                      {kpi.value}
                      {kpi.unit && (
                        <span className="text-sm font-medium ml-1" style={{ color: 'var(--t-ink-muted)' }}>
                          {kpi.unit}
                        </span>
                      )}
                    </span>
                    <span className="text-[11px] font-medium" style={{ color: 'var(--t-ink-muted)' }}>
                      {kpi.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
