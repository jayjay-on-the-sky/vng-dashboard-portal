"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { UserMinus, Target, Filter } from 'lucide-react';

// Total = 25 exits; max bar height = 140px
const BAR_MAX = 140;
const TOTAL_EXITS = 25;

const VS_H = Math.round((18 / TOTAL_EXITS) * BAR_MAX); // 101px
const IS_H = Math.round((7 / TOTAL_EXITS) * BAR_MAX); // 39px

const FUNNEL = [
  { label: 'Requests Opened', value: 54, pct: 100, color: 'linear-gradient(90deg, #3D1A5C, #5E2A8C)' },
  { label: 'Requests Done', value: 44, pct: 81.5, color: 'linear-gradient(90deg, #F05A22, #FF8C42)' },
  { label: 'In Progress', value: 10, pct: 18.5, color: 'linear-gradient(90deg, #6B7585, #9CA3B0)' },
];

const card = "nb-card overflow-hidden mb-6";
const headerBar = { background: 'linear-gradient(135deg, #1A1F3A 0%, #232850 100%)' };
const sectionLabel = "text-[9px] font-extrabold uppercase tracking-[0.18em]";

export default function HrbpAttritionAndHiring() {
  return (
    <section className="nb-section fill-canvas">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* ── Attrition ─────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          >
            {/* Section label */}
            <div className="mb-10 flex flex-col gap-2">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--t-orange)]">A4 · Turnover Rate</p>
              <h2 className="text-5xl md:text-6xl lg:text-[4.5rem] font-black uppercase tracking-tight border-none mb-4 text-[var(--t-orange)]">
                Attrition
              </h2>
            </div>

            <div className={card}>
              {/* Card header */}
              <div className="px-5 py-3 flex items-center gap-2" style={headerBar}>
                <UserMinus className="w-3.5 h-3.5 text-white/60" />
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/60">Attrition</p>
                <span className="ml-auto text-[10px] font-semibold text-white/40">YTD Jan–May 2026</span>
              </div>

              <div className="px-5 py-5">
                <p className="text-sm font-bold text-[var(--t-ink)] mb-1">VS / IS Breakdown</p>
                <p className="text-xs text-[var(--t-ink-muted)] mb-6">All departments · 25 total exits</p>

                {/* Bar chart — explicit pixel heights, no percentage */}
                <div className="flex items-end gap-8 justify-center" style={{ height: BAR_MAX + 40 }}>
                  {[
                    { label: 'VS', value: 18, h: VS_H, grad: 'linear-gradient(180deg, #3D1A5C, #5E2A8C)', delay: 0.3 },
                    { label: 'IS', value: 7, h: IS_H, grad: 'linear-gradient(180deg, #F05A22, #FF8C42)', delay: 0.45 },
                  ].map(bar => (
                    <div key={bar.label} className="flex flex-col items-center gap-2 w-20">
                      {/* Value above bar */}
                      <span className="text-2xl font-black" style={{ color: '#1A1F3A' }}>{bar.value}</span>
                      {/* Bar */}
                      <motion.div
                        className="w-full rounded-t-lg"
                        style={{ background: bar.grad }}
                        initial={{ height: 0 }}
                        whileInView={{ height: bar.h }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: bar.delay, ease: [0.4, 0, 0.2, 1] }}
                      />
                      {/* Label */}
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--t-ink-muted)]">
                        {bar.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Callout */}
                <div
                  className="mt-4 px-4 py-3 text-xs font-medium leading-relaxed"
                  style={{
                    background: 'linear-gradient(135deg, #FFF8F5, #FFF3EE)',
                    borderRadius: 'var(--r-sm)',
                    borderLeft: '3px solid #3D1A5C',
                    color: 'var(--t-ink-muted)',
                  }}
                >
                  Turnover concentrated in{' '}
                  <strong style={{ color: 'var(--t-ink)' }}>AF (5 exits), FA (4 exits), LG (3 exits)</strong>.
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── Hiring ────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="mb-10 flex flex-col gap-2 mt-8 lg:mt-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--t-orange)]">A5 · Recruitment Efficiency</p>
              <h2 className="text-5xl md:text-6xl lg:text-[4.5rem] font-black uppercase tracking-tight border-none mb-4 text-[var(--t-orange)]">
                Hiring
              </h2>
            </div>

            {/* Hiring funnel */}
            <div className={card}>
              <div className="px-5 py-3 flex items-center gap-2" style={headerBar}>
                <Filter className="w-3.5 h-3.5 text-white/60" />
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/60">Hiring Funnel</p>
                <span className="ml-auto text-[10px] font-semibold text-white/40">OAR 81.5%</span>
              </div>

              <div className="px-5 py-5 space-y-4">
                {FUNNEL.map((row, i) => (
                  <div key={row.label} className="flex items-center gap-3">
                    <span className="w-36 text-xs font-semibold shrink-0 text-[var(--t-ink-muted)]">{row.label}</span>
                    <div className="flex-1 h-5 rounded-full overflow-hidden" style={{ background: 'rgba(20,24,33,0.07)' }}>
                      <motion.div
                        className="h-full rounded-full flex items-center px-2"
                        style={{ background: row.color }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${row.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, delay: 0.3 + i * 0.12, ease: [0.4, 0, 0.2, 1] }}
                      />
                    </div>
                    <span className="w-7 text-right text-xs font-black shrink-0" style={{ color: 'var(--t-ink)' }}>
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Critical roles */}
            <div className={card}>
              <div className="px-5 py-3 flex items-center gap-2" style={headerBar}>
                <Target className="w-3.5 h-3.5 text-white/60" />
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/60">Critical Roles</p>
              </div>
              <div className="px-5 py-5">
                <p className="text-xs font-medium text-[var(--t-ink-muted)] mb-3">Positions requiring priority attention</p>
                <div
                  className="px-4 py-3 text-xs font-medium leading-relaxed"
                  style={{
                    background: 'linear-gradient(135deg, #FFF8F5, #FFF3EE)',
                    borderRadius: 'var(--r-sm)',
                    borderLeft: '3px solid #e03b3b',
                    color: 'var(--t-ink-muted)',
                  }}
                >
                  A4B at <strong style={{ color: 'var(--t-ink)' }}>FC 36 vs AP26 44 FTE (−8 gap)</strong> — most critical HC gap, requires immediate pipeline acceleration.
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
