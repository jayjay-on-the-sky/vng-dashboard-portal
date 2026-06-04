"use client";

import React from 'react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend, Cell } from 'recharts';
import { motion } from 'framer-motion';

const MONTHLY_TREND = [
  { name: 'Jan', value: 14 },
  { name: 'Feb', value: 16 },
  { name: 'Mar', value: 29 },
  { name: 'Apr', value: 46 },
  { name: 'May', value: 20 },
];

const BU_MONTHLY_TREND = [
  { name: 'Jan', DB: 9, BO: 0, VRC: 1, PY: 2, INCT: 2, DCSTT: 0 },
  { name: 'Feb', DB: 4, BO: 8, VRC: 2, PY: 1, INCT: 1, DCSTT: 0 },
  { name: 'Mar', DB: 6, BO: 12, VRC: 5, PY: 3, INCT: 1, DCSTT: 2 },
  { name: 'Apr', DB: 25, BO: 14, VRC: 2, PY: 3, INCT: 1, DCSTT: 1 },
  { name: 'May', DB: 9, BO: 9, VRC: 1, PY: 1, INCT: 0, DCSTT: 0 },
];

const BU_YTD = [
  { name: 'DB', value: 53 },
  { name: 'BO', value: 43 },
  { name: 'VRC', value: 11 },
  { name: 'PY', value: 10 },
  { name: 'INCT', value: 5 },
  { name: 'DC-STT', value: 3 },
];

const GRAD_IDS = ['#0E4A4A', '#F05A22', '#1A1F3A', '#155E5E', '#FF8C42', '#232850'];

const cardStyle = "nb-card p-6 h-full flex flex-col";

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const BU_LINE_COLORS: Record<string, string> = {
  DB: '#0E4A4A',
  BO: '#F05A22',
  VRC: '#155E5E',
  PY: '#FF8C42',
  INCT: '#1A1F3A',
  DCSTT: '#232850',
};

export default function TaOfferTrendCharts() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

      {/* Monthly Offer Trend */}
      <motion.div
        className={cardStyle}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={cardVariants}
        transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
      >
        <h3 className="text-sm font-bold text-[var(--t-ink-muted)] uppercase tracking-wide mb-6">Monthly Offer Trend (Jan–May 2026)</h3>
        <div className="flex-1 w-full min-h-[250px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={MONTHLY_TREND} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="areaGradTeal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0E4A4A" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#0E4A4A" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="0" vertical={false} stroke="var(--t-border)" strokeWidth={1} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6B7585', fontSize: 11}} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#6B7585', fontSize: 11}} />
              <Tooltip cursor={{fill: 'var(--t-warm-tint)'}} contentStyle={{ border: '1px solid var(--t-border)', borderRadius: 'var(--r-sm)', boxShadow: 'var(--e-2)', fontSize: 12, background: 'var(--t-surface)' }} />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#0E4A4A"
                strokeWidth={2.5}
                fill="url(#areaGradTeal)"
                dot={{ r: 4, fill: '#0E4A4A', strokeWidth: 0 }}
                activeDot={{ r: 6, fill: '#F05A22', strokeWidth: 0 }}
                animationBegin={200}
                animationDuration={1600}
                animationEasing="ease-out"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Offers by BU Monthly Trend */}
      <motion.div
        className={cardStyle}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={cardVariants}
        transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1], delay: 0.1 }}
      >
        <h3 className="text-sm font-bold text-[var(--t-ink-muted)] uppercase tracking-wide mb-6">Offers by BU — Monthly Trend</h3>
        <div className="flex-1 w-full min-h-[250px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={BU_MONTHLY_TREND} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="areaDB" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0E4A4A" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="#0E4A4A" stopOpacity={0.01} />
                </linearGradient>
                <linearGradient id="areaBO" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F05A22" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="#F05A22" stopOpacity={0.01} />
                </linearGradient>
                <linearGradient id="areaVRC" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#155E5E" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="#155E5E" stopOpacity={0.01} />
                </linearGradient>
                <linearGradient id="areaPY" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FF8C42" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="#FF8C42" stopOpacity={0.01} />
                </linearGradient>
                <linearGradient id="areaINCT" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1A1F3A" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="#1A1F3A" stopOpacity={0.01} />
                </linearGradient>
                <linearGradient id="areaDCSTT" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#232850" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#232850" stopOpacity={0.01} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="0" vertical={false} stroke="var(--t-border)" strokeWidth={1} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6B7585', fontSize: 11}} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#6B7585', fontSize: 11}} />
              <Tooltip cursor={{fill: 'var(--t-warm-tint)'}} contentStyle={{ border: '1px solid var(--t-border)', borderRadius: 'var(--r-sm)', boxShadow: 'var(--e-2)', fontSize: 12, background: 'var(--t-surface)' }} />
              <Legend layout="vertical" verticalAlign="middle" align="right" wrapperStyle={{ fontSize: '12px', paddingLeft: '10px' }} iconType="square" />
              {(['DB', 'BO', 'VRC', 'PY', 'INCT'] as const).map((key) => (
                <Area key={key} type="monotone" dataKey={key} stroke={BU_LINE_COLORS[key]} strokeWidth={2}
                  fill={`url(#area${key})`}
                  dot={{ r: 3, fill: BU_LINE_COLORS[key], strokeWidth: 0 }}
                  activeDot={{ r: 5, fill: '#F05A22', strokeWidth: 0 }}
                  animationBegin={200} animationDuration={1600} animationEasing="ease-out"
                />
              ))}
              <Area type="monotone" dataKey="DCSTT" name="DC-STT" stroke={BU_LINE_COLORS['DCSTT']} strokeWidth={2}
                strokeDasharray="5 5" fill="url(#areaDCSTT)"
                dot={{ r: 3, fill: BU_LINE_COLORS['DCSTT'], strokeWidth: 0 }}
                activeDot={{ r: 5, fill: '#F05A22', strokeWidth: 0 }}
                animationBegin={200} animationDuration={1600} animationEasing="ease-out"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Offers by BU (YTD) */}
      <motion.div
        className={cardStyle}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={cardVariants}
        transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1], delay: 0.2 }}
      >
        <h3 className="text-sm font-bold text-[var(--t-ink-muted)] uppercase tracking-wide mb-6">Offers by BU (YTD)</h3>
        <div className="flex-1 w-full min-h-[250px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={BU_YTD} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                {GRAD_IDS.map((color, i) => (
                  <linearGradient key={i} id={`gradBUYTD${i}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={color} stopOpacity={1} />
                    <stop offset="100%" stopColor={color} stopOpacity={0.7} />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} />
              <Tooltip cursor={{fill: 'var(--t-warm-tint)'}} contentStyle={{ border: '1px solid var(--t-border)', borderRadius: 'var(--r-sm)', boxShadow: 'var(--e-2)', fontSize: 12, background: 'var(--t-surface)' }} formatter={(val: any) => [`${val} offers`, 'Total']} />
              <Bar dataKey="value" radius={[4, 4, 0, 0]} strokeWidth={0}
                animationBegin={300} animationDuration={1400} animationEasing="ease-out"
              >
                {BU_YTD.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={`url(#gradBUYTD${index % 6})`} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

    </div>
  );
}
