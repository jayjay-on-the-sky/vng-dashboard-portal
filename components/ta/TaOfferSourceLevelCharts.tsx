"use client";

import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';

const SOURCE_DATA = [
  { name: 'VNG Website', value: 38 },
  { name: 'Matchmaker', value: 32 },
  { name: 'LinkedIn', value: 30 },
];

const GRAD_IDS = ['#0E4A4A', '#F05A22', '#1A1F3A', '#155E5E', '#FF8C42', '#232850'];

const cardStyle = "nb-card p-6 h-full flex flex-col";

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function TaOfferSourceCharts() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

      {/* Offers by Source */}
      <motion.div
        className={cardStyle}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={cardVariants}
        transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
      >
        <h3 className="text-sm font-bold text-[var(--t-ink-muted)] uppercase tracking-wide mb-6">Offers by Source</h3>
        <div className="flex-1 w-full min-h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <defs>
                {GRAD_IDS.map((color, i) => (
                  <radialGradient key={i} id={`pieGradSource${i}`} cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor={color} stopOpacity={1} />
                    <stop offset="100%" stopColor={color} stopOpacity={0.75} />
                  </radialGradient>
                ))}
              </defs>
              <Pie
                data={SOURCE_DATA}
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
                animationBegin={200}
                animationDuration={1200}
                animationEasing="ease-out"
              >
                {SOURCE_DATA.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={`url(#pieGradSource${index % GRAD_IDS.length})`} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ border: '1px solid var(--t-border)', borderRadius: 'var(--r-sm)', boxShadow: 'var(--e-2)', fontSize: 12, background: 'var(--t-surface)' }} formatter={(val: any) => [`${val}%`, 'Share']} />
              <Legend verticalAlign="bottom" wrapperStyle={{ paddingTop: '20px', fontSize: '12px' }} iconType="square" />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

    </div>
  );
}
