"use client";

import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import { motion } from 'framer-motion';

const LEVEL_DATA = [
  { bu: 'BO', L1: 6, L2: 4, L3: 0, NonFTE: 1 },
  { bu: 'DB', L1: 1, L2: 10, L3: 1, NonFTE: 0 },
  { bu: 'DC-STT', L1: 0, L2: 2, L3: 0, NonFTE: 0 },
  { bu: 'INCT', L1: 1, L2: 0, L3: 0, NonFTE: 0 },
  { bu: 'MT', L1: 0, L2: 0, L3: 1, NonFTE: 0 },
];

const REASON_DATA = [
  { bu: 'DB', NewHC: 9, Replacement: 3 },
  { bu: 'BO', NewHC: 5, Replacement: 6 },
  { bu: 'DC-STT', NewHC: 0, Replacement: 2 },
  { bu: 'INCT', NewHC: 1, Replacement: 0 },
  { bu: 'MT', NewHC: 1, Replacement: 0 },
];

const cardStyle = "nb-card p-6 h-full flex flex-col";

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function TaInProgressCharts() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

      {/* Level Chart */}
      <motion.div
        className={cardStyle}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={cardVariants}
        transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
      >
        <h3 className="text-sm font-bold text-[var(--t-ink-muted)] uppercase tracking-wide mb-6">In-Progress by BU & Level</h3>
        <div className="flex-1 w-full min-h-[250px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={LEVEL_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
              <defs>
                <linearGradient id="ipL1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0E4A4A" stopOpacity={1} />
                  <stop offset="100%" stopColor="#155E5E" stopOpacity={0.7} />
                </linearGradient>
                <linearGradient id="ipL2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F05A22" stopOpacity={1} />
                  <stop offset="100%" stopColor="#FF8C42" stopOpacity={0.7} />
                </linearGradient>
                <linearGradient id="ipL3" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1A1F3A" stopOpacity={1} />
                  <stop offset="100%" stopColor="#2D3561" stopOpacity={0.7} />
                </linearGradient>
                <linearGradient id="ipNonFTE" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#155E5E" stopOpacity={1} />
                  <stop offset="100%" stopColor="#1E7070" stopOpacity={0.7} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="0" vertical={false} stroke="var(--t-border)" strokeWidth={1} />
              <XAxis dataKey="bu" axisLine={false} tickLine={false} tick={{fill: '#6B7585', fontSize: 11}} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#6B7585', fontSize: 11}} />
              <Tooltip cursor={{fill: 'var(--t-warm-tint)'}} contentStyle={{ border: '1px solid var(--t-border)', borderRadius: 'var(--r-sm)', boxShadow: 'var(--e-2)', fontSize: 12, background: 'var(--t-surface)' }} />
              <Legend verticalAlign="bottom" wrapperStyle={{ paddingTop: '20px', fontSize: '12px' }} iconType="square" />
              <Bar dataKey="L1" stackId="a" fill="url(#ipL1)" strokeWidth={0} animationBegin={300} animationDuration={1400} animationEasing="ease-out" />
              <Bar dataKey="L2" stackId="a" fill="url(#ipL2)" strokeWidth={0} animationBegin={300} animationDuration={1400} animationEasing="ease-out" />
              <Bar dataKey="L3" stackId="a" fill="url(#ipL3)" strokeWidth={0} animationBegin={300} animationDuration={1400} animationEasing="ease-out" />
              <Bar dataKey="NonFTE" name="Non FTE" stackId="a" fill="url(#ipNonFTE)" strokeWidth={0} radius={[4, 4, 0, 0]} animationBegin={300} animationDuration={1400} animationEasing="ease-out" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Reason Chart */}
      <motion.div
        className={cardStyle}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={cardVariants}
        transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1], delay: 0.1 }}
      >
        <h3 className="text-sm font-bold text-[var(--t-ink-muted)] uppercase tracking-wide mb-6">In-Progress by BU & Reason</h3>
        <div className="flex-1 w-full min-h-[250px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={REASON_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
              <defs>
                <linearGradient id="ipNewHC" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0E4A4A" stopOpacity={1} />
                  <stop offset="100%" stopColor="#155E5E" stopOpacity={0.7} />
                </linearGradient>
                <linearGradient id="ipReplace" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F05A22" stopOpacity={1} />
                  <stop offset="100%" stopColor="#FF8C42" stopOpacity={0.7} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="0" vertical={false} stroke="var(--t-border)" strokeWidth={1} />
              <XAxis dataKey="bu" axisLine={false} tickLine={false} tick={{fill: '#6B7585', fontSize: 11}} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#6B7585', fontSize: 11}} />
              <Tooltip cursor={{fill: 'var(--t-warm-tint)'}} contentStyle={{ border: '1px solid var(--t-border)', borderRadius: 'var(--r-sm)', boxShadow: 'var(--e-2)', fontSize: 12, background: 'var(--t-surface)' }} />
              <Legend verticalAlign="bottom" wrapperStyle={{ paddingTop: '20px', fontSize: '12px' }} iconType="square" />
              <Bar dataKey="NewHC" name="New HC" stackId="a" fill="url(#ipNewHC)" strokeWidth={0} animationBegin={300} animationDuration={1400} animationEasing="ease-out" />
              <Bar dataKey="Replacement" stackId="a" fill="url(#ipReplace)" strokeWidth={0} radius={[4, 4, 0, 0]} animationBegin={300} animationDuration={1400} animationEasing="ease-out" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

    </div>
  );
}
