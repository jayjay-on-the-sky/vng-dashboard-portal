"use client";

import React, { useState } from 'react';

const NEXT_FOCUS_PROJECTS = [
  { name: 'The New UpRace Launching Event Date', team: 'VNG Group', priority: 'High', role: 'Owner' },
  { name: 'Virtual Race Challenge - Launching Event', team: 'VNG Group', priority: 'High', role: 'Owner' },
  { name: 'VNG Engagement Activity 2026', team: 'BIE', priority: 'Medium', role: 'Owner' },
  { name: 'Code Tour 2026', team: 'TE', priority: 'Medium', role: 'Support' },
  { name: 'SAIH Researcher Meet-up Tháng 7', team: 'VNG Group', priority: 'Low', role: 'Support' },
  { name: 'Họp báo Super Event UpRace 2026', team: 'PR', priority: 'High', role: 'Owner' },
  { name: 'VNG22 HCM', team: 'VNG Group', priority: 'High', role: 'Owner' },
  { name: 'VNG22 HN', team: 'VNG Group', priority: 'High', role: 'Owner' },
  { name: 'UpRace Day HCM 2026', team: 'VNG Group', priority: 'High', role: 'Owner' },
  { name: 'Tổng kết dự án The New UpRace', team: 'VNG Group', priority: 'High', role: 'Owner' },
  { name: "Vietnamese Women's Day Gift", team: 'VNG Group', priority: 'Medium', role: 'Owner' },
  { name: 'University Week No.2 2026', team: 'TE', priority: 'Medium', role: 'Support' },
  { name: 'Quà Tết VNG 2027', team: 'VNG Group', priority: 'Medium', role: 'Owner' },
  { name: 'VNG Leadership Meeting 2026', team: 'VNG Group', priority: 'High', role: 'Owner' },
];

export default function BieNextMonthFocus() {
  const [filter, setFilter] = useState<'All' | 'Owner' | 'High' | 'Support'>('All');

  const filteredProjects = NEXT_FOCUS_PROJECTS.filter(project => {
    if (filter === 'Owner') return project.role === 'Owner';
    if (filter === 'High') return project.priority === 'High';
    if (filter === 'Support') return project.role === 'Support';
    return true;
  });

  return (
    <section className="nb-section fill-canvas border-t-2 border-border">
      <div className="container mx-auto px-4 md:px-6">

        <div className="mb-6">
          <h2 className="text-5xl md:text-6xl lg:text-[4.5rem] font-black uppercase tracking-tight border-none mb-4 text-[var(--t-orange)]">Next Month's Focus</h2>
          <p className="text-[var(--t-ink-muted)] text-sm font-medium">Upcoming key projects and initiatives for July</p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-2 mb-6">
          {['All', 'Owner', 'High', 'Support'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f as any)}
              className={`px-4 py-2 text-sm font-bold border-2 transition-all ${
                filter === f
                  ? 'bg-[var(--t-ink)] text-[var(--t-surface)] border-[var(--t-ink)] shadow-[4px_4px_0_rgba(20,24,33,1)] -translate-y-1'
                  : 'bg-[var(--t-surface)] text-[var(--t-ink-muted)] border-border hover:bg-[var(--t-canvas)] hover:text-[var(--t-ink)]'
              }`}
            >
              {f === 'All' ? 'All Projects' : f === 'High' ? 'High Priority' : `${f} Role`}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-4">
          {filteredProjects.map((project, idx) => (
            <div
              key={idx}
              className="flex flex-col md:flex-row md:items-center justify-between p-4 nb-card hover:-translate-y-1 transition-transform"
            >
              <div className="flex items-center gap-4 mb-2 md:mb-0">
                <div className="w-2 h-10 bg-[var(--t-orange)] hidden md:block"></div>
                <div>
                  <h4 className="text-lg font-bold">{project.name}</h4>
                  <span className="text-sm font-bold text-[var(--t-ink-muted)]">{project.team}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className={`nb-badge py-1 px-3 ${project.role === 'Owner' ? 'nb-badge-orange' : 'bg-[var(--t-canvas)] text-[var(--t-ink)]'}`}>
                  {project.role}
                </span>
                <span className={`nb-badge py-1 px-3 ${
                  project.priority === 'High' ? 'nb-badge-orange' :
                  project.priority === 'Medium' ? 'bg-[var(--t-warm-tint-2)] text-[var(--t-orange)] border-[var(--t-orange)]' :
                  'bg-[var(--t-canvas)] text-[var(--t-ink-muted)] border-[var(--t-border)]'
                }`}>
                  {project.priority} Priority
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
