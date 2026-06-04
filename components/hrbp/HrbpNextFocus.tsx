"use client";

import React, { useState } from 'react';
import { CalendarDays, ArrowRight } from 'lucide-react';

const NEXT_MONTH = [
  {
    id: 1,
    title: 'Annual Salary Review',
    period: 'Jun – Jul 2026',
    color: 'bg-[#EBF4FA] text-[#0270AE]',
    borderColor: 'border-[#0270AE]',
    subtitle: 'Promotion & Salary Calibration',
    desc: 'Scope: Promotion & Salary Calibration across all 18 CP departments. Timeline: Jun – Jul 2026. Full review cycle with department heads and senior management sign-off. Detailed criteria and stakeholder plan to be shared in upcoming SMT briefing.'
  },
  {
    id: 2,
    title: 'Great Place to Work',
    period: 'Jun 2026',
    color: 'bg-[#FFF3E8] text-[var(--t-orange)]',
    borderColor: 'border-[var(--t-orange)]',
    subtitle: 'Survey, Analysis Reports & Debrief sessions',
    desc: 'Survey rollout across all CP departments in June 2026, followed by analysis reports and debrief sessions with each department head. Action priorities to be identified and tracked in Q3 HR cycle.'
  },
  {
    id: 3,
    title: '2026 Leadership Matters',
    period: 'Jun – Aug 2026',
    color: 'bg-[#FFF3E8] text-[var(--t-orange)]',
    borderColor: 'border-[var(--t-orange)]',
    subtitle: 'Leadership program rollout',
    desc: 'Leadership program rollout across all BUs and CP departments in coordination with HRBU. Full program execution from June through August 2026. Program outline, target participants, and rollout schedule to be shared.'
  }
];

export default function HrbpNextFocus() {
  const [activeItem, setActiveItem] = useState(NEXT_MONTH[0]);

  return (
    <section className="nb-section fill-canvas">
      <div className="container mx-auto px-4 md:px-6">

        <div className="mb-10 flex flex-col gap-2">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--t-orange)]">C · Next Month Focus</p>
          <h2 className="text-5xl md:text-6xl lg:text-[4.5rem] font-black uppercase tracking-tight border-none mb-4 text-[var(--t-orange)]">
            Upcoming Priorities
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
          {NEXT_MONTH.map(item => (
            <div
              key={item.id}
              onClick={() => setActiveItem(item)}
              className={`p-5 cursor-pointer transition-all duration-200 border-2 bg-white ${activeItem.id === item.id ? `${item.borderColor} elev-2 -translate-y-1` : 'border-transparent hover:border-[var(--t-border)] elev-1'}`}
              style={{ borderRadius: 'var(--r-md)' }}
            >
              <div className="text-[20px] font-black text-[var(--t-border)] mb-2 leading-none">0{item.id}</div>
              <h4 className="text-[14px] font-bold text-[var(--t-ink)] mb-2">{item.title}</h4>
              <div className="mb-3">
                <span className={`text-[10.5px] font-bold px-2.5 py-1 rounded-full ${item.color}`}>
                  {item.period}
                </span>
              </div>
              <div className="text-[12px] text-[var(--t-ink-muted)] font-medium leading-[1.4] mb-3">
                {item.subtitle}
              </div>
              <div className="flex items-center text-[10px] text-[var(--t-orange)] font-bold uppercase tracking-wider group">
                View details <ArrowRight className="w-3 h-3 ml-1 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          ))}
        </div>

        <div className="nb-card p-6 md:p-8">
          <h3 className="text-lg font-black text-[var(--t-ink)] mb-4 flex items-center gap-2">
            <CalendarDays className={`w-5 h-5 ${activeItem.id === 1 ? 'text-[#0270AE]' : 'text-[var(--t-orange)]'}`} />
            {activeItem.id} · {activeItem.title}
          </h3>
          <p className="text-[13px] text-[var(--t-ink-muted)] leading-relaxed font-medium max-w-4xl">
            {activeItem.desc}
          </p>
        </div>

      </div>
    </section>
  );
}
