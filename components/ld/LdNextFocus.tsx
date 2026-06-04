import React from 'react';
import { Target, Rocket, Compass, CalendarCheck } from 'lucide-react';

const FOCUS_ITEMS = [
  {
    title: "AImpowerYou Phase 2",
    description: "Launch Phase 2 curriculum focusing on advanced prompt engineering and specific business use cases. Refine Phase 1 materials based on participant feedback.",
    icon: <Rocket className="w-6 h-6 text-[var(--t-orange)]" />,
    bg: "bg-[var(--t-warm-tint)]"
  },
  {
    title: "CP Development Actions",
    description: "Conduct individual 1:1 debriefs for managers and facilitate action planning workshops based on Team Insights.",
    icon: <Compass className="w-6 h-6 text-[#B45309]" />,
    bg: "bg-[var(--t-canvas)]"
  },
  {
    title: "LMS Feature Testing",
    description: "Begin UAT (User Acceptance Testing) for the next phase of LMS features, including automated learning paths and manager dashboards.",
    icon: <CalendarCheck className="w-6 h-6 text-[var(--t-ink-muted)]" />,
    bg: "bg-[var(--t-canvas)]"
  }
];

export default function LdNextFocus() {
  return (
    <section className="nb-section fill-canvas">
      <div className="container mx-auto px-4 md:px-6">

        <div className="mb-10 flex flex-col gap-2">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#B45309]">C · Next Month Focus</p>
          <h2 className="text-5xl md:text-6xl lg:text-[4.5rem] font-black uppercase tracking-tight border-none mb-4 text-[var(--t-orange)]">
            Upcoming Priorities
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {FOCUS_ITEMS.map((item, index) => (
            <div key={index} className="nb-card p-8 hover:shadow-md transition-shadow group relative overflow-hidden">
              <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full ${item.bg} opacity-50 group-hover:scale-150 transition-transform duration-500 ease-out`}></div>

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div className={`p-4 r-lg ${item.bg}`}>
                    {item.icon}
                  </div>
                  <div className="text-4xl font-black text-[var(--t-border)] group-hover:text-[var(--t-ink-muted)]/20 transition-colors">
                    0{index + 1}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-[var(--t-ink)] mb-3">{item.title}</h3>
                <p className="text-[var(--t-ink-muted)] font-medium leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
