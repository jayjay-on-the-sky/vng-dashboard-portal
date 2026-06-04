"use client";

import React, { useState } from 'react';

const OVERVIEW_METRICS = [
  { label: 'Total Use Cases', value: '9', sub: '8/9 Completed', color: 'nb-metric-black' },
  { label: 'AI Pillars Covered', value: '5', sub: 'Across operations', color: 'nb-metric-orange' },
  { label: 'Team Members', value: '7', sub: 'Actively adopting AI', color: 'nb-metric-blue' },
  { label: 'Most Used Tool', value: 'Claude', sub: 'Used in 7/9 cases', color: 'nb-metric-green' },
];

const ENABLED_ITEMS = [
  'Reduce reliance on traditional production resources — design and developer dependency',
  'Accelerate execution timelines for campaigns and reporting',
  'Improve cross-functional collaboration efficiency',
  'Standardize communication and reporting outputs',
  'Scale content and operational delivery with leaner resources',
];

const PILLAR_DISTRIBUTION = [
  { name: 'Content & Comm', count: 4, pct: '44%' },
  { name: 'Data & Insights', count: 2, pct: '22%' },
  { name: 'Research & Ideation', count: 1, pct: '11%' },
  { name: 'Automation', count: 1, pct: '11%' },
  { name: 'Visual Prototype', count: 1, pct: '11%' },
];

const MEMBER_DISTRIBUTION = [
  { name: 'NhiLNY', count: 2, team: 'BC' },
  { name: 'ChauLNB2', count: 2, team: 'B&C' },
  { name: 'TrinhMT', count: 1, team: 'BC' },
  { name: 'DungNTT3', count: 1, team: 'B&C' },
  { name: 'NgocNPB', count: 1, team: 'B&C' },
  { name: 'LinhNH8', count: 1, team: 'EC' },
  { name: 'TuyetNHN', count: 1, team: 'TE' },
];

const USE_CASES = [
  {
    member: 'ChauLNB2', team: 'B&C', pillar: 'Content & Comm', status: 'Done',
    tools: ['Lovable AI', 'Vibe Coding'],
    painPoint: 'Slow cross-team alignment for VNGGames NextGen landing page under tight deadline.',
    impact: 'NextGen Landing Page prototype — aligned 3 teams. Delivered <20 days · Reduced iteration cycles significantly.'
  },
  {
    member: 'TrinhMT', team: 'BC', pillar: 'Content & Comm', status: 'Done',
    tools: ['Poe AI', 'Claude', 'GPT'],
    painPoint: 'High-volume content production for GreenNode Internship campaign in short timeframe.',
    impact: 'Content drafts — 0→60% stage. Accelerated ideation · AI most effective at 0→60% stage.'
  },
  {
    member: 'DungNTT3', team: 'B&C', pillar: 'Data & Insights', status: 'Done',
    tools: ['Claude', 'Z-score', 'openpyxl'],
    painPoint: 'Aggregating scores from 5 reviewers across 21 SAIH research proposals with no objective bias correction.',
    impact: 'Interactive HTML dashboard + consolidated Excel. Hours → minutes · Data-driven Top 10 cutoff · Zero IT dependency.'
  },
  {
    member: 'NgocNPB', team: 'B&C', pillar: 'Visual Prototype', status: 'Done',
    tools: ['GenSpark AI', 'Figma'],
    painPoint: 'Slow cross-team alignment for VNG Talent User Guide — high workload for Comm and Design teams.',
    impact: 'Auto-generated visual template for 6 PDFs. Delivered <2 days per PDF · Layout planning time ↓50%.'
  },
  {
    member: 'NhiLNY', team: 'BC', pillar: 'Research & Ideation', status: 'Done',
    tools: ['Claude', 'Netlify'],
    painPoint: 'Build IRONMAN sponsorship proposal — research + strategic directions as stakeholder-ready interactive website.',
    impact: 'Responsive HTML proposal. Eliminated fragmented PPTs · Elevated presentation quality.'
  },
  {
    member: 'ChauLNB2', team: 'B&C', pillar: 'Data & Insights', status: 'Done',
    tools: ['Claude', 'GitHub Pages'],
    painPoint: 'Comprehensive VNGGames NextGen debrief — social, UTM, benchmarking — tight window.',
    impact: 'Responsive HTML comm report. B&C shipped production-quality report independently.'
  },
  {
    member: 'LinhNH8', team: 'EC', pillar: 'Automation', status: 'In Progress',
    tools: ['Claude', 'Canva'],
    painPoint: 'Welcome screen production was manual, slow, and required Creative team involvement.',
    impact: 'Lightweight local tool to auto-generate logo backgrounds. EC team gained independence.'
  },
  {
    member: 'NhiLNY', team: 'BC', pillar: 'Content & Comm', status: 'Done',
    tools: ['Claude', 'Netlify'],
    painPoint: 'Urgent weekend request — polished VNG IRONMAN communications report within a very limited timeframe.',
    impact: 'Fully responsive HTML comm report. Delivered same weekend · Eliminated PPTs.'
  },
  {
    member: 'TuyetNHN', team: 'TE', pillar: 'Content & Comm', status: 'Done',
    tools: ['Claude', 'ChatGPT', 'GitHub'],
    painPoint: 'TE needed visual, interactive, easy-to-update landing page for VUW26 plan.',
    impact: 'Full-functional interactive landing page. Token savings 15% · Self-updatable by team.'
  }
];

export default function EbAiAdoption() {
  const [activeTab, setActiveTab] = useState<'overview' | 'use_cases'>('overview');

  return (
    <section className="nb-section fill-canvas border-b-2 border-border">
      <div className="container mx-auto px-4 md:px-6">

        {/* Section Header */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-[4.5rem] leading-[0.95] font-black uppercase tracking-tight text-[var(--t-orange)]">
              AI<br />Adoption
            </h2>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('overview')}
              className={activeTab === 'overview' ? 'nb-btn-orange' : 'bg-[#F0F2F7] text-black'}
            >
              Overview & Distribution
            </button>
            <button
              onClick={() => setActiveTab('use_cases')}
              className={activeTab === 'use_cases' ? 'nb-btn-orange' : 'bg-[#F0F2F7] text-black'}
            >
              All 9 Use Cases
            </button>
          </div>
        </div>

        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Top Metrics Bento */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              {OVERVIEW_METRICS.map((metric, i) => (
                <div key={i} className="nb-card bg-[#F0F2F7] p-6 flex flex-col justify-between hover:-translate-y-1 hover:shadow-lg hover:border-[var(--t-orange)] transition-all duration-300 cursor-default">
                  <div className="nb-label mb-4">{metric.label}</div>
                  <div className={`nb-metric ${metric.color} text-4xl mb-2`}>{metric.value}</div>
                  <div className="text-xs font-bold text-[var(--t-ink-muted)] uppercase tracking-widest">{metric.sub}</div>
                </div>
              ))}
            </div>

            {/* Middle Section: Enablers & Distribution */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

              {/* Enablers */}
              <div className="lg:col-span-1 nb-card bg-white text-[#141414] p-8">
                <h3 className="text-xl font-black uppercase tracking-wider mb-6 text-[var(--t-orange)]">What AI Adoption Enabled</h3>
                <ul className="flex flex-col gap-5">
                  {ENABLED_ITEMS.map((item, i) => (
                    <li key={i} className="flex gap-4 items-start">
                      <span className="text-[var(--t-orange)] font-black text-lg leading-none mt-1">→</span>
                      <span className="font-medium text-sm leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Distribution */}
              <div
                className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-10 p-8"
                style={{
                  background: '#F4F5F8',
                  borderRadius: 16,
                  border: '1px solid rgba(20,24,33,0.05)',
                }}
              >

                {/* By Pillar */}
                <div>
                  <h3 className="text-[17px] font-black uppercase tracking-wider mb-6 text-[var(--t-navy)]">By AI Pillar</h3>
                  <div className="flex flex-col gap-4">
                    {PILLAR_DISTRIBUTION.map((p, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between p-4 bg-white hover:-translate-y-1 hover:shadow-md transition-all duration-300 cursor-default"
                        style={{
                          borderRadius: 12,
                          boxShadow: '0 4px 20px rgba(20,24,33,0.04)',
                          border: '1px solid rgba(20,24,33,0.06)'
                        }}
                      >
                        <span className="font-bold text-[14px] text-[var(--t-navy)]">{p.name}</span>
                        <div className="flex items-center gap-3">
                          <span className="font-black text-lg text-[var(--t-navy)]">{p.count}</span>
                          <span className="text-[11px] font-bold bg-[#F4F5F8] px-2 py-1 text-[var(--t-navy)] rounded">{p.pct}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* By Member */}
                <div>
                  <h3 className="text-[17px] font-black uppercase tracking-wider mb-6 text-[var(--t-navy)]">By Team Member</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {MEMBER_DISTRIBUTION.map((m, i) => (
                      <div
                        key={i}
                        className="flex flex-col items-center justify-center p-5 bg-white hover:-translate-y-1 hover:shadow-md transition-all duration-300 cursor-default"
                        style={{
                          borderRadius: 12,
                          boxShadow: '0 4px 20px rgba(20,24,33,0.04)',
                          border: '1px solid rgba(20,24,33,0.06)'
                        }}
                      >
                        <span className="font-black text-[22px] text-[var(--t-orange)] mb-2 leading-none">{m.count}</span>
                        <span className="font-bold text-[11px] uppercase tracking-wider mb-2 text-[var(--t-navy)]">{m.name}</span>
                        <span className="text-[9px] font-black bg-[#F4F5F8] px-2 py-1 rounded text-[var(--t-navy)]">{m.team}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* USE CASES TAB */}
        {activeTab === 'use_cases' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {USE_CASES.map((uc, i) => (
                <div key={i} className="nb-card bg-white p-6 flex flex-col hover:-translate-y-2 hover:shadow-xl hover:border-[var(--t-orange)] transition-all duration-300 cursor-default">

                  {/* Header Row */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-1 bg-black text-white text-[10px] font-bold uppercase tracking-widest">{uc.member}</span>
                      <span className="text-[10px] font-black text-[var(--t-ink-muted)]">{uc.team}</span>
                    </div>
                    <span
                      className="px-2 py-1 text-[10px] font-bold uppercase tracking-widest border border-[rgba(20,24,33,0.10)]"
                      style={uc.status === 'Done'
                        ? { background: 'rgba(16,185,129,0.10)', color: '#065F46' }
                        : { background: 'rgba(245,158,11,0.10)', color: '#92400E' }
                      }
                    >
                      {uc.status}
                    </span>
                  </div>

                  {/* Pillar & Tools */}
                  <div className="mb-4">
                    <div className="text-lg font-black text-[var(--t-orange)] mb-2">{uc.pillar}</div>
                    <div className="flex flex-wrap gap-1">
                      {uc.tools.map((t, tidx) => (
                        <span key={tidx} className="px-2 py-0.5 bg-[#F0F2F7] text-[10px] font-bold border border-[rgba(20,24,33,0.10)]">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Pain Point */}
                  <div className="mb-4">
                    <span className="text-[10px] font-black uppercase tracking-widest text-[var(--t-ink-muted)] block mb-1">Pain Point</span>
                    <p className="text-sm font-medium leading-relaxed">{uc.painPoint}</p>
                  </div>

                  {/* Impact */}
                  <div className="mt-auto pt-4 border-t border-[rgba(20,24,33,0.08)]">
                    <span className="text-[10px] font-black uppercase tracking-widest text-[var(--t-ink)] block mb-1">Output & Impact</span>
                    <p className="text-sm font-bold leading-relaxed">{uc.impact}</p>
                  </div>

                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
