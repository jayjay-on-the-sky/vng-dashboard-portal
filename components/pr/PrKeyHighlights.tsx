"use client";

import React, { useState } from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const HIGHLIGHT_CARDS = [
  {
    title: "MEDIA VALUE SAVING",
    subtitle: "~3.49B VND total media value · 7 projects",
    desc: "With minimal paid spend, the PR team generated media value equivalent to ~4 billion VND in advertising equivalent. Highest single project: GameVerse 2026 at ~1.12B VND from 49 articles in two days.",
    metric: "~3.49B VND",
    metricDesc: "advertising equivalent value",
    accent: "border-[#F05A22]", // Orange
    metricColor: "text-[#F05A22]"
  },
  {
    title: "EXCEPTIONAL ROI",
    subtitle: "Q1 2026 · 644M media value, 8M paid spend",
    desc: "HCMC VF achieved the highest ROI across all 7 projects: 8M spent → 644M media value (7,950% ROI). Runner-up: PTT at 7,600%.",
    metric: "7,950%",
    metricDesc: "highest ROI (HCMC VF)",
    accent: "border-[#F05A22]", // Orange
    metricColor: "text-[#F05A22]"
  },
  {
    title: "BRAND SAFETY",
    subtitle: "2 negative articles · 98.9% positive across all 7 projects",
    desc: "All 194 articles carried positive sentiment — except 2 in Q1 2026. A result of tight narrative control across all 7 projects.",
    metric: "2",
    metricDesc: "negative articles (both in Q1 2026)",
    accent: "border-[#10B981]", // Green
    metricColor: "text-[#10B981]"
  },
  {
    title: "INTERNATIONAL REACH",
    subtitle: "7+ international articles · DealStreet, TechinAsia, TechNode, Bloomberg...",
    desc: "VNG earned coverage from Southeast Asia's leading publications: DealStreet Asia (2x), TechinAsia (2x), TechNode, Bloomberg Businessweek VN, and Asia Business Outlook: placing VNG firmly on the regional tech map.",
    metric: "7+",
    metricDesc: "international coverage pieces",
    accent: "border-[#F59E0B]", // Yellow
    metricColor: "text-[#F59E0B]"
  },
  {
    title: "GOVERNMENT RELATIONS",
    subtitle: "Full coverage across all tier-1 government outlets",
    desc: "Báo Chính Phủ, Nhân Dân, TTXVN, VTV, VOV, Quân Đội Nhân Dân, and Hà Nội Mới all appeared across at least one project. The team's government media relationships are at an exceptional level.",
    metric: "19+",
    metricDesc: "government-tier articles on average per project",
    accent: "border-[#F05A22]", // Orange
    metricColor: "text-[#F05A22]"
  },
  {
    title: "TV BROADCAST",
    subtitle: "HTV secured for IRONMAN · pitched remotely without an onsite crew",
    desc: "Despite having no onsite presence in Da Nang, the team successfully pitched HTV and secured two TV news segments airing after each key milestone day: a strong demonstration of the team's media relationship depth.",
    metric: "6+",
    metricDesc: "TV broadcast segments (HTV, VTV, HTV9, SCTV...)",
    accent: "border-[#10B981]", // Green
    metricColor: "text-[#10B981]"
  },
  {
    title: "SPEED & VOLUME",
    subtitle: "Two press releases in one day · GameVerse: 49 articles",
    desc: "Two press releases were issued on May 8: morning (GameVerse partnership) and evening (Game Awards): creating a full-day narrative arc that generated 49 articles in under 24 hours. Sequential PR strategy maximised news cycle duration.",
    metric: "49 articles",
    metricDesc: "in one day - GameVerse",
    accent: "border-[#F05A22]", // Orange
    metricColor: "text-[#F05A22]"
  },
  {
    title: "NEW MEDIA RELATIONSHIPS",
    subtitle: "100% pitching success on-site · Deputy PM visit",
    desc: "The Deputy PM visit had no standard press release, yet the team achieved 100% pitching success: both on-site with unfamiliar journalists and through established networks. New relationships were built with Báo Chính Phủ (resulting in photo support for TTCP Fanpage) and TTXVN.",
    metric: "100%",
    metricDesc: "pitching success rate",
    accent: "border-[#F59E0B]", // Yellow
    metricColor: "text-[#F59E0B]"
  }
];

const FORMAT_DATA = [
  { name: 'Earned',                   value: 120, gradId: 'grad-earned',  start: '#F05A22', end: '#FF8C42' },
  { name: 'Press release / Pitching', value: 86,  gradId: 'grad-pr',      start: '#1A1F3A', end: '#2D3561' },
  { name: 'Booking',                  value: 13,  gradId: 'grad-booking', start: '#6B7585', end: '#9CA3B0' },
];

const PROJECT_DATA = [
  { name: 'Q1 2026', value: 650, fill: '#F05A22' },
  { name: 'GameVerse', value: 1100, fill: '#8B5CF6' },
  { name: 'IRONMAN', value: 250, fill: '#E65100' },
  { name: 'Deputy PM', value: 700, fill: '#D97706' },
  { name: 'SAIH', value: 500, fill: '#3B82F6' },
  { name: 'HCMC VF', value: 80, fill: '#0D9488' },
];

export default function PrKeyHighlights() {
  const [activeTab, setActiveTab] = useState<'cards' | 'charts'>('cards');

  return (
    <section className="nb-section fill-canvas border-t-2 border-[var(--t-border)]">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header & Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
          <h2 className="text-5xl md:text-6xl lg:text-[4.5rem] font-black uppercase tracking-tight border-none mb-4 text-[var(--t-orange)]">
            Key Highlights
          </h2>
          
          <div className="flex bg-[var(--t-canvas)] border-[var(--t-border)] elev-2 w-fit">
            <button
              onClick={() => setActiveTab('cards')}
              className={`px-6 py-2 text-sm font-bold uppercase tracking-wider transition-colors ${
                activeTab === 'cards' ? 'bg-[#1A1F3A] text-white' : 'hover:bg-[var(--t-canvas)] text-[#141414]'
              }`}
            >
              Cards
            </button>
            <div className="w-[1px] bg-[rgba(20,24,33,0.10)]"></div>
            <button
              onClick={() => setActiveTab('charts')}
              className={`px-6 py-2 text-sm font-bold uppercase tracking-wider transition-colors ${
                activeTab === 'charts' ? 'bg-[#1A1F3A] text-white' : 'hover:bg-[var(--t-canvas)] text-[#141414]'
              }`}
            >
              Charts
            </button>
          </div>
        </div>

        {/* View content */}
        {activeTab === 'cards' ? (
          /* Cards Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {HIGHLIGHT_CARDS.map((card, idx) => (
              <div key={idx} className={`nb-card flex flex-col p-6 border-l-4 ${card.accent}`}>
                <div className="mb-4">
                  <h3 className={`text-[11px] font-bold uppercase tracking-wider mb-2 ${card.metricColor}`}>
                    {card.title}
                  </h3>
                  <h4 className="text-sm font-bold text-[var(--t-ink)] leading-snug mb-3">
                    {card.subtitle}
                  </h4>
                  <p className="text-xs text-[var(--t-ink-muted)] font-medium leading-relaxed">
                    {card.desc}
                  </p>
                </div>
                <div className="mt-auto pt-6">
                  <div className={`text-2xl font-bold tracking-tight mb-1 ${card.metricColor}`}>
                    {card.metric}
                  </div>
                  <div className="text-[10px] text-[var(--t-ink-muted)] uppercase tracking-wider">
                    {card.metricDesc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Charts View */
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Chart 1: Donut */}
            <div className="nb-card overflow-hidden flex flex-col">
              {/* Header */}
              <div className="px-6 py-4" style={{ background: 'linear-gradient(135deg, #1A1F3A 0%, #232850 100%)' }}>
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/60">PR Breakdown</p>
                <p className="text-sm font-bold text-white mt-0.5">Article Format Distribution</p>
              </div>

              {/* Chart */}
              <div className="flex-1 flex flex-col items-center justify-center py-6 px-4">
                <div className="w-full min-h-[300px]" style={{ height: 300 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <defs>
                        {FORMAT_DATA.map(d => (
                          <linearGradient key={d.gradId} id={d.gradId} x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%"   stopColor={d.start} />
                            <stop offset="100%" stopColor={d.end}   />
                          </linearGradient>
                        ))}
                      </defs>
                      <Pie
                        data={FORMAT_DATA}
                        cx="50%"
                        cy="50%"
                        innerRadius={68}
                        outerRadius={100}
                        paddingAngle={3}
                        dataKey="value"
                        stroke="none"
                        label={({ cx, cy, midAngle: ma, outerRadius, percent: pct, name }) => {
                          const midAngle = ma ?? 0
                          const percent = pct ?? 0
                          const RADIAN = Math.PI / 180
                          const radius = outerRadius + 28
                          const x = cx + radius * Math.cos(-midAngle * RADIAN)
                          const y = cy + radius * Math.sin(-midAngle * RADIAN)
                          const lx1 = cx + (outerRadius + 6)  * Math.cos(-midAngle * RADIAN)
                          const ly1 = cy + (outerRadius + 6)  * Math.sin(-midAngle * RADIAN)
                          const lx2 = cx + (outerRadius + 20) * Math.cos(-midAngle * RADIAN)
                          const ly2 = cy + (outerRadius + 20) * Math.sin(-midAngle * RADIAN)
                          const anchor = x > cx ? 'start' : 'end'
                          const p = `${(percent * 100).toFixed(1)}%`
                          const shortName = name === 'Press release / Pitching' ? 'PR / Pitching' : name
                          return (
                            <g>
                              <line x1={lx1} y1={ly1} x2={lx2} y2={ly2} stroke="rgba(20,24,33,0.25)" strokeWidth={1} />
                              <text x={x} y={y - 6} textAnchor={anchor} fill="#1A1F3A" fontSize={11} fontWeight={700}>
                                {p}
                              </text>
                              <text x={x} y={y + 8} textAnchor={anchor} fill="#6B7585" fontSize={10} fontWeight={500}>
                                {shortName}
                              </text>
                            </g>
                          )
                        }}
                        labelLine={false}
                      >
                        {FORMAT_DATA.map((entry) => (
                          <Cell key={entry.gradId} fill={`url(#${entry.gradId})`} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          background: '#fff',
                          border: '1px solid rgba(20,24,33,0.10)',
                          borderRadius: 'var(--r-sm)',
                          boxShadow: '0 4px 20px rgba(20,24,33,0.08)',
                          fontSize: 12,
                          fontWeight: 600,
                        }}
                        formatter={(val: any) => [`${val} articles`, '']}
                      />

                      {/* Centre text */}
                      <text x="50%" y="47%" textAnchor="middle" dominantBaseline="middle" fill="#1A1F3A" fontSize={28} fontWeight={800}>
                        219
                      </text>
                      <text x="50%" y="58%" textAnchor="middle" dominantBaseline="middle" fill="#6B7585" fontSize={10} fontWeight={600}>
                        total articles
                      </text>
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                {/* Legend row */}
                <div className="flex items-center justify-center gap-5 mt-2">
                  {FORMAT_DATA.map(d => (
                    <div key={d.gradId} className="flex items-center gap-1.5">
                      <span
                        className="w-2.5 h-2.5 shrink-0"
                        style={{ background: `linear-gradient(135deg, ${d.start}, ${d.end})`, borderRadius: 3 }}
                      />
                      <span className="text-[10px] font-medium" style={{ color: 'var(--t-ink-muted)' }}>
                        {d.name === 'Press release / Pitching' ? 'PR / Pitching' : d.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Chart 2: Bar Chart */}
            <div className="nb-card p-6 flex flex-col">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--t-ink-muted)] mb-6">
                Media Value By Project (M VND)
              </h3>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={PROJECT_DATA}
                    margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                  >
                    <XAxis 
                      dataKey="name" 
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 10, fill: '#64748B', fontWeight: 'bold' }}
                      dy={10}
                    />
                    <YAxis 
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 10, fill: '#64748B', fontWeight: 'bold' }}
                      tickFormatter={(value) => `${value}M`}
                    />
                    <Tooltip 
                      cursor={{ fill: '#F0F2F7' }}
                      contentStyle={{ backgroundColor: 'white', border: '1px solid rgba(20,24,33,0.10)', borderRadius: '0', boxShadow: '0 4px 20px rgba(20,24,33,0.08)' }}
                      itemStyle={{ color: '#1A1F3A', fontWeight: 'bold' }}
                    />
                    <Bar 
                      dataKey="value" 
                      radius={[4, 4, 0, 0]}
                      name="Media value (M VND)"
                    >
                      {PROJECT_DATA.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
