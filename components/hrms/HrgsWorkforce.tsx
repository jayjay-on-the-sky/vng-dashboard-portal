"use client";

import React, { useState } from 'react';

// ── DATA ──────────────────────────────────────────────────────────────────────

const WORKFORCE_KPIS = [
  { label: 'Net Headcount', value: '3,314', sub: 'Ending May \'26', tag: 'FC\'26 Avg: 3,436', color: 'var(--t-ink)' },
  { label: 'Gross Headcount', value: '3,644', sub: 'YTD May \'26', tag: 'Annual Plan: 3,661', color: 'var(--t-orange)' },
  { label: 'Vietnam', value: '3,197', sub: '96.5% of total', tag: 'Domestic workforce', color: '#16a34a' },
  { label: 'Overseas', value: '117', sub: '3.5% of total', tag: 'International staff', color: '#7c3aed' },
];

const HC_BY_BU = [
  { name: 'VNGGames', val: 968, pct: 100 },
  { name: 'Zalo', val: 946, pct: 97.7 },
  { name: 'ZaloPay', val: 616, pct: 63.7 },
  { name: 'Corp. Platform', val: 296, pct: 30.6 },
  { name: 'Zingplay', val: 235, pct: 24.3 },
  { name: 'Greennode', val: 188, pct: 19.4 },
  { name: 'Incubator', val: 59, pct: 6.1 },
  { name: 'SMT', val: 6, pct: 0.6 },
];

const HC_BY_AGE = [
  { name: '25–29 yrs', val: 970, pct: 100, color: 'var(--t-orange)' },
  { name: '30–34 yrs', val: 851, pct: 87.7, color: 'var(--t-orange)' },
  { name: '>35 yrs', val: 839, pct: 86.5, color: 'var(--t-orange)' },
  { name: '≤25 yrs', val: 654, pct: 67.4, color: 'var(--t-orange)' },
];

const HC_BY_LEVEL = [
  { name: 'L2', val: 1733, pct: 100, color: '#16a34a' },
  { name: 'L1', val: 1257, pct: 72.5, color: '#16a34a' },
  { name: 'L3', val: 280, pct: 16.2, color: '#16a34a' },
  { name: 'L4', val: 40, pct: 2.3, color: '#16a34a' },
  { name: 'L5', val: 4, pct: 0.2, color: '#16a34a' },
];

const SENIORITY = [
  { label: '<6 months', val: 400, pct: '12.1%', hi: false },
  { label: '0.5–1 yr', val: 395, pct: '11.9%', hi: false },
  { label: '1–2 yrs', val: 351, pct: '10.6%', hi: false },
  { label: '2–3 yrs', val: 299, pct: '9.0%', hi: false },
  { label: '3–4 yrs', val: 342, pct: '10.3%', hi: false },
  { label: '4–5 yrs', val: 308, pct: '9.3%', hi: false },
  { label: '>5 yrs', val: 1219, pct: '36.8%', hi: true },
];

// 1.3 Turnover
const TURNOVER_KPIS = [
  { label: 'Total Exits YTD', value: '330', sub: 'May \'26 leavers', tag: 'Vol: 252 · Invol: 78', color: 'var(--t-ink)' },
  { label: 'Total Turnover % YTD', value: '9.1%', sub: 'vs FY\'25: 21.3%', tag: '↓ Strong improvement YoY', color: '#16a34a' },
  { label: 'Highest BU', value: 'Greennode', sub: '13.8% YTD\'26', tag: 'FY\'25: 38.0%', color: 'var(--t-orange)', small: true },
  { label: 'Highest Job Family', value: 'Data', sub: '17.6% YTD\'26', tag: 'FY\'25: 32.2%', color: '#7c3aed' },
];

const TURNOVER_BY_BU = [
  { name: 'VNGGames', ytd: 10.0, fy25: 19.2 },
  { name: 'Zalo', ytd: 8.2, fy25: 18.1 },
  { name: 'ZaloPay', ytd: 10.2, fy25: 23.7 },
  { name: 'Greennode', ytd: 13.8, fy25: 38.0 },
  { name: 'Corp. Platform', ytd: 5.0, fy25: 12.4 },
  { name: 'Zingplay', ytd: 6.7, fy25: 14.9 },
  { name: 'Incubator', ytd: 6.3, fy25: 11.2 },
];

const TURNOVER_DETAIL_BU = [
  { bu: 'VNGGames', grossHc: 1076, vol: 65, invol: 43, total: 108, pctVS: '6.0%', pctIS: '4.0%', pctTotal: '10.0%', flag: 'warn' },
  { bu: 'Zingplay', grossHc: 252, vol: 9, invol: 8, total: 17, pctVS: '3.6%', pctIS: '3.2%', pctTotal: '6.7%', flag: 'good' },
  { bu: 'Zalo', grossHc: 1031, vol: 83, invol: 2, total: 85, pctVS: '8.1%', pctIS: '0.2%', pctTotal: '8.2%', flag: 'good' },
  { bu: 'ZaloPay', grossHc: 686, vol: 59, invol: 11, total: 70, pctVS: '8.6%', pctIS: '1.6%', pctTotal: '10.2%', flag: 'warn' },
  { bu: 'Greennode', grossHc: 218, vol: 20, invol: 10, total: 30, pctVS: '9.2%', pctIS: '4.6%', pctTotal: '13.8%', flag: 'bad' },
  { bu: 'Incubator', grossHc: 63, vol: 3, invol: 1, total: 4, pctVS: '4.8%', pctIS: '1.6%', pctTotal: '6.3%', flag: 'good' },
  { bu: 'Corp. Platform', grossHc: 318, vol: 13, invol: 3, total: 16, pctVS: '4.1%', pctIS: '0.9%', pctTotal: '5.0%', flag: 'good' },
];

const TURNOVER_JF = [
  { jf: 'Tech', grossHc: 1114, vol: 75, invol: 14, pctTotal: '8.0%', flag: '' },
  { jf: 'Data', grossHc: 170, vol: 27, invol: 3, pctTotal: '17.6%', flag: 'bad' },
  { jf: 'Product', grossHc: 789, vol: 67, invol: 24, pctTotal: '11.5%', flag: 'warn' },
  { jf: 'Marketing', grossHc: 521, vol: 42, invol: 23, pctTotal: '12.5%', flag: 'warn' },
  { jf: 'Sales', grossHc: 177, vol: 7, invol: 10, pctTotal: '9.6%', flag: '' },
  { jf: 'Game Dev', grossHc: 324, vol: 7, invol: 5, pctTotal: '3.7%', flag: 'good' },
  { jf: 'Biz Ops', grossHc: 564, vol: 28, invol: 23, pctTotal: '9.0%', flag: '' },
];

const TENURE_TURNOVER = [
  { label: '<6 months', pct: 8.5, bar: 52 },
  { label: '0.5–1 yr', pct: 10.0, bar: 61 },
  { label: '1–2 yrs', pct: 16.4, bar: 100, hi: true },
  { label: '2–3 yrs', pct: 13.6, bar: 82.9 },
  { label: '3–4 yrs', pct: 13.2, bar: 80.5 },
  { label: '4–5 yrs', pct: 8.3, bar: 50.6 },
  { label: '>5 yrs', pct: 6.0, bar: 36.6 },
];

// ── HELPERS ───────────────────────────────────────────────────────────────────

function BarRow({ label, pct, val, color = 'var(--t-ink)' }: { label: string; pct: number; val: string | number; color?: string }) {
  return (
    <div className="flex items-center gap-3 mb-2">
      <div className="w-28 shrink-0 text-sm font-medium text-[var(--t-ink-muted)] truncate">{label}</div>
      <div className="flex-1 h-2 rounded-full bg-[var(--t-warm-tint-2)] overflow-hidden">
        <div className="h-full rounded-full transition-all duration-700" style={{ width: `${pct}%`, background: color }} />
      </div>
      <div className="w-12 text-right text-sm font-bold text-[var(--t-ink)] shrink-0">{val}</div>
    </div>
  );
}

function FlagCell({ flag, children }: { flag: string; children: React.ReactNode }) {
  const cls = flag === 'bad' ? 'text-red-600 font-bold' : flag === 'warn' ? 'text-amber-700 font-bold' : flag === 'good' ? 'text-green-700 font-bold' : '';
  return <td className={`p-3 text-right text-sm ${cls}`}>{children}</td>;
}

type SubTab1 = '1.1' | '1.2' | '1.3';
type SubTab2 = '2.1' | '2.2' | '2.3' | '2.4' | '2.5';
type SubTab3 = '3.1' | '3.2';
type MainTab = 'workforce' | 'hrsystem' | 'governance';

// ── MAIN COMPONENT ─────────────────────────────────────────────────────────────

export default function HrgsWorkforce() {
  const [mainTab, setMainTab] = useState<MainTab>('workforce');
  const [sub1, setSub1] = useState<SubTab1>('1.1');
  const [sub2, setSub2] = useState<SubTab2>('2.1');
  const [sub3, setSub3] = useState<SubTab3>('3.1');

  const mainTabs: { key: MainTab; label: string }[] = [
    { key: 'workforce', label: '① Workforce & Staff Cost' },
    { key: 'hrsystem', label: '② HR System' },
    { key: 'governance', label: '③ Governance' },
  ];

  const sub1Tabs: { key: SubTab1; label: string }[] = [
    { key: '1.1', label: '1.1 Workforce' },
    { key: '1.2', label: '1.2 Headcount & Cash Comp' },
    { key: '1.3', label: '1.3 Turnover Rate' },
  ];

  const sub2Tabs: { key: SubTab2; label: string }[] = [
    { key: '2.1', label: '2.1 ATS Closure' },
    { key: '2.2', label: '2.2 Single-user TA App' },
    { key: '2.3', label: '2.3 Career Sites' },
    { key: '2.4', label: '2.4 HR Transformation' },
    { key: '2.5', label: '2.5 Odoo System' },
  ];

  const sub3Tabs: { key: SubTab3; label: string }[] = [
    { key: '3.1', label: '3.1 e-Contract (Decree 337)' },
    { key: '3.2', label: '3.2 ISO Audit' },
  ];

  const activeSubs = mainTab === 'workforce' ? sub1Tabs : mainTab === 'hrsystem' ? sub2Tabs : sub3Tabs;
  const activeSub = mainTab === 'workforce' ? sub1 : mainTab === 'hrsystem' ? sub2 : sub3;

  return (
    <section className="nb-section fill-canvas border-b-2 border-border">
      <div className="container mx-auto px-4 md:px-6">

        {/* Section Header */}
        <div className="mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <h2 className="text-[4.5rem] leading-[0.95] font-black uppercase tracking-tight text-[var(--t-orange)]">
              HRGS<br />Dashboard
            </h2>
            <p className="text-[var(--t-ink-muted)] font-medium mt-2">HR General Services · Monthly Report — YTD May 2026</p>
          </div>
          <div className="text-sm font-bold text-[var(--t-ink-muted)] border border-[rgba(20,24,33,0.10)] px-4 py-2 self-start">
            As at 31 May 2026 · Confidential · Internal Use Only
          </div>
        </div>

        {/* Main Tab Navigation */}
        <div className="flex flex-wrap gap-2 mb-4">
          {mainTabs.map(t => (
            <button
              key={t.key}
              onClick={() => setMainTab(t.key)}
              className={`nb-btn ${mainTab === t.key ? 'nb-btn-black' : 'bg-white text-black'}`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Sub Tab Navigation */}
        <div className="flex flex-wrap gap-2 mb-8 pl-1 border-l-4 border-[var(--t-ink)]">
          {activeSubs.map((t: { key: string; label: string }) => (
            <button
              key={t.key}
              onClick={() => {
                if (mainTab === 'workforce') setSub1(t.key as SubTab1);
                else if (mainTab === 'hrsystem') setSub2(t.key as SubTab2);
                else setSub3(t.key as SubTab3);
              }}
              className={`nb-btn text-sm ${activeSub === t.key ? 'nb-btn-blue' : 'bg-[var(--t-warm-tint-2)] text-[var(--t-ink)]'}`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* ──────── TAB 1: WORKFORCE ──────── */}
        {mainTab === 'workforce' && (
          <div>
            {/* 1.1 Workforce */}
            {sub1 === '1.1' && (
              <div className="space-y-8">
                {/* KPI Row */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {WORKFORCE_KPIS.map((k, i) => (
                    <div key={i} className="nb-card p-6">
                      <div className="text-xs font-bold uppercase tracking-widest text-[var(--t-ink-muted)] mb-2">{k.label}</div>
                      <div className="font-black text-4xl leading-none mb-1" style={{ color: k.color }}>{k.value}</div>
                      <div className="text-sm text-[var(--t-ink-muted)] mb-2">{k.sub}</div>
                      <div className="text-xs font-bold bg-[var(--t-warm-tint-2)] text-[var(--t-ink)] px-2 py-1 inline-block">{k.tag}</div>
                    </div>
                  ))}
                </div>

                {/* 3-col grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* HC by BU */}
                  <div className="nb-card p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-black uppercase tracking-wide text-sm">Net HC by Business Unit</h3>
                      <span className="text-xs text-[var(--t-ink-muted)]">Total: 3,314</span>
                    </div>
                    {HC_BY_BU.map((r, i) => (
                      <BarRow key={i} label={r.name} pct={r.pct} val={r.val} color="var(--t-ink)" />
                    ))}
                  </div>

                  {/* Gender + Market */}
                  <div className="flex flex-col gap-4">
                    <div className="nb-card p-6 flex-1">
                      <h3 className="font-black uppercase tracking-wide text-sm mb-4">Gender Split</h3>
                      <div className="space-y-3">
                        <div>
                          <div className="flex justify-between text-sm mb-1"><span className="font-medium">Male</span><span className="font-bold">2,012 (60.7%)</span></div>
                          <div className="h-2 bg-[var(--t-warm-tint-2)] rounded-full overflow-hidden"><div className="h-full rounded-full bg-[var(--t-ink)]" style={{ width: '60.7%' }} /></div>
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-1"><span className="font-medium">Female</span><span className="font-bold">1,302 (39.3%)</span></div>
                          <div className="h-2 bg-[var(--t-warm-tint-2)] rounded-full overflow-hidden"><div className="h-full rounded-full bg-[var(--t-orange)]" style={{ width: '39.3%' }} /></div>
                        </div>
                      </div>
                    </div>
                    <div className="nb-card p-6 flex-1">
                      <h3 className="font-black uppercase tracking-wide text-sm mb-4">Market Distribution</h3>
                      <div className="space-y-3">
                        <div>
                          <div className="flex justify-between text-sm mb-1"><span className="font-medium">Vietnam</span><span className="font-bold">3,197 (96.5%)</span></div>
                          <div className="h-2 bg-[var(--t-warm-tint-2)] rounded-full overflow-hidden"><div className="h-full rounded-full bg-green-600" style={{ width: '96.5%' }} /></div>
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-1"><span className="font-medium">Overseas</span><span className="font-bold">117 (3.5%)</span></div>
                          <div className="h-2 bg-[var(--t-warm-tint-2)] rounded-full overflow-hidden"><div className="h-full rounded-full bg-violet-600" style={{ width: '3.5%' }} /></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Age + Level */}
                  <div className="nb-card p-6">
                    <h3 className="font-black uppercase tracking-wide text-sm mb-4">Net HC by Age Group</h3>
                    {HC_BY_AGE.map((r, i) => (
                      <BarRow key={i} label={r.name} pct={r.pct} val={r.val} color="var(--t-orange)" />
                    ))}
                    <div className="my-4 border-t border-[rgba(20,24,33,0.08)]" />
                    <h3 className="font-black uppercase tracking-wide text-sm mb-4">Net HC by Level Group</h3>
                    {HC_BY_LEVEL.map((r, i) => (
                      <BarRow key={i} label={r.name} pct={r.pct} val={r.val} color="#16a34a" />
                    ))}
                  </div>
                </div>

                {/* Seniority */}
                <div className="nb-card p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-black uppercase tracking-wide text-sm">Net HC by Seniority Group</h3>
                    <span className="text-xs text-[var(--t-ink-muted)]">Total: 3,314</span>
                  </div>
                  <div className="grid grid-cols-4 md:grid-cols-7 gap-4">
                    {SENIORITY.map((s, i) => (
                      <div key={i} className="text-center">
                        <div className={`text-3xl font-black ${s.hi ? 'text-blue-600' : 'text-[var(--t-ink)]'}`}>{s.val}</div>
                        <div className="text-xs text-[var(--t-ink-muted)] mt-1 leading-tight">{s.label}</div>
                        <div className={`text-sm font-bold mt-1 ${s.hi ? 'text-blue-600' : 'text-[var(--t-ink-muted)]'}`}>{s.pct}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 1.2 Headcount & Cash Comp */}
            {sub1 === '1.2' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: 'Apr \'26 Actual HC', value: '3,290', sub: 'Ending PE headcount', tag: 'Annual Plan: 3,661', color: 'var(--t-ink)' },
                    { label: 'Attainment vs Annual Plan', value: '89.9%', sub: 'Apr\'26 Actual ÷ Annual Plan', tag: 'FC\'26 vs AP: 96.9%', color: 'var(--t-orange)' },
                    { label: 'Gap vs Forecast', value: '−259', sub: 'FC\'26 (3,549) − Actual (3,290)', tag: 'vs Annual Plan: −371 HC', color: '#2563eb' },
                    { label: 'FC \'26 Cash Comp', value: '2,998B', sub: 'VND billion', tag: '98.3% of Annual Plan', color: '#16a34a' },
                  ].map((k, i) => (
                    <div key={i} className="nb-card p-6">
                      <div className="text-xs font-bold uppercase tracking-widest text-[var(--t-ink-muted)] mb-2">{k.label}</div>
                      <div className="font-black text-4xl leading-none mb-1" style={{ color: k.color }}>{k.value}</div>
                      <div className="text-sm text-[var(--t-ink-muted)] mb-2">{k.sub}</div>
                      <div className="text-xs font-bold bg-[var(--t-warm-tint-2)] text-[var(--t-ink)] px-2 py-1 inline-block">{k.tag}</div>
                    </div>
                  ))}
                </div>
                <div className="nb-card p-6">
                  <h3 className="font-black uppercase tracking-wide text-sm mb-2">HC Attainment & Gap by BU</h3>
                  <p className="text-xs text-[var(--t-ink-muted)] mb-6">Apr '26 Actual vs Forecast '26 & Annual Plan '26</p>
                  {[
                    { bu: 'VNGGames', actual: 920, fc: 960, ap: 1030 },
                    { bu: 'Zalo', actual: 890, fc: 950, ap: 980 },
                    { bu: 'ZaloPay', actual: 560, fc: 610, ap: 650 },
                    { bu: 'Greennode', actual: 170, fc: 200, ap: 220 },
                    { bu: 'Corp. Platform', actual: 285, fc: 290, ap: 310 },
                    { bu: 'Zingplay', actual: 225, fc: 240, ap: 255 },
                    { bu: 'Incubator', actual: 58, fc: 65, ap: 72 },
                  ].map((r, i) => {
                    const attainment = (r.actual / r.ap) * 100;
                    const barColor = attainment >= 95 ? '#16a34a' : attainment >= 88 ? '#3891c8' : '#1e3a6b';
                    return (
                      <div key={i} className="flex items-center gap-4 mb-3">
                        <div className="w-28 shrink-0 text-sm font-bold text-[var(--t-ink)]">{r.bu}</div>
                        <div className="flex-1">
                          <div className="flex gap-2 items-center mb-1">
                            <span className="text-xs text-[var(--t-ink-muted)] w-14">Actual</span>
                            <div className="flex-1 h-2 bg-[var(--t-warm-tint-2)] rounded-full overflow-hidden">
                              <div className="h-full rounded-full" style={{ width: `${(r.actual / r.ap) * 100}%`, background: barColor }} />
                            </div>
                            <span className="text-xs font-bold w-10 text-right">{r.actual}</span>
                          </div>
                          <div className="flex gap-2 items-center">
                            <span className="text-xs text-[var(--t-ink-muted)] w-14">FC '26</span>
                            <div className="flex-1 h-1.5 bg-[var(--t-warm-tint-2)] rounded-full overflow-hidden">
                              <div className="h-full rounded-full bg-[rgba(20,24,33,0.2)]" style={{ width: `${(r.fc / r.ap) * 100}%` }} />
                            </div>
                            <span className="text-xs text-[var(--t-ink-muted)] w-10 text-right">{r.fc}</span>
                          </div>
                        </div>
                        <div className="w-14 text-right shrink-0">
                          <span className="text-xs font-black" style={{ color: barColor }}>{attainment.toFixed(0)}%</span>
                        </div>
                      </div>
                    );
                  })}
                  <div className="flex flex-wrap gap-4 mt-4 pt-4 border-t border-[rgba(20,24,33,0.08)] text-xs text-[var(--t-ink-muted)]">
                    <span><span className="inline-block w-3 h-3 rounded-sm bg-green-600 align-middle mr-1" />≥ 95% attainment</span>
                    <span><span className="inline-block w-3 h-3 rounded-sm bg-blue-500 align-middle mr-1" />88–94% attainment</span>
                    <span><span className="inline-block w-3 h-3 rounded-sm bg-blue-900 align-middle mr-1" />&lt; 88% attainment</span>
                    <span className="ml-auto font-bold text-[var(--t-ink)]">Total gap to Forecast: <span className="text-blue-600">−259 HC</span></span>
                  </div>
                </div>
              </div>
            )}

            {/* 1.3 Turnover */}
            {sub1 === '1.3' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {TURNOVER_KPIS.map((k, i) => (
                    <div key={i} className="nb-card p-6">
                      <div className="text-xs font-bold uppercase tracking-widest text-[var(--t-ink-muted)] mb-2">{k.label}</div>
                      <div className={`font-black leading-none mb-1 ${k.small ? 'text-2xl' : 'text-4xl'}`} style={{ color: k.color }}>{k.value}</div>
                      <div className="text-sm text-[var(--t-ink-muted)] mb-2">{k.sub}</div>
                      <div className="text-xs font-bold bg-[var(--t-warm-tint-2)] text-[var(--t-ink)] px-2 py-1 inline-block">{k.tag}</div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Turnover by BU bars */}
                  <div className="nb-card p-6">
                    <h3 className="font-black uppercase tracking-wide text-sm mb-4">Turnover by Business Unit</h3>
                    <p className="text-xs text-[var(--t-ink-muted)] mb-4">YTD May'26 vs FY'25</p>
                    {TURNOVER_BY_BU.map((r, i) => (
                      <div key={i} className="mb-3">
                        <div className="flex justify-between text-xs font-bold mb-1">
                          <span className="text-[var(--t-ink)]">{r.name}</span>
                          <span className={r.ytd > 12 ? 'text-red-600' : r.ytd > 9 ? 'text-amber-700' : 'text-green-700'}>{r.ytd}%</span>
                        </div>
                        <div className="flex gap-1">
                          <div className="flex-1 h-2 bg-[var(--t-warm-tint-2)] rounded-full overflow-hidden">
                            <div className="h-full rounded-full bg-blue-500" style={{ width: `${(r.ytd / 38) * 100}%` }} />
                          </div>
                        </div>
                        <div className="flex gap-1 mt-1">
                          <div className="flex-1 h-1.5 bg-[var(--t-warm-tint-2)] rounded-full overflow-hidden">
                            <div className="h-full rounded-full bg-[rgba(20,24,33,0.15)]" style={{ width: `${(r.fy25 / 38) * 100}%` }} />
                          </div>
                        </div>
                        <div className="text-xs text-[var(--t-ink-muted)] mt-0.5">FY'25: {r.fy25}%</div>
                      </div>
                    ))}
                  </div>

                  {/* Tenure turnover */}
                  <div className="nb-card p-6">
                    <h3 className="font-black uppercase tracking-wide text-sm mb-4">Turnover by Tenure</h3>
                    <p className="text-xs text-[var(--t-ink-muted)] mb-4">% Total YTD'26</p>
                    {TENURE_TURNOVER.map((r, i) => (
                      <BarRow key={i} label={r.label} pct={r.bar} val={`${r.pct}%`}
                        color={r.hi ? 'var(--t-orange)' : r.pct > 12 ? '#3891c8' : 'var(--t-ink)'}
                      />
                    ))}
                    <div className="mt-4 pt-4 border-t border-[rgba(20,24,33,0.08)] text-sm text-[var(--t-ink-muted)] leading-relaxed">
                      <span className="font-bold text-blue-600">1–2 yr tenure group</span> has the highest YTD rate at 16.4% — mid-career retention risk window.
                    </div>
                  </div>

                  {/* Job family detail */}
                  <div className="nb-card p-6">
                    <h3 className="font-black uppercase tracking-wide text-sm mb-4">Turnover by Job Family</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left">
                        <thead>
                          <tr className="bg-[var(--t-warm-tint-2)] border-b border-[rgba(20,24,33,0.08)]">
                            <th className="p-2 text-xs font-black uppercase tracking-wider">Job Family</th>
                            <th className="p-2 text-xs font-black uppercase tracking-wider text-right">Gross HC</th>
                            <th className="p-2 text-xs font-black uppercase tracking-wider text-right">% Total</th>
                          </tr>
                        </thead>
                        <tbody>
                          {TURNOVER_JF.map((r, i) => (
                            <tr key={i} className="border-b border-[rgba(20,24,33,0.06)] hover:bg-[var(--t-warm-tint-2)] transition-colors">
                              <td className="p-2 text-sm font-bold text-[var(--t-ink)]">{r.jf}</td>
                              <td className="p-2 text-sm text-right text-[var(--t-ink-muted)]">{r.grossHc.toLocaleString()}</td>
                              <FlagCell flag={r.flag}>{r.pctTotal}</FlagCell>
                            </tr>
                          ))}
                          <tr className="bg-[var(--t-warm-tint-2)] font-bold">
                            <td className="p-2 text-sm">Total</td>
                            <td className="p-2 text-sm text-right">3,669</td>
                            <td className="p-2 text-sm text-right text-green-700">9.7%</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                {/* Detail tables */}
                <div className="nb-card p-6">
                  <h3 className="font-black uppercase tracking-wide text-sm mb-2">Detailed Turnover — By Business Unit</h3>
                  <p className="text-xs text-[var(--t-ink-muted)] mb-4">YTD May'26 vs FY'25</p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[700px]">
                      <thead>
                        <tr className="bg-[var(--t-warm-tint-2)] border-b border-[rgba(20,24,33,0.08)]">
                          {['Business Unit', 'Gross HC', 'Voluntary', 'Involuntary', 'Total', '%VS', '%IS', '% Total'].map(h => (
                            <th key={h} className="p-3 text-xs font-black uppercase tracking-wider text-right first:text-left">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {TURNOVER_DETAIL_BU.map((r, i) => (
                          <tr key={i} className="border-b border-[rgba(20,24,33,0.06)] hover:bg-[var(--t-warm-tint-2)] transition-colors">
                            <td className="p-3 text-sm font-bold text-[var(--t-ink)]">{r.bu}</td>
                            <td className="p-3 text-sm text-right text-[var(--t-ink-muted)]">{r.grossHc.toLocaleString()}</td>
                            <td className="p-3 text-sm text-right text-[var(--t-ink-muted)]">{r.vol}</td>
                            <td className="p-3 text-sm text-right text-[var(--t-ink-muted)]">{r.invol}</td>
                            <td className="p-3 text-sm text-right font-bold text-[var(--t-ink)]">{r.total}</td>
                            <td className="p-3 text-sm text-right text-[var(--t-ink-muted)]">{r.pctVS}</td>
                            <td className="p-3 text-sm text-right text-[var(--t-ink-muted)]">{r.pctIS}</td>
                            <FlagCell flag={r.flag}>{r.pctTotal}</FlagCell>
                          </tr>
                        ))}
                        <tr className="bg-[var(--t-warm-tint-2)] font-bold">
                          <td className="p-3 text-sm">Total</td>
                          <td className="p-3 text-sm text-right">3,644</td>
                          <td className="p-3 text-sm text-right">252</td>
                          <td className="p-3 text-sm text-right">78</td>
                          <td className="p-3 text-sm text-right">330</td>
                          <td className="p-3 text-sm text-right text-green-700">6.9%</td>
                          <td className="p-3 text-sm text-right">2.1%</td>
                          <td className="p-3 text-sm text-right text-green-700">9.1%</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ──────── TAB 2: HR SYSTEM ──────── */}
        {mainTab === 'hrsystem' && (
          <div>
            {/* 2.1 ATS Closure */}
            {sub2 === '2.1' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: 'Total Docs', value: '26', color: 'var(--t-ink)' },
                    { label: 'Completed', value: '12', color: '#16a34a' },
                    { label: 'In Progress', value: '5', color: '#b45309' },
                    { label: 'Not Started', value: '9', color: '#94a3b8' },
                  ].map((k, i) => (
                    <div key={i} className="nb-card p-6 text-center">
                      <div className="text-xs font-bold uppercase tracking-widest text-[var(--t-ink-muted)] mb-2">{k.label}</div>
                      <div className="font-black text-5xl leading-none" style={{ color: k.color }}>{k.value}</div>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="nb-card p-6">
                      <h3 className="font-black uppercase tracking-wide text-sm mb-3">Overall Completion</h3>
                      <div className="flex justify-between text-sm mb-2"><span className="font-bold">46%</span><span className="text-amber-700 font-bold">Target: 05 Jun 2026</span></div>
                      <div className="h-4 bg-[var(--t-warm-tint-2)] rounded-full overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: '46%', background: 'linear-gradient(90deg,#2563eb,#f59e0b)' }} />
                      </div>
                    </div>
                    <div className="nb-card p-6">
                      <h3 className="font-black uppercase tracking-wide text-sm mb-4">Key Timeline</h3>
                      <div className="space-y-3">
                        <div className="flex items-start gap-3 pb-3 border-b border-[rgba(20,24,33,0.06)]">
                          <div className="w-2.5 h-2.5 rounded-full bg-green-500 shrink-0 mt-1" />
                          <div className="flex-1 text-sm text-[var(--t-ink-muted)]">Server shutdown — TSE reviewed docs, source code & successful deployment</div>
                          <div className="text-xs font-mono text-blue-600 shrink-0">29 May</div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="w-2.5 h-2.5 rounded-full bg-amber-400 shrink-0 mt-1" />
                          <div className="flex-1 text-sm text-[var(--t-ink-muted)]">Full project closure & closure report submitted</div>
                          <div className="text-xs font-mono text-blue-600 shrink-0">05 Jun</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="nb-card p-6">
                    <h3 className="font-black uppercase tracking-wide text-sm mb-4">Progress by Group</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left">
                        <thead>
                          <tr className="bg-[var(--t-warm-tint-2)] border-b border-[rgba(20,24,33,0.08)]">
                            {['Group', 'Total', 'Done', 'WIP', 'Todo', '%'].map(h => (
                              <th key={h} className="p-2 text-xs font-black uppercase tracking-wider text-right first:text-left">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            { name: '1. Acceptance & Handover', total: 5, done: 3, wip: 2, todo: 0, pct: '60%', flag: 'warn' },
                            { name: '2. Technical', total: 7, done: 7, wip: 0, todo: 0, pct: '100%', flag: 'good' },
                            { name: '3. Project Management', total: 5, done: 1, wip: 0, todo: 1, pct: '50%', flag: 'warn' },
                            { name: '4. Finance & Contracts', total: 4, done: 0, wip: 3, todo: 1, pct: '0%', flag: 'bad' },
                            { name: '5. HR & Resources', total: 4, done: 1, wip: 0, todo: 2, pct: '33%', flag: 'warn' },
                            { name: '6. Quality & Compliance', total: 3, done: 0, wip: 0, todo: 2, pct: '0%', flag: 'bad' },
                            { name: '7. Archive & Comms', total: 3, done: 0, wip: 0, todo: 3, pct: '0%', flag: 'bad' },
                          ].map((r, i) => (
                            <tr key={i} className="border-b border-[rgba(20,24,33,0.06)] hover:bg-[var(--t-warm-tint-2)] transition-colors">
                              <td className="p-2 text-xs font-medium text-[var(--t-ink)]">{r.name}</td>
                              <td className="p-2 text-sm text-right">{r.total}</td>
                              <td className="p-2 text-sm text-right text-green-700 font-bold">{r.done}</td>
                              <td className="p-2 text-sm text-right text-amber-700">{r.wip}</td>
                              <td className="p-2 text-sm text-right text-[var(--t-ink-muted)]">{r.todo}</td>
                              <FlagCell flag={r.flag}>{r.pct}</FlagCell>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div className="mt-4 space-y-2">
                      {[
                        { label: 'Technical', pct: 100, color: '#16a34a' },
                        { label: 'Acceptance & Handover', pct: 60, color: '#2563eb' },
                        { label: 'Project Management', pct: 50, color: '#f59e0b' },
                        { label: 'HR & Resources', pct: 33, color: '#f59e0b' },
                        { label: 'Finance / Quality / Archive', pct: 0, color: '#ef4444' },
                      ].map((r, i) => (
                        <div key={i}>
                          <div className="flex justify-between text-xs mb-1"><span className="text-[var(--t-ink-muted)]">{r.label}</span><span className="font-bold" style={{ color: r.color }}>{r.pct}%</span></div>
                          <div className="h-2 bg-[var(--t-warm-tint-2)] rounded-full overflow-hidden">
                            <div className="h-full rounded-full" style={{ width: `${r.pct}%`, background: r.color }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 2.2 Single-user TA App */}
            {sub2 === '2.2' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4 max-w-md">
                  <div className="nb-card p-6 text-center">
                    <div className="font-black text-4xl text-amber-700">~90%</div>
                    <div className="text-xs text-[var(--t-ink-muted)] mt-2 uppercase tracking-widest">Phase 1 Complete</div>
                  </div>
                  <div className="nb-card p-6 text-center">
                    <div className="font-black text-4xl text-[var(--t-ink)]">v2.3.2</div>
                    <div className="text-xs text-[var(--t-ink-muted)] mt-2 uppercase tracking-widest">Latest Release</div>
                    <div className="text-xs font-bold text-green-600 mt-1">UAT Passed ✓</div>
                  </div>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="nb-card p-6">
                    <h3 className="font-black uppercase tracking-wide text-sm mb-4">What Shipped This Month</h3>
                    {[
                      { version: 'v2.3.0 — 15 May · Hardening Sprint', items: ['JD full-screen viewer & PDF inline viewing', 'Outlook session-expired banner; duplicate-app guard', 'Health page for background workers'] },
                      { version: 'v2.3.1 — 18 May · Calendar Integration', items: ['Outlook Calendar: schedule, confirm, reschedule, cancel', 'Teams meeting auto-link; personal invitation messages', 'Backup & Restore (manual + daily); Release Notes UI'] },
                      { version: 'v2.3.2 — 22 May · Major Release ✓ UAT', items: ['Job import; Candidate Overview redesign (Summary, Strengths, Risks)', 'Interview scheduling; Improved AI scoring logic', 'Pipeline quick-view sidebar with per-poll lookback'] },
                    ].map((v, i) => (
                      <div key={i} className="mb-5">
                        <div className="text-xs font-bold uppercase tracking-wider text-[var(--t-ink-muted)] mb-2 pb-1 border-b border-[rgba(20,24,33,0.08)]">{v.version}</div>
                        <ul className="space-y-1">
                          {v.items.map((item, j) => (
                            <li key={j} className="flex items-start gap-2 text-sm text-[var(--t-ink-muted)]">
                              <span className="text-[var(--t-ink)] mt-0.5">›</span>{item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-4">
                    <div className="nb-card p-6">
                      <h3 className="font-black uppercase tracking-wide text-sm mb-4">Coming Next — v2.4.0 (Early June)</h3>
                      <div className="text-xs font-bold uppercase tracking-wider text-[var(--t-ink-muted)] mb-2">Interview Prep & Notetaking</div>
                      <ul className="space-y-1">
                        {['Case File tab; AI-generated screening prep', 'Split-view notes editor; AI Recap (quote-only)', 'Candidate Case Report; SharePoint folder sync per candidate'].map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-[var(--t-ink-muted)]"><span className="text-[var(--t-ink)] mt-0.5">›</span>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="nb-card p-6">
                      <h3 className="font-black uppercase tracking-wide text-sm mb-4">Phases Roadmap</h3>
                      {[
                        { label: 'Phase 1 — Single-user TA App', sub: '~90% complete · Pending sign-off', color: 'bg-amber-400' },
                        { label: 'Phase 2 — Cloud + Multi-user', sub: 'Planned · Post Phase 1', color: 'bg-slate-300' },
                        { label: 'Phase 3 — Data & Governance', sub: 'Planned · Post Phase 2', color: 'bg-slate-300' },
                      ].map((r, i) => (
                        <div key={i} className="flex items-start gap-3 pb-3 mb-3 border-b border-[rgba(20,24,33,0.06)] last:border-0 last:mb-0 last:pb-0">
                          <div className={`w-2.5 h-2.5 rounded-full ${r.color} shrink-0 mt-1`} />
                          <div>
                            <div className="text-sm font-bold text-[var(--t-ink)]">{r.label}</div>
                            <div className="text-xs text-[var(--t-ink-muted)]">{r.sub}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 2.3 Career Sites */}
            {sub2 === '2.3' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="nb-card p-6">
                  <h3 className="font-black uppercase tracking-wide text-sm mb-4">Project Overview — career.vng.com.vn Full Rebuild</h3>
                  <div className="text-xs font-bold uppercase tracking-wider text-[var(--t-ink-muted)] mb-3">Three Strategic Pillars</div>
                  {[
                    { title: 'Brand & Talent', desc: 'Credible artefact of VNG\'s engineering culture; modern, fast, distinctly VNG. A real recruiting funnel, not a role directory.' },
                    { title: 'AI-Native Showcase', desc: 'Target ≥50% AI-generated code. CMS replaced by AI prompt-to-page system — CBC describes a page, AI generates it.' },
                    { title: 'People-Empowering Platform', desc: 'HR/TA and CBC launch landing pages & events in plain language with no IT release cycle.' },
                  ].map((p, i) => (
                    <div key={i} className="mb-3 flex items-start gap-2 text-sm">
                      <span className="text-[var(--t-ink)] font-bold mt-0.5">›</span>
                      <div><span className="font-bold text-[var(--t-ink)]">{p.title}</span> — <span className="text-[var(--t-ink-muted)]">{p.desc}</span></div>
                    </div>
                  ))}
                </div>
                <div className="nb-card p-6">
                  <h3 className="font-black uppercase tracking-wide text-sm mb-4">Status & Next Steps</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 pb-3 border-b border-[rgba(20,24,33,0.06)]">
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500 shrink-0 mt-1" />
                      <div className="text-sm text-[var(--t-ink-muted)]">DTO, HR (TA, GS) and CBC complete Project Scope review</div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-400 shrink-0 mt-1" />
                      <div className="text-sm text-[var(--t-ink-muted)]">Career Sites proposal from DTO — <span className="text-amber-700 font-bold">awaiting submission</span></div>
                    </div>
                  </div>
                  <div className="mt-6 flex items-center gap-2">
                    <span className="text-xs font-bold bg-amber-100 text-amber-800 px-2 py-1 rounded-full">Next Step</span>
                    <span className="text-sm text-[var(--t-ink-muted)]">DTO to submit formal proposal</span>
                  </div>
                </div>
              </div>
            )}

            {/* 2.4 HR Transformation */}
            {sub2 === '2.4' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="nb-card p-6">
                  <h3 className="font-black uppercase tracking-wide text-sm mb-4">Vision & Priority Journeys</h3>
                  <p className="text-sm text-[var(--t-ink-muted)] leading-relaxed mb-4">
                    Reposition HR as a <span className="font-bold text-blue-700">Product & Service Organization</span> — each HR service treated like a product with an owner, roadmap, and success metrics.
                  </p>
                  <div className="text-xs font-bold uppercase tracking-wider text-[var(--t-ink-muted)] mb-3">Priority Journeys — Value × Volume × System-Readiness</div>
                  {['Define HR Service Catalog covering all services with value, volume & system-readiness scores', 'Review Business Case (Draft 1) — Architecture: Freeze Odoo 8 customization now; build on DTO Foundational Data Layer', 'Decide upgrade vs. replace within 6–12 months based on real evidence'].map((item, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm mb-2">
                      <span className="text-[var(--t-ink)] font-bold mt-0.5">›</span>
                      <span className="text-[var(--t-ink-muted)]">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="nb-card p-6">
                  <h3 className="font-black uppercase tracking-wide text-sm mb-4">Progress & Next Steps</h3>
                  <div className="space-y-3">
                    {[
                      { done: true, text: 'HR Service Catalog V2 completed — Products/Services roadmap info ready' },
                      { done: true, text: 'Business Case Draft 1 reviewed' },
                      { done: false, text: 'HR-DTO-TSE deep-dive analytics to build 18-month roadmap plan' },
                    ].map((r, i) => (
                      <div key={i} className="flex items-start gap-3 pb-3 border-b border-[rgba(20,24,33,0.06)] last:border-0">
                        <div className={`w-2.5 h-2.5 rounded-full shrink-0 mt-1 ${r.done ? 'bg-green-500' : 'bg-amber-400'}`} />
                        <div className="text-sm text-[var(--t-ink-muted)]">{r.text}</div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 flex items-center gap-2">
                    <span className="text-xs font-bold bg-blue-100 text-blue-800 px-2 py-1 rounded-full">Next Step</span>
                    <span className="text-sm text-[var(--t-ink-muted)]">Finalize 18-month roadmap with DTO & TSE</span>
                  </div>
                </div>
              </div>
            )}

            {/* 2.5 Odoo System */}
            {sub2 === '2.5' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {[
                  {
                    title: 'Documents & Compliance',
                    items: ['Offer Letter updated for DC and ZPS', 'NDA / NCA / IP / AUP updated for DC and ZPS'],
                  },
                  {
                    title: 'Payroll & Benefits',
                    items: ['System preparation for 2026 Health Insurance cycle', 'Payroll formula updated — rounding for PIT consolidation', 'Trade Union Application now available online'],
                  },
                  {
                    title: 'ESOP Module',
                    items: ['UAT testing completed ✓', 'Front-end UI re-designed'],
                    badge: 'UAT Done',
                  },
                ].map((card, i) => (
                  <div key={i} className="nb-card p-6">
                    <h3 className="font-black uppercase tracking-wide text-sm mb-4">{card.title}</h3>
                    <ul className="space-y-2">
                      {card.items.map((item, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-[var(--t-ink-muted)]">
                          <span className="text-[var(--t-ink)] mt-0.5">›</span>{item}
                        </li>
                      ))}
                    </ul>
                    {card.badge && (
                      <div className="mt-4 flex items-center gap-2">
                        <span className="text-xs font-bold bg-green-100 text-green-800 px-2 py-1 rounded-full">{card.badge}</span>
                        <span className="text-xs text-[var(--t-ink-muted)]">Ready for next phase</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ──────── TAB 3: GOVERNANCE ──────── */}
        {mainTab === 'governance' && (
          <div>
            {/* 3.1 e-Contract */}
            {sub3 === '3.1' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: 'Contracts Processed', value: '1,245', sub: 'YTD May \'26', color: 'var(--t-ink)' },
                    { label: 'e-Contract Coverage', value: '78%', sub: 'of eligible entities', color: '#16a34a' },
                    { label: 'Pending Entities', value: '4', sub: 'Awaiting legal setup', color: '#b45309' },
                    { label: 'Decree 337', value: 'Active', sub: 'Compliance on-track', color: '#7c3aed' },
                  ].map((k, i) => (
                    <div key={i} className="nb-card p-6">
                      <div className="text-xs font-bold uppercase tracking-widest text-[var(--t-ink-muted)] mb-2">{k.label}</div>
                      <div className="font-black text-4xl leading-none mb-1" style={{ color: k.color }}>{k.value}</div>
                      <div className="text-sm text-[var(--t-ink-muted)]">{k.sub}</div>
                    </div>
                  ))}
                </div>
                <div className="nb-card p-6">
                  <h3 className="font-black uppercase tracking-wide text-sm mb-4">e-Contract Implementation — Decree 337 Compliance</h3>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-[var(--t-ink-muted)] mb-3">Rollout Status by Entity</div>
                      {[
                        { name: 'VNG Corp', status: 'Live', color: 'bg-green-500' },
                        { name: 'ZaloPay', status: 'Live', color: 'bg-green-500' },
                        { name: 'VNGGames', status: 'Live', color: 'bg-green-500' },
                        { name: 'Zalo', status: 'Live', color: 'bg-green-500' },
                        { name: 'Greennode', status: 'In Progress', color: 'bg-amber-400' },
                        { name: 'Zingplay', status: 'In Progress', color: 'bg-amber-400' },
                        { name: 'Incubator', status: 'Pending', color: 'bg-slate-300' },
                        { name: 'DC / SMT', status: 'Pending', color: 'bg-slate-300' },
                      ].map((e, i) => (
                        <div key={i} className="flex items-center gap-3 py-2 border-b border-[rgba(20,24,33,0.06)] last:border-0">
                          <div className={`w-2.5 h-2.5 rounded-full ${e.color} shrink-0`} />
                          <span className="text-sm font-medium text-[var(--t-ink)] flex-1">{e.name}</span>
                          <span className={`text-xs font-bold ${e.status === 'Live' ? 'text-green-700' : e.status === 'In Progress' ? 'text-amber-700' : 'text-slate-500'}`}>{e.status}</span>
                        </div>
                      ))}
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-[var(--t-ink-muted)] mb-3">Next Steps & Milestones</div>
                      {[
                        { done: true, text: 'Core entities migrated to digital contract workflow' },
                        { done: true, text: 'Legal framework aligned with Decree 337 requirements' },
                        { done: false, text: 'Greennode & Zingplay go-live — June 2026' },
                        { done: false, text: 'Complete 100% entity coverage — Q3 2026' },
                      ].map((r, i) => (
                        <div key={i} className="flex items-start gap-3 py-2 border-b border-[rgba(20,24,33,0.06)] last:border-0">
                          <div className={`w-2.5 h-2.5 rounded-full shrink-0 mt-1 ${r.done ? 'bg-green-500' : 'bg-amber-400'}`} />
                          <div className="text-sm text-[var(--t-ink-muted)]">{r.text}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 3.2 ISO Audit */}
            {sub3 === '3.2' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: 'ISO Standard', value: '27001', sub: 'Information Security', color: 'var(--t-ink)' },
                    { label: 'Audit Status', value: 'On Track', sub: 'Internal audit phase', color: '#16a34a', small: true },
                    { label: 'Open NCRs', value: '2', sub: 'Non-conformance reports', color: '#b45309' },
                    { label: 'Target Cert', value: 'Q3\'26', sub: 'Certification deadline', color: '#7c3aed' },
                  ].map((k, i) => (
                    <div key={i} className="nb-card p-6">
                      <div className="text-xs font-bold uppercase tracking-widest text-[var(--t-ink-muted)] mb-2">{k.label}</div>
                      <div className={`font-black leading-none mb-1 ${(k as { small?: boolean }).small ? 'text-2xl' : 'text-4xl'}`} style={{ color: k.color }}>{k.value}</div>
                      <div className="text-sm text-[var(--t-ink-muted)]">{k.sub}</div>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="nb-card p-6">
                    <h3 className="font-black uppercase tracking-wide text-sm mb-4">ISO 27001 Audit Progress</h3>
                    {[
                      { area: 'Information Security Policies', pct: 100, status: 'Done' },
                      { area: 'Asset Management', pct: 85, status: 'In Progress' },
                      { area: 'Access Control', pct: 90, status: 'In Progress' },
                      { area: 'Incident Management', pct: 70, status: 'In Progress' },
                      { area: 'Supplier Relations', pct: 60, status: 'In Progress' },
                    ].map((r, i) => (
                      <div key={i} className="mb-4">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="font-medium text-[var(--t-ink)]">{r.area}</span>
                          <span className={`font-bold ${r.pct === 100 ? 'text-green-700' : 'text-amber-700'}`}>{r.pct}%</span>
                        </div>
                        <div className="h-2 bg-[var(--t-warm-tint-2)] rounded-full overflow-hidden">
                          <div className="h-full rounded-full" style={{ width: `${r.pct}%`, background: r.pct === 100 ? '#16a34a' : '#f59e0b' }} />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="nb-card p-6">
                    <h3 className="font-black uppercase tracking-wide text-sm mb-4">Key Milestones</h3>
                    {[
                      { done: true, text: 'Internal audit scope defined & approved', date: 'Apr 2026' },
                      { done: true, text: 'Stage 1 gap assessment completed', date: 'May 2026' },
                      { done: false, text: 'NCR remediation & evidence collection', date: 'Jun 2026' },
                      { done: false, text: 'Stage 2 certification audit', date: 'Jul 2026' },
                      { done: false, text: 'Certificate issuance', date: 'Q3 2026' },
                    ].map((r, i) => (
                      <div key={i} className="flex items-start gap-3 py-2 border-b border-[rgba(20,24,33,0.06)] last:border-0">
                        <div className={`w-2.5 h-2.5 rounded-full shrink-0 mt-1 ${r.done ? 'bg-green-500' : 'bg-slate-300'}`} />
                        <div className="flex-1 text-sm text-[var(--t-ink-muted)]">{r.text}</div>
                        <div className="text-xs font-mono text-blue-600 shrink-0">{r.date}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

      </div>
    </section>
  );
}
