"use client";

import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts';

import TaInProgressCharts from './TaInProgressCharts';
import TaOfferTrendCharts from './TaOfferTrendCharts';
import TaOfferSourceCharts from './TaOfferSourceLevelCharts';
import TaOfferBreakdownCharts from './TaOfferBreakdownCharts';
import TaSlaAndSurvey from './TaSlaAndSurvey';

const BENTO_METRICS = [
  { label: 'Total Offers (YTD)', value: '125', sub: 'TA Hires: 87 (70%)' },
  { label: 'In-Progress Requests', value: '27', sub: '2 overdue >3 months · BO (1) · MT (1)' },
  { label: 'Avg SLA (Req → Offer)', value: '20', sub: 'Days (TA Hires: 27 days)' },
  { label: 'HM Survey Score', value: '4.7', sub: 'Out of 5.0 (57 responses)' },
];

const HIGHLIGHTS = [
  {
    title: 'Operational Transition',
    content: 'Successfully completed all recruitment handovers to VRC by end of May, ensuring smooth transition and operational continuity.'
  },
  {
    title: 'Hiring Performance',
    content: 'GreenNode contributed highest number of offers — 42% of total. DC-STT remains 100% replacement hiring, no headcount growth requested.'
  },
  {
    title: 'TA Channels',
    content: 'Matchmaker contributed 21% of total candidate inflow across all businesses. (32% of offers are from Matchmaker)'
  },
  {
    title: 'SLA Risk',
    content: 'BO recorded highest average SLA. 02 overdue requisitions (BO & MT) open >3 months — immediate attention required.'
  }
];

const TABS = [
  { key: 'bento', label: 'Overview Bento' },
  { key: 'charts', label: 'Charts' },
  { key: 'highlights', label: 'Highlights' },
] as const;

type TabKey = typeof TABS[number]['key'];

export default function TaOperationalMetrics() {
  const [activeTab, setActiveTab] = useState<TabKey>('bento');

  return (
    <section className="nb-section fill-canvas border-b-2 border-border">
      <div className="container mx-auto px-4 md:px-6">

        {/* Header & Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <h2 className="text-[4.5rem] leading-[0.95] font-black uppercase tracking-tight text-[var(--t-orange)] mb-2">
              Operational<br/>Metrics
            </h2>
            <p className="text-[var(--t-ink-muted)] font-medium">May 2026 YTD Performance</p>
          </div>

          <div style={{ background: 'rgba(20,24,33,0.06)', borderRadius: 'var(--r-sm)', padding: '3px', gap: '2px', display: 'flex' }} className="self-start md:self-end">
            {TABS.map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={activeTab === tab.key
                  ? "px-4 py-2 text-xs font-bold uppercase tracking-wide transition-all"
                  : "px-4 py-2 text-xs font-semibold transition-all"
                }
                style={activeTab === tab.key
                  ? { background: 'linear-gradient(135deg, #0E4A4A 0%, #155E5E 100%)', borderRadius: '6px', color: '#fff', boxShadow: '0 2px 8px rgba(14,74,74,0.25)' }
                  : { color: 'var(--t-ink-muted)', borderRadius: '6px' }
                }
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* TAB 1: Bento */}
        {activeTab === 'bento' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {BENTO_METRICS.map((metric, i) => (
              <div key={i} className="nb-card p-6 flex flex-col justify-between items-center text-center">
                <span className="text-[var(--t-ink-muted)] font-medium mb-4">{metric.label}</span>
                <span style={{ color: '#0E4A4A', fontSize: '3.5rem', fontWeight: 800, lineHeight: 1 }}>
                  {metric.value}
                </span>
                <span
                  className="text-xs font-semibold px-3 py-1 mt-2"
                  style={{ background: 'rgba(14,74,74,0.08)', borderRadius: 'var(--r-pill)', color: '#0E4A4A' }}
                >
                  {metric.sub}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* TAB 2: Charts */}
        {activeTab === 'charts' && (
          <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <TaInProgressCharts />
            <TaOfferTrendCharts />
            <TaOfferSourceCharts />
            <TaOfferBreakdownCharts />
            <TaSlaAndSurvey />
          </div>
        )}

        {/* TAB 3: Highlights */}
        {activeTab === 'highlights' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {HIGHLIGHTS.map((hl, i) => (
              <div key={i} className="nb-card p-6 flex gap-4 items-start">
                <div
                  className="w-10 h-10 flex items-center justify-center shrink-0 text-white text-sm font-black"
                  style={{ background: 'linear-gradient(135deg, #0E4A4A, #155E5E)', borderRadius: 'var(--r-sm)', boxShadow: '0 2px 8px rgba(14,74,74,0.25)' }}
                >
                  0{i+1}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-[var(--t-ink)] mb-2">{hl.title}</h4>
                  <p className="text-[var(--t-ink-muted)] leading-relaxed">{hl.content}</p>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
