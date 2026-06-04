"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const ROI_DATA = [
  { project: 'Q1 2026 Financial Statement', mediaValue: '~644M', spend: '8M', roi: '7,950%', roiNum: 7950, earned: '65.2%' },
  { project: 'Vietnam GameVerse 2026', mediaValue: '~1.12B', spend: '~244M', roi: '640%', roiNum: 640, earned: '86%' },
  { project: 'VNG IRONMAN 2026', mediaValue: '~275.5M', spend: '~42M', roi: '556%', roiNum: 556, earned: '10%' },
  { project: 'Deputy PM Visit - VNG Group & Zalo Platforms', mediaValue: '~693M', spend: '~9M', roi: '7,600%', roiNum: 7600, earned: '62%' },
  { project: 'Google × VNG · SAIH', mediaValue: '~535M', spend: '~103M', roi: '419%', roiNum: 419, earned: '52%' },
  { project: 'HCMC Venture Capital Fund', mediaValue: '~95M', spend: '~3M', roi: '3,067%', roiNum: 3067, earned: 'PR only' },
];

const MAX_ROI = 8000;

const SAFETY_CARDS = [
  { title: 'TOTAL EARNED RATE', value: '51.5%', desc: '100 of 194 articles are organic earned', color: 'border-[#10B981]', valColor: 'text-[#10B981]' },
  { title: 'PRESS RELEASE RATE', value: '45.4%', desc: '88 of 194 articles seeded via press release or pitching', color: 'border-[#F05A22]', valColor: 'text-[#F05A22]' },
  { title: 'BOOKING RATE', value: '3.6%', desc: '7 of 194 articles are paid placements', color: 'border-[var(--t-border)]', valColor: 'text-[var(--t-ink)]' },
  { title: 'NEGATIVE ARTICLES', value: '2', desc: 'Both in Q1 2026 (2 of 46 articles)', color: 'border-[#3B82F6]', valColor: 'text-[#3B82F6]' },
  { title: 'INTERNATIONAL ARTICLES', value: '7+', desc: 'DealStreet, TechinAsia, TechNode, VOV EN, VNA...', color: 'border-[#10B981]', valColor: 'text-[#10B981]' },
  { title: 'TV BROADCAST SECURED', value: '6+', desc: 'HTV, VTV, HTV9, HTV Thể Thao, SCTV...', color: 'border-[#F59E0B]', valColor: 'text-[#F59E0B]' },
];

const COLORS = {
  earned: '#10B981',
  pr: '#F05A22',
  pitching: '#D97706',
  booking: '#3B82F6',
};

const DONUT_DATA = [
  {
    name: 'Q1 2026', articles: '46 articles',
    data: [{ name: 'Earned', value: 30, fill: COLORS.earned }, { name: 'Press release', value: 16, fill: COLORS.pr }]
  },
  {
    name: 'GameVerse', articles: '49 articles',
    data: [{ name: 'Earned', value: 23, fill: COLORS.earned }, { name: 'Press release', value: 20, fill: COLORS.pr }, { name: 'Booking', value: 3, fill: COLORS.booking }, { name: 'Pitching', value: 3, fill: COLORS.pitching }]
  },
  {
    name: 'IRONMAN', articles: '10 articles',
    data: [{ name: 'Earned', value: 1, fill: COLORS.earned }, { name: 'Pitching', value: 8, fill: COLORS.pitching }, { name: 'Booking', value: 1, fill: COLORS.booking }]
  },
  {
    name: 'Deputy PM', articles: '29 articles',
    data: [{ name: 'Earned', value: 18, fill: COLORS.earned }, { name: 'Pitching', value: 11, fill: COLORS.pitching }]
  },
  {
    name: 'SAIH', articles: '44 articles',
    data: [{ name: 'Earned', value: 23, fill: COLORS.earned }, { name: 'Press release', value: 19, fill: COLORS.pr }, { name: 'Booking', value: 2, fill: COLORS.booking }]
  },
  {
    name: 'HCMC VF', articles: '6 articles',
    data: [{ name: 'Press release', value: 6, fill: COLORS.pr }]
  }
];

const cardVariants = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] } }
};

export default function PrPerformance() {
  return (
    <div className="w-full bg-[var(--t-canvas)] min-h-screen">
      <div className="container mx-auto px-4 md:px-6 py-12 space-y-16">

        {/* ROI BY PROJECT */}
        <section>
          <div className="mb-6">
            <h2 className="text-5xl md:text-6xl lg:text-[4.5rem] font-black uppercase tracking-tight border-none text-[var(--t-orange)] flex items-center gap-4 flex-1">
              ROI BY PROJECT
              <div className="flex-1 h-[2px] bg-[var(--t-border)] opacity-20 hidden md:block"></div>
            </h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
            className="nb-card overflow-hidden"
          >
            <div className="px-5 py-3" style={{ background: 'linear-gradient(135deg, #1A1F3A 0%, #232850 100%)' }}>
              <p className="text-[10px] font-bold uppercase tracking-widest text-white/60">Performance</p>
              <p className="text-sm font-bold text-white mt-0.5">ROI by Project</p>
            </div>
            <div className="w-full overflow-x-auto nb-card">
              <table className="w-full text-left min-w-[800px]">
                <thead>
                  <tr className="border-b border-[rgba(20,24,33,0.10)] text-[10px] uppercase tracking-widest text-[var(--t-ink-muted)] font-bold bg-[var(--t-canvas)]">
                    <th className="px-6 py-4">PROJECT</th>
                    <th className="px-6 py-4 w-40">MEDIA VALUE (VND)</th>
                    <th className="px-6 py-4 w-40">EST. SPEND</th>
                    <th className="px-6 py-4 w-64">ROI</th>
                    <th className="px-6 py-4 w-32">EARNED RATE</th>
                  </tr>
                </thead>
                <tbody className="text-sm font-bold text-[#1A1F3A]">
                  {ROI_DATA.map((row, i) => (
                    <tr key={i} className="border-b border-[#141414]/10 hover:bg-[var(--t-canvas)] transition-colors">
                      <td className="px-6 py-5">{row.project}</td>
                      <td className="px-6 py-5 text-[var(--t-ink-muted)]">{row.mediaValue}</td>
                      <td className="px-6 py-5 text-[var(--t-ink-muted)]">{row.spend}</td>
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="flex-1 h-1.5 bg-[var(--t-canvas)] rounded-full overflow-hidden">
                            <div
                              className="h-full rounded-full"
                              style={{
                                width: `${(row.roiNum / MAX_ROI) * 100}%`,
                                background: 'linear-gradient(90deg, #F05A22 0%, #FF8C42 100%)'
                              }}
                            />
                          </div>
                          <span className="text-[#F05A22] w-14 text-right">{row.roi}</span>
                        </div>
                      </td>
                      <td className="px-6 py-5 text-[var(--t-ink-muted)]">{row.earned}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
          <p className="text-[10px] text-[var(--t-ink-muted)] mt-4 max-w-4xl leading-relaxed">
            * ROI calculated as media value ÷ estimated PR spend. Blended average across all 7 projects: ~3,372%. Two projects exceeded 7,000% ROI (Q1 2026 and PTT). HCMC VF counts press release articles only.
          </p>
        </section>

        {/* EARNED RATE & BRAND SAFETY */}
        <section>
          <div className="mb-6">
            <h2 className="text-5xl md:text-6xl lg:text-[4.5rem] font-black uppercase tracking-tight border-none text-[var(--t-orange)] flex items-center gap-4 flex-1">
              EARNED RATE & BRAND SAFETY
              <div className="flex-1 h-[2px] bg-[var(--t-border)] opacity-20 hidden md:block"></div>
            </h2>
          </div>

          <motion.div
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="w-full border-l border-t border-[rgba(20,24,33,0.10)] shadow-[0_4px_20px_rgba(20,24,33,0.08)]"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 auto-rows-min">
              {SAFETY_CARDS.map((card, i) => (
                <motion.div
                  key={i}
                  variants={cardVariants}
                  className={`nb-card border-r border-b p-5 flex flex-col border-t-4 ${card.color} hover:bg-[var(--t-canvas)] transition-colors`}
                >
                  <h3 className="text-[9px] font-bold uppercase tracking-widest text-[var(--t-ink-muted)] mb-3 h-8">{card.title}</h3>
                  <div className={`text-3xl font-black mb-2 tracking-tighter ${card.valColor}`}>{card.value}</div>
                  <p className="text-[10px] text-[var(--t-ink-muted)] font-medium leading-relaxed mt-auto pt-2">{card.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* MEDIA VALUE BY ARTICLE TYPE */}
        <section>
          <div className="mb-6 w-full px-6 md:px-10 py-8 bg-surface border-b-2 border-border">
            <h2 className="text-5xl md:text-6xl lg:text-[4.5rem] font-black uppercase tracking-tight border-none text-[var(--t-orange)] flex items-center gap-4 flex-1">
              MEDIA VALUE BY ARTICLE TYPE
              <div className="flex-1 h-[2px] bg-[var(--t-border)] opacity-20 hidden md:block"></div>
            </h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
            className="nb-card overflow-hidden"
          >
            <div className="px-5 py-3" style={{ background: 'linear-gradient(135deg, #1A1F3A 0%, #232850 100%)' }}>
              <p className="text-[10px] font-bold uppercase tracking-widest text-white/60">Coverage</p>
              <p className="text-sm font-bold text-white mt-0.5">Article Format Breakdown by Project</p>
            </div>
            <div className="nb-card p-8">
              <div className="mb-8">
                <div className="flex flex-wrap items-center gap-6">
                  <div className="flex items-center gap-2"><span className="w-3 h-3 bg-[#10B981] inline-block"></span><span className="text-xs font-bold text-[var(--t-ink-muted)]">Earned</span></div>
                  <div className="flex items-center gap-2"><span className="w-3 h-3 bg-[#F05A22] inline-block"></span><span className="text-xs font-bold text-[var(--t-ink-muted)]">Press release</span></div>
                  <div className="flex items-center gap-2"><span className="w-3 h-3 bg-[#D97706] inline-block"></span><span className="text-xs font-bold text-[var(--t-ink-muted)]">Pitching</span></div>
                  <div className="flex items-center gap-2"><span className="w-3 h-3 bg-[#3B82F6] inline-block"></span><span className="text-xs font-bold text-[var(--t-ink-muted)]">Booking</span></div>
                </div>
              </div>

              <motion.div
                variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8"
              >
                {DONUT_DATA.map((item, i) => (
                  <motion.div key={i} variants={cardVariants} className="flex flex-col items-center">
                    <div className="w-full aspect-square max-w-[160px] relative">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={item.data}
                            cx="50%"
                            cy="50%"
                            innerRadius="55%"
                            outerRadius="85%"
                            paddingAngle={0}
                            dataKey="value"
                            stroke="none"
                            animationBegin={300}
                            animationDuration={1400}
                          >
                            {item.data.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.fill} />
                            ))}
                          </Pie>
                          <Tooltip
                            contentStyle={{ backgroundColor: 'white', border: '1px solid rgba(20,24,33,0.10)', borderRadius: '0', boxShadow: '0 4px 20px rgba(20,24,33,0.08)' }}
                            itemStyle={{ color: '#1A1F3A', fontWeight: 'bold', fontSize: '12px' }}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="text-center mt-2">
                      <div className="text-[11px] font-bold text-[#1A1F3A] uppercase">{item.name}</div>
                      <div className="text-[10px] text-[var(--t-ink-muted)]">{item.articles}</div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </section>

      </div>
    </div>
  );
}
