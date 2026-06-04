"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ACCENT = '#92400E';

const OPERATIONS = [
  {
    id: '01',
    project: 'Healthcare Renewal',
    status: 'Completed',
    highlights: [
      'Extended contract with current Broker (WTW) & Insurer (PJICO)',
      'First year to grant benefit for Talentnet Collaborator',
      'First year to extend coverage to Same Sex Partner',
      'First year to integrate Flexi Fund to L3.3 and above',
    ],
    kpis: [
      { label: 'Cost',    value: '−10%',  desc: 'optimised vs last year premium' },
      { label: 'Process', value: '~70%',  desc: 'simplified renewal time & involvement' },
      { label: 'Benefit', value: 'NEW',   desc: 'Flexi Benefit initiative launched' },
    ],
  },
  {
    id: '02',
    project: 'ESOP',
    status: 'In Progress',
    highlights: [
      'Expat: issued VNGL Shares Cert up to Exercise Batch of Jan/2026',
      'Local: issued Share Cert up to Jan/2025',
      'Pending: Offshore ESOP Policy (LG checking with Walker)',
      'Pending: Register for Exercise Batch Jul/2025–Jan/2026',
    ],
    kpis: [
      { label: 'Accuracy', value: '100%', desc: 'data correctness ensured' },
      { label: 'SLA',      value: 'MET',  desc: 'per LG/CIS requirements' },
    ],
  },
  {
    id: '03',
    project: 'Government Audit',
    status: 'In Progress',
    highlights: [
      'Social Insurance Audit: Zingplay — DONE',
      'Tax audit in progress: EPI (Hanoi), Adtima, VNG',
    ],
    kpis: [
      { label: 'SI Audit', value: 'PASSED', desc: 'Zingplay Social Insurance audit' },
    ],
  },
  {
    id: '04',
    project: 'Salary Review',
    status: 'In Progress',
    highlights: [
      'By 26/Jun: confirm ESOP Pool for BU',
      'By 30/Jun: confirm ESOP Pool & Increment Cash Pool for CP',
      'By 24/Jul: confirm Promotion for L3.3 & above',
      'By 24/Jul: approve Final for CP',
    ],
    kpis: [],
  },
];

const STATUS_STYLE: Record<string, { bg: string; text: string; dot: string }> = {
  Completed:    { bg: 'rgba(16,185,129,0.10)', text: '#065F46', dot: '#10B981' },
  'In Progress': { bg: 'rgba(146,64,14,0.08)',  text: ACCENT,   dot: '#F59E0B' },
};

export default function CnbOperations() {
  const [expanded, setExpanded] = useState<string | null>('01');

  return (
    <section className="nb-section fill-canvas border-b-2 border-border">
      <div className="container mx-auto px-4 md:px-6">

        {/* Section Header */}
        <div className="mb-10">
          <h2 className="text-[4.5rem] leading-[0.95] font-black uppercase tracking-tight text-[var(--t-orange)]">
            Key<br />Operations
          </h2>
        </div>

        <div className="space-y-4">
          {OPERATIONS.map((op, i) => {
            const isOpen = expanded === op.id;
            const s = STATUS_STYLE[op.status];

            return (
              <motion.div
                key={op.id}
                className="nb-card overflow-hidden"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08, ease: [0.4, 0, 0.2, 1] }}
              >
                {/* Clickable header */}
                <button
                  className="w-full flex items-center gap-4 px-6 py-4 text-left transition-colors"
                  style={{ background: isOpen ? 'var(--t-warm-tint)' : undefined }}
                  onClick={() => setExpanded(isOpen ? null : op.id)}
                >
                  <span
                    className="text-[11px] font-black shrink-0 w-8 h-8 flex items-center justify-center text-white"
                    style={{ background: `linear-gradient(135deg, ${ACCENT}, #B45309)`, borderRadius: 'var(--r-sm)' }}
                  >
                    {op.id}
                  </span>

                  <span className="flex-1 text-base font-bold text-[var(--t-ink)]">{op.project}</span>

                  <span
                    className="text-[10px] font-bold uppercase tracking-[0.1em] px-3 py-1 shrink-0 flex items-center gap-1.5"
                    style={{ background: s.bg, color: s.text, borderRadius: 'var(--r-pill)' }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: s.dot }} />
                    {op.status}
                  </span>

                  <svg
                    className="w-4 h-4 shrink-0 text-[var(--t-ink-muted)] transition-transform duration-200"
                    style={{ transform: isOpen ? 'rotate(180deg)' : 'none' }}
                    fill="none" viewBox="0 0 16 16"
                  >
                    <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>

                {/* Expandable body */}
                {isOpen && (
                  <div className="px-6 pb-6" style={{ borderTop: '1px solid var(--t-border-soft)' }}>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-5">
                      <div className="lg:col-span-2">
                        <p className="nb-label mb-3">Updates</p>
                        <ul className="space-y-2">
                          {op.highlights.map((h, j) => (
                            <li key={j} className="flex items-start gap-2.5 text-sm text-[var(--t-ink-muted)] font-medium leading-relaxed">
                              <span className="w-1.5 h-1.5 rounded-full shrink-0 mt-2" style={{ background: ACCENT }} />
                              {h}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {op.kpis.length > 0 && (
                        <div>
                          <p className="nb-label mb-3">KPIs</p>
                          <div className="space-y-3">
                            {op.kpis.map((kpi, k) => (
                              <div key={k} className="nb-card-sm p-3">
                                <p className="nb-label mb-1">{kpi.label}</p>
                                <p className="text-2xl font-black leading-none" style={{ color: ACCENT }}>{kpi.value}</p>
                                <p className="text-xs text-[var(--t-ink-muted)] mt-1">{kpi.desc}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
