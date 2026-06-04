"use client";

import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import { motion } from 'framer-motion';

const JOB_FAMILY_OFFERS_DATA = [
  { bu: 'BO', Tech: 13, Product: 2, Marketing: 1, Data: 1, Sales: 0, Business: 26 },
  { bu: 'DB', Tech: 23, Product: 4, Marketing: 4, Data: 13, Sales: 6, Business: 3 },
  { bu: 'DC-STT', Tech: 0, Product: 0, Marketing: 0, Data: 0, Sales: 0, Business: 3 },
  { bu: 'INCT', Tech: 3, Product: 0, Marketing: 0, Data: 0, Sales: 0, Business: 2 },
  { bu: 'PY', Tech: 3, Product: 0, Marketing: 1, Data: 0, Sales: 1, Business: 5 },
  { bu: 'VRC', Tech: 6, Product: 1, Marketing: 0, Data: 0, Sales: 1, Business: 3 },
];

const HC_REPLACEMENT_DATA = [
  { bu: 'DB', NewHC: 37, Replacement: 16 },
  { bu: 'BO', NewHC: 25, Replacement: 18 },
  { bu: 'VRC', NewHC: 11, Replacement: 0 },
  { bu: 'PY', NewHC: 4, Replacement: 6 },
  { bu: 'INCT', NewHC: 5, Replacement: 0 },
  { bu: 'DC-STT', NewHC: 0, Replacement: 3 },
];

const cardStyle = "nb-card p-6 h-full flex flex-col";

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

// Job family stacked bar gradient definitions
const JOB_FAMILY_GRADS = [
  { id: 'jfBusiness', top: '#0E4A4A', bot: '#155E5E' },
  { id: 'jfSales', top: '#1A1F3A', bot: '#2D3561' },
  { id: 'jfData', top: '#155E5E', bot: '#1E7070' },
  { id: 'jfMarketing', top: '#FF8C42', bot: '#FFB07A' },
  { id: 'jfProduct', top: '#F05A22', bot: '#FF8050' },
  { id: 'jfTech', top: '#232850', bot: '#3A4080' },
];

export default function TaOfferBreakdownCharts() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

      {/* Offers by Job Family */}
      <motion.div
        className={cardStyle}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={cardVariants}
        transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
      >
        <h3 className="text-sm font-bold text-[var(--t-ink-muted)] uppercase tracking-wide mb-6">Offers by Job Family — By BU</h3>
        <div className="flex-1 w-full min-h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={JOB_FAMILY_OFFERS_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
              <defs>
                {JOB_FAMILY_GRADS.map(({ id, top, bot }) => (
                  <linearGradient key={id} id={id} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={top} stopOpacity={1} />
                    <stop offset="100%" stopColor={bot} stopOpacity={0.7} />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid strokeDasharray="0" vertical={false} stroke="var(--t-border)" strokeWidth={1} />
              <XAxis dataKey="bu" axisLine={false} tickLine={false} tick={{fill: '#6B7585', fontSize: 11}} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#6B7585', fontSize: 11}} />
              <Tooltip cursor={{fill: 'var(--t-warm-tint)'}} contentStyle={{ border: '1px solid var(--t-border)', borderRadius: 'var(--r-sm)', boxShadow: 'var(--e-2)', fontSize: 12, background: 'var(--t-surface)' }} />
              <Legend verticalAlign="bottom" wrapperStyle={{ paddingTop: '20px', fontSize: '12px' }} iconType="square" />
              <Bar dataKey="Business" stackId="a" fill="url(#jfBusiness)" strokeWidth={0} animationBegin={300} animationDuration={1400} animationEasing="ease-out" />
              <Bar dataKey="Sales" stackId="a" fill="url(#jfSales)" strokeWidth={0} animationBegin={300} animationDuration={1400} animationEasing="ease-out" />
              <Bar dataKey="Data" stackId="a" fill="url(#jfData)" strokeWidth={0} animationBegin={300} animationDuration={1400} animationEasing="ease-out" />
              <Bar dataKey="Marketing" stackId="a" fill="url(#jfMarketing)" strokeWidth={0} animationBegin={300} animationDuration={1400} animationEasing="ease-out" />
              <Bar dataKey="Product" stackId="a" fill="url(#jfProduct)" strokeWidth={0} animationBegin={300} animationDuration={1400} animationEasing="ease-out" />
              <Bar dataKey="Tech" stackId="a" fill="url(#jfTech)" strokeWidth={0} radius={[4, 4, 0, 0]} animationBegin={300} animationDuration={1400} animationEasing="ease-out" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* New vs Replacement */}
      <motion.div
        className={cardStyle}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={cardVariants}
        transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1], delay: 0.1 }}
      >
        <h3 className="text-sm font-bold text-[var(--t-ink-muted)] uppercase tracking-wide mb-6">Offers Breakdown By BU — New vs Replace</h3>
        <div className="flex-1 w-full min-h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={HC_REPLACEMENT_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
              <defs>
                <linearGradient id="gradNewHC" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0E4A4A" stopOpacity={1} />
                  <stop offset="100%" stopColor="#155E5E" stopOpacity={0.7} />
                </linearGradient>
                <linearGradient id="gradReplacement" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F05A22" stopOpacity={1} />
                  <stop offset="100%" stopColor="#FF8C42" stopOpacity={0.7} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="0" vertical={false} stroke="var(--t-border)" strokeWidth={1} />
              <XAxis dataKey="bu" axisLine={false} tickLine={false} tick={{fill: '#6B7585', fontSize: 11}} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#6B7585', fontSize: 11}} />
              <Tooltip cursor={{fill: 'var(--t-warm-tint)'}} contentStyle={{ border: '1px solid var(--t-border)', borderRadius: 'var(--r-sm)', boxShadow: 'var(--e-2)', fontSize: 12, background: 'var(--t-surface)' }} />
              <Legend verticalAlign="bottom" wrapperStyle={{ paddingTop: '20px', fontSize: '12px' }} iconType="square" />
              <Bar dataKey="NewHC" name="New HC" stackId="a" fill="url(#gradNewHC)" strokeWidth={0} animationBegin={300} animationDuration={1400} animationEasing="ease-out" />
              <Bar dataKey="Replacement" stackId="a" fill="url(#gradReplacement)" strokeWidth={0} radius={[4, 4, 0, 0]} animationBegin={300} animationDuration={1400} animationEasing="ease-out" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

    </div>
  );
}
