"use client";

import React from 'react';

export default function HrbpKpis() {
  return (
    <section className="nb-section fill-canvas">
      <div className="container mx-auto px-4 md:px-6">

        <div className="mb-10 flex flex-col gap-2">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--t-orange)]">A · Operational Metrics</p>
          <h2 className="text-5xl md:text-6xl lg:text-[4.5rem] font-black uppercase tracking-tight border-none mb-4 text-[var(--t-orange)]">
            Key Figures
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:auto-rows-[180px]">

          {/* Card 1: Bento Big Block */}
          <div className="nb-card nb-card-hover lg:col-span-2 lg:row-span-2 p-8 relative overflow-hidden group transition-all flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[var(--t-orange)]/15 to-transparent rounded-bl-full opacity-50 group-hover:opacity-100 transition-opacity"></div>
            <div>
              <div className="text-[12px] font-bold text-[var(--t-ink-muted)] uppercase tracking-[1.5px] mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[var(--t-orange)]"></span>
                Total Employees (May)
              </div>
              <div className="text-[64px] font-black text-[var(--t-ink)] tracking-[-2.5px] leading-none mb-4 group-hover:text-[var(--t-orange)] transition-colors">
                398
              </div>
            </div>

            <div className="flex items-center gap-4 border-t border-[var(--t-border)] pt-5 mt-auto">
              <div>
                <div className="text-[18px] font-extrabold text-[var(--t-ink)]">126</div>
                <div className="text-[11px] font-semibold text-[var(--t-ink-muted)] uppercase">FTEs</div>
              </div>
              <div className="w-[1px] h-8 bg-[var(--t-border)]"></div>
              <div>
                <div className="text-[18px] font-extrabold text-[var(--t-ink)]">13</div>
                <div className="text-[11px] font-semibold text-[var(--t-ink-muted)] uppercase">Collabs</div>
              </div>
              <div className="w-[1px] h-8 bg-[var(--t-border)]"></div>
              <div>
                <div className="text-[18px] font-extrabold text-[var(--t-ink)]">18</div>
                <div className="text-[11px] font-semibold text-[var(--t-ink-muted)] uppercase">Depts</div>
              </div>
            </div>
          </div>

          <div className="nb-card nb-card-hover p-6 transition-all hover:-translate-y-1 group flex flex-col justify-center">
            <div className="text-[11px] font-bold text-[var(--t-ink-muted)] uppercase tracking-[0.8px] mb-3">Apr FTE vs AP26</div>
            <div className="text-[38px] font-extrabold text-[var(--t-ink)] tracking-[-1.5px] leading-none mb-2 group-hover:text-[var(--t-orange)] transition-colors">351</div>
            <div className="text-[12px] text-[var(--t-ink-muted)] font-medium">
              <span className="text-[var(--t-orange)] font-bold bg-[var(--t-orange)]/10 px-2 py-0.5 rounded-md">−33 vs plan (384)</span>
            </div>
          </div>

          <div className="nb-card nb-card-hover p-6 transition-all hover:-translate-y-1 group flex flex-col justify-center">
            <div className="text-[11px] font-bold text-[var(--t-ink-muted)] uppercase tracking-[0.8px] mb-3">Total Turnover</div>
            <div className="text-[38px] font-extrabold text-[var(--t-ink)] tracking-[-1.5px] leading-none mb-2 group-hover:text-[var(--t-orange-light)] transition-colors">25</div>
            <div className="text-[12px] text-[var(--t-ink-muted)] font-medium">
              <span className="text-[var(--t-orange)] font-bold bg-[var(--t-orange)]/10 px-2 py-0.5 rounded-md">YTD</span> · VS 18 · IS 7
            </div>
          </div>

          <div className="nb-card nb-card-hover p-6 transition-all hover:-translate-y-1 group flex flex-col justify-center">
            <div className="text-[11px] font-bold text-[var(--t-ink-muted)] uppercase tracking-[0.8px] mb-3">Hiring Requests</div>
            <div className="text-[38px] font-extrabold text-[var(--t-ink)] tracking-[-1.5px] leading-none mb-2 group-hover:text-[#0270AE] transition-colors">54</div>
            <div className="text-[12px] text-[var(--t-ink-muted)] font-medium">
              <span className="text-[#34C759] font-bold bg-[#34C759]/10 px-2 py-0.5 rounded-md">44 Done</span> · 10 In Progress
            </div>
          </div>

          <div className="nb-card nb-card-hover p-6 transition-all hover:-translate-y-1 group flex flex-col justify-center">
            <div className="text-[11px] font-bold text-[var(--t-ink-muted)] uppercase tracking-[0.8px] mb-3">Acceptance Rate</div>
            <div className="text-[38px] font-extrabold text-[var(--t-ink)] tracking-[-1.5px] leading-none mb-2 group-hover:text-[#34C759] transition-colors">
              81<span className="text-[20px] text-[var(--t-ink-muted)] group-hover:text-[#34C759]">%</span>
            </div>
            <div className="text-[12px] text-[var(--t-ink-muted)] font-medium bg-[var(--t-canvas)] inline-block px-2 py-0.5 rounded-md">44 done / 54 requests</div>
          </div>

        </div>

      </div>
    </section>
  );
}
