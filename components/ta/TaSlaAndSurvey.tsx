"use client";

import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts';
import { motion } from 'framer-motion';

const SLA_DATA = [
  { name: 'VRC', value: 9 },
  { name: 'DB', value: 16 },
  { name: 'PY', value: 19 },
  { name: 'INCT', value: 19 },
  { name: 'DC-STT', value: 20 },
  { name: 'BO', value: 25 },
].reverse(); // Reverse so BO is on top like the image

// Colour thresholds for SLA bars (low=green, mid=teal, high=orange)
const slaColor = (val: number) => {
  if (val < 12) return 'url(#hbarGradGreen)';
  if (val > 22) return 'url(#hbarGradOrange)';
  return 'url(#hbarGrad)';
};

const SURVEY_DATA = [
  { bu: 'VRC', score: '5.00', stars: 5, context: 'Excellent', badgeStyle: { background: 'rgba(16,185,129,0.15)', color: '#065F46', borderRadius: 'var(--r-pill)' } },
  { bu: 'DC-STT', score: '5.00', stars: 5, context: 'Excellent', badgeStyle: { background: 'rgba(16,185,129,0.15)', color: '#065F46', borderRadius: 'var(--r-pill)' } },
  { bu: 'INCT', score: '5.00', stars: 5, context: 'Excellent', badgeStyle: { background: 'rgba(16,185,129,0.15)', color: '#065F46', borderRadius: 'var(--r-pill)' } },
  { bu: 'BO', score: '4.77', stars: 4.77, context: 'Very Good', badgeStyle: { background: 'rgba(16,185,129,0.10)', color: '#065F46', borderRadius: 'var(--r-pill)' } },
  { bu: 'PY', score: '4.60', stars: 4.60, context: 'Very Good', badgeStyle: { background: 'rgba(16,185,129,0.10)', color: '#065F46', borderRadius: 'var(--r-pill)' } },
  { bu: 'DB', score: '4.57', stars: 4.57, context: 'Very Good', badgeStyle: { background: 'rgba(16,185,129,0.10)', color: '#065F46', borderRadius: 'var(--r-pill)' } },
];

const cardStyle = "nb-card p-6 h-full flex flex-col";

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

function renderStars(rating: number) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) {
      stars.push(<span key={i} className="text-yellow-400">★</span>);
    } else if (rating >= i - 0.5) {
      stars.push(<span key={i} className="text-yellow-400">½</span>);
    } else {
      stars.push(<span key={i} style={{ color: 'var(--t-border)' }}>★</span>);
    }
  }
  return <div className="flex gap-1 text-lg">{stars}</div>;
}

export default function TaSlaAndSurvey() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

      {/* SLA Chart */}
      <motion.div
        className={cardStyle}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={cardVariants}
        transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
      >
        <h3 className="text-sm font-bold text-[var(--t-ink-muted)] uppercase tracking-wide mb-6">Avg SLA By BU (Days)</h3>
        <div className="flex-1 w-full min-h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={SLA_DATA} layout="vertical" margin={{ top: 10, right: 30, left: -20, bottom: 20 }}>
              <defs>
                {/* Horizontal gradients — left to right */}
                <linearGradient id="hbarGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#0E4A4A" stopOpacity={1} />
                  <stop offset="100%" stopColor="#155E5E" stopOpacity={0.75} />
                </linearGradient>
                <linearGradient id="hbarGradGreen" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#155E5E" stopOpacity={1} />
                  <stop offset="100%" stopColor="#1E7070" stopOpacity={0.75} />
                </linearGradient>
                <linearGradient id="hbarGradOrange" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#F05A22" stopOpacity={1} />
                  <stop offset="100%" stopColor="#FF8C42" stopOpacity={0.75} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="0" horizontal={false} stroke="var(--t-border)" strokeWidth={1} />
              <XAxis type="number" axisLine={false} tickLine={false} tick={{fill: '#6B7585', fontSize: 11}} />
              <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#6B7585', fontSize: 11}} />
              <Tooltip cursor={{fill: 'var(--t-warm-tint)'}} contentStyle={{ border: '1px solid var(--t-border)', borderRadius: 'var(--r-sm)', boxShadow: 'var(--e-2)', fontSize: 12, background: 'var(--t-surface)' }} formatter={(val: any) => [`${val} Days`, 'SLA']} />
              <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={24} strokeWidth={0}
                animationBegin={300} animationDuration={1400} animationEasing="ease-out"
              >
                {SLA_DATA.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={slaColor(entry.value)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Survey Table */}
      <motion.div
        className={cardStyle}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={cardVariants}
        transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1], delay: 0.1 }}
      >
        <h3 className="text-sm font-bold text-[var(--t-ink-muted)] uppercase tracking-wide mb-6">Hiring Manager Survey Score By BU (Avg /5)</h3>
        <div className="flex-1 w-full">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-[#0E4A4A] text-white">
                <th className="px-4 py-3 font-bold rounded-tl-md">BU</th>
                <th className="px-4 py-3 font-bold text-center">Score</th>
                <th className="px-4 py-3 font-bold text-center">Rating</th>
                <th className="px-4 py-3 font-bold text-center rounded-tr-md">Context</th>
              </tr>
            </thead>
            <tbody>
              {SURVEY_DATA.map((row, i) => (
                <tr key={i} className="border-b border-[var(--t-border-soft)] last:border-0" style={{ cursor: 'default' }}>
                  <td className="px-4 py-3 font-bold text-[var(--t-ink)]">{row.bu}</td>
                  <td className="px-4 py-3 text-center text-[var(--t-ink-muted)]">{row.score}</td>
                  <td className="px-4 py-3 flex justify-center">{renderStars(row.stars)}</td>
                  <td className="px-4 py-3 text-center">
                    <span className="px-2 py-1 text-xs font-bold" style={row.badgeStyle}>
                      {row.context}
                    </span>
                  </td>
                </tr>
              ))}
              <tr className="border-t-2 border-[var(--t-border)]" style={{ background: 'var(--t-canvas)' }}>
                <td className="px-4 py-4 font-black text-[var(--t-ink)]">Overall Avg</td>
                <td className="px-4 py-4 text-center font-bold text-[var(--t-ink)]">4.70</td>
                <td className="px-4 py-4 flex justify-center">{renderStars(4.7)}</td>
                <td className="px-4 py-4 text-center">
                  <span className="px-2 py-1 text-xs font-bold" style={{ background: 'var(--t-border)', color: 'var(--t-ink-muted)', borderRadius: 'var(--r-pill)' }}>
                    57 surveys
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </motion.div>

    </div>
  );
}
