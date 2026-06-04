"use client";

import React, { useState } from 'react';
import { Briefcase, ArrowRight, Activity, CalendarClock, MessageSquare } from 'lucide-react';

const PROJECTS = [
  {
    id: 1,
    title: 'CP Leadership Development Program — "Unleash Your Strengths"',
    status: 'Ongoing',
    statusColor: 'bg-[#DFF0FA] text-[#0270AE]',
    goal: [
      'Embrace a strengths-based development mindset.',
      'Gain deep self-awareness of strengths and blind spots.',
      'Learn how to intentionally sharpen strengths for results.'
    ],
    target: 'DH & Selected DH-1',
    timeline: [
      { date: '14 Apr 2026', event: 'Kick-off call with Participants', done: true },
      { date: '17–24 Apr 2026', event: 'StrengthsFinder Assessment', done: true },
      { date: '08 May 2026', event: 'StrengthsFinder Workshop — 1st Batch', active: true },
      { date: '22 May 2026', event: 'StrengthsFinder Workshop — 2nd Batch', active: false },
    ]
  },
  {
    id: 2,
    title: 'AI Empowering Enterprise Innovation & Efficiency Workshop',
    status: 'Ongoing',
    statusColor: 'bg-[#DFF0FA] text-[#0270AE]',
    goal: [
      'Understand AI applications in daily operations.',
      'Identify automation opportunities within departments.',
      'Hands-on prompt engineering practice.'
    ],
    target: 'All Employees',
    timeline: [
      { date: '10 May 2026', event: 'Vendor Selection & Curriculum Design', done: true },
      { date: '25 May 2026', event: 'Registration Opens', active: true },
      { date: '05 Jun 2026', event: 'Workshop Execution', active: false },
    ]
  },
  {
    id: 3,
    title: 'Leadership by Hồ Chí Minh — Lãnh đạo kiểu cụ Hồ',
    status: 'Upcoming',
    statusColor: 'bg-[#FFF3E8] text-[var(--t-orange)]',
    goal: [
      'Extract leadership lessons from historical contexts.',
      'Apply servant leadership principles to modern management.'
    ],
    target: 'Managers & Above',
    timeline: [
      { date: '15 Jun 2026', event: 'Program Announcement', active: false },
      { date: '01 Jul 2026', event: 'Seminar Session 1', active: false },
    ]
  }
];

export default function HrbpPrograms() {
  const [activeProj, setActiveProj] = useState(PROJECTS[0]);

  return (
    <section className="nb-section fill-canvas">
      <div className="container mx-auto px-4 md:px-6">

        {/* PEOPLE REVIEW */}
        <div className="mb-12">
          <div className="mb-10 flex flex-col gap-2">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--t-orange)]">A6 · Monthly People Review</p>
            <h2 className="text-5xl md:text-6xl lg:text-[4.5rem] font-black uppercase tracking-tight border-none mb-4 text-[var(--t-orange)]">
              Insights &amp; Outcomes
            </h2>
          </div>

          <div className="nb-card overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-3 border-b border-[var(--t-border)] divide-y md:divide-y-0 md:divide-x divide-[var(--t-border)]">
              <div className="p-6 text-center bg-[var(--t-canvas)]">
                <div className="text-[32px] font-extrabold text-[var(--t-orange)] tracking-tight leading-none mb-2">12</div>
                <div className="text-[11px] font-semibold text-[var(--t-ink-muted)] uppercase tracking-wide">Sessions Completed — May</div>
              </div>
              <div className="p-6 text-center bg-[var(--t-canvas)]">
                <div className="text-[32px] font-extrabold text-[#0270AE] tracking-tight leading-none mb-2">24</div>
                <div className="text-[11px] font-semibold text-[var(--t-ink-muted)] uppercase tracking-wide">Sessions Completed — YTD</div>
              </div>
              <div className="p-6 text-center bg-[var(--t-canvas)]">
                <div className="text-[32px] font-extrabold text-[var(--t-ink)] tracking-tight leading-none mb-2">18</div>
                <div className="text-[11px] font-semibold text-[var(--t-ink-muted)] uppercase tracking-wide">Departments Covered</div>
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2 mb-3">
                <MessageSquare className="w-4 h-4 text-[var(--t-orange)]" />
                <strong className="text-[13px] text-[var(--t-ink)]">Purposes & Key Outcomes:</strong>
              </div>
              <ul className="space-y-3 pl-6">
                <li className="text-[12.5px] text-[var(--t-ink-muted)] leading-relaxed">
                  Identified key themes:
                  <span className="inline-block bg-[#FFF3E8] text-[var(--t-orange)] text-[10.5px] font-bold px-2.5 py-1 rounded-md mx-1">Workforce Analysis</span>
                  <span className="inline-block bg-[#FFF3E8] text-[var(--t-orange)] text-[10.5px] font-bold px-2.5 py-1 rounded-md mx-1">Hiring</span>
                  <span className="inline-block bg-[#FFF3E8] text-[var(--t-orange)] text-[10.5px] font-bold px-2.5 py-1 rounded-md mx-1">Capability Needs</span>
                  <span className="inline-block bg-[#FFF3E8] text-[var(--t-orange)] text-[10.5px] font-bold px-2.5 py-1 rounded-md mx-1">People Pain Points</span>
                </li>
                <li className="text-[12.5px] text-[var(--t-ink-muted)] leading-relaxed">
                  Strengthened trust-based partnership with Department Heads — enabled more open discussion on business & people challenges.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* PROGRAMS & PROJECTS */}
        <div>
          <div className="mb-10 flex flex-col gap-2">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--t-orange)]">B · Programs &amp; Projects</p>
            <h2 className="text-5xl md:text-6xl lg:text-[4.5rem] font-black uppercase tracking-tight border-none mb-4 text-[var(--t-orange)]">
              Key Initiatives
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
            {PROJECTS.map(proj => (
              <div
                key={proj.id}
                onClick={() => setActiveProj(proj)}
                className={`border-2 p-5 cursor-pointer transition-all duration-200 relative ${activeProj.id === proj.id ? 'border-[var(--t-orange)] bg-[#FFF7F2] elev-orange -translate-y-1' : 'border-[var(--t-border)] bg-white hover:border-[var(--t-border-orange)] hover:-translate-y-0.5'}`}
                style={{ borderRadius: 'var(--r-md)' }}
              >
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-extrabold text-white mb-3 ${activeProj.id === proj.id ? 'bg-[var(--t-orange)]' : 'bg-[var(--t-orange)]'}`}>
                  {proj.id}
                </div>
                <h4 className="text-[13px] font-bold text-[var(--t-ink)] leading-[1.4] mb-3 pr-4">
                  {proj.title}
                </h4>
                <div className="flex items-center justify-between mt-auto">
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${proj.statusColor}`}>
                    {proj.status}
                  </span>
                  <span className="text-[10px] text-[var(--t-ink-muted)] font-semibold">View details</span>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-[#FFF7F2] border border-[#FFDCC8] p-6 md:p-8" style={{ borderRadius: 'var(--r-md)' }}>
            <h3 className="text-base font-extrabold text-[var(--t-orange)] mb-6 flex items-center gap-2">
              <Briefcase className="w-5 h-5" />
              {activeProj.id} · {activeProj.title}
            </h3>

            <div className="space-y-6">
              <div>
                <strong className="text-[13px] text-[var(--t-ink)] block mb-2">Goal:</strong>
                <ul className="space-y-1.5 pl-5 list-disc text-[var(--t-ink-muted)] text-[12.5px] font-medium leading-relaxed marker:text-[var(--t-orange)]">
                  {activeProj.goal.map((g, idx) => (
                    <li key={idx}>{g}</li>
                  ))}
                </ul>
              </div>

              <div>
                <strong className="text-[13px] text-[var(--t-ink)] block mb-1">Target Participants:</strong>
                <span className="text-[12.5px] text-[var(--t-ink-muted)] font-medium">{activeProj.target}</span>
              </div>

              <div>
                <strong className="text-[13px] text-[var(--t-ink)] block mb-4 flex items-center gap-2">
                  <CalendarClock className="w-4 h-4 text-[var(--t-orange)]" /> Overview Timeline:
                </strong>

                {/* Horizontal Timeline */}
                <div className="flex items-start gap-0 overflow-x-auto pb-4 hide-scrollbar">
                  {activeProj.timeline.map((step, idx) => (
                    <React.Fragment key={idx}>
                      <div className="flex-1 min-w-[150px] relative px-2">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-extrabold mb-2.5 shrink-0
                          ${step.done ? 'bg-[#34C759] text-white' : step.active ? 'bg-[var(--t-orange)] text-white elev-orange' : 'bg-[var(--t-border)] text-[var(--t-ink-muted)]'}`}>
                          {idx + 1}
                        </div>
                        <div className={`text-[11px] font-bold mb-1 ${step.done ? 'text-[#1A7A40]' : step.active ? 'text-[var(--t-orange)]' : 'text-[var(--t-ink-muted)]'}`}>
                          {step.date}
                        </div>
                        <div className="text-[11.5px] text-[var(--t-ink)] font-medium leading-[1.3]">
                          {step.event}
                        </div>
                      </div>
                      {idx < activeProj.timeline.length - 1 && (
                        <div className={`flex-1 h-[2px] mt-4 min-w-[30px] ${step.done ? 'bg-[#34C759]' : 'bg-[var(--t-border)]'}`}></div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
