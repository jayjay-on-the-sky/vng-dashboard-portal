"use client";

import React from 'react';
import { motion } from 'framer-motion';

const ACCENT = '#92400E';

const AI_DATA = [
  {
    category: 'Communication',
    useCase:  'Fine-tune communication emails',
    tool:     'Claude',
    icon:     '✉',
    impact:   'Faster, clearer stakeholder communications with consistent tone',
  },
  {
    category: 'Report',
    useCase:  'Support with analysis and design',
    tool:     'Claude',
    icon:     '📊',
    impact:   'Reduced manual data compilation; richer visual reporting',
  },
  {
    category: 'Process',
    useCase:  'Visualise 100% process and workflow',
    tool:     'Claude',
    icon:     '🔄',
    impact:   'Full process visibility enabling bottleneck identification',
  },
];

export default function CnbAiInitiatives() {
  return (
    <section className="nb-section fill-canvas border-b-2 border-border">
      <div className="container mx-auto px-4 md:px-6">

        {/* Section Header */}
        <div className="mb-10">
          <h2 className="text-[4.5rem] leading-[0.95] font-black uppercase tracking-tight text-[var(--t-orange)]">
            AI<br />Initiatives
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {AI_DATA.map((item, idx) => (
            <motion.div
              key={idx}
              className="nb-card p-6 flex flex-col nb-card-hover"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.1, ease: [0.4, 0, 0.2, 1] }}
            >
              {/* Category header */}
              <div
                className="flex items-center justify-between px-4 py-3 -mx-6 -mt-6 mb-5"
                style={{ background: `linear-gradient(135deg, #1A1F3A, #232850)` }}
              >
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/60">
                  {item.category}
                </p>
                <span className="text-lg">{item.icon}</span>
              </div>

              {/* Use case */}
              <p className="text-base font-bold text-[var(--t-ink)] leading-snug mb-3">
                {item.useCase}
              </p>

              {/* Impact */}
              <p className="text-sm text-[var(--t-ink-muted)] font-medium leading-relaxed flex-1">
                {item.impact}
              </p>

              {/* Tool badge */}
              <div
                className="mt-5 pt-4 flex items-center justify-between"
                style={{ borderTop: '1px solid var(--t-border-soft)' }}
              >
                <span className="nb-label">Powered by</span>
                <span
                  className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 text-white"
                  style={{
                    background: `linear-gradient(135deg, ${ACCENT}, #B45309)`,
                    borderRadius: 'var(--r-pill)',
                    boxShadow: `0 2px 8px ${ACCENT}40`,
                  }}
                >
                  {item.tool}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Summary bar */}
        <motion.div
          className="mt-6 nb-card-warm px-6 py-4 flex items-center gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.35 }}
        >
          <span
            className="text-[10px] font-black uppercase tracking-[0.14em]"
            style={{ color: ACCENT }}
          >
            3 use cases
          </span>
          <span className="h-3 w-px bg-[var(--t-border)]" />
          <span className="text-sm font-medium text-[var(--t-ink-muted)]">
            All powered by Claude AI — covering communications, reporting, and end-to-end process visualisation across C&B operations.
          </span>
        </motion.div>
      </div>
    </section>
  );
}
