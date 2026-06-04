"use client";

import React from 'react';
import { Target, Users, Zap, Briefcase, Bot, CalendarRange, Clock } from 'lucide-react';

export default function TaNextFocus() {
  const cardStyle = "nb-card p-6 h-full flex flex-col";

  return (
    <section className="nb-section fill-canvas pb-24">
      <div className="container mx-auto px-4 md:px-6">

        <div className="mb-10">
          <h2 className="text-[4.5rem] leading-[0.95] font-black uppercase tracking-tight text-[var(--t-orange)] mb-2">
            Next Month<br/>Focus
          </h2>
          <p className="text-[var(--t-ink-muted)] font-medium">Strategic Priorities (June 2026)</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
          
          {/* HIRING */}
          <div className={cardStyle}>
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[var(--t-border-soft)]">
              <div className="p-2" style={{ background: 'var(--t-canvas)', borderRadius: 'var(--r-sm)', color: 'var(--t-ink-muted)' }}>
                <Briefcase className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[var(--t-ink)]">1. Hiring</h3>
                <p className="text-sm text-[var(--t-ink-muted)]">Targeted Talent Acquisition</p>
              </div>
            </div>
            
            <div className="space-y-6 flex-1">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Target className="w-4 h-4" style={{ color: '#065F46' }} />
                  <h4 className="font-bold text-[var(--t-ink)]">GreenNode — Token Factory</h4>
                </div>
                <p className="text-sm text-[var(--t-ink-muted)] pl-6">
                  Focus recruitment on Tech positions for the Token Factory project. Supporting 5 critical headcounts.
                </p>
              </div>
              
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-4 h-4" style={{ color: '#C0481A' }} />
                  <h4 className="font-bold text-[var(--t-ink)]">Backlog Hiring (SLA &gt;3m)</h4>
                </div>
                <p className="text-sm text-[var(--t-ink-muted)] pl-6">
                  Prioritize filling 2 overdue positions:
                </p>
                <ul className="list-disc pl-10 mt-2 space-y-1 text-sm text-[var(--t-ink-muted)]">
                  <li>Head of Internal Audit (Final Interview Stage)</li>
                  <li>Senior Security Engineer (Offer Stage)</li>
                </ul>
              </div>
            </div>
          </div>

          {/* PROGRAMS & PROJECTS */}
          <div className={cardStyle}>
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[var(--t-border-soft)]">
              <div className="p-2" style={{ background: 'var(--t-canvas)', borderRadius: 'var(--r-sm)', color: 'var(--t-ink-muted)' }}>
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[var(--t-ink)]">2. Programs & Projects</h3>
                <p className="text-sm text-[var(--t-ink-muted)]">Campus & Community</p>
              </div>
            </div>

            <div className="space-y-6 flex-1">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Target className="w-4 h-4 text-[var(--t-ink)]" />
                  <h4 className="font-bold text-[var(--t-ink)]">Matchmaker Program</h4>
                </div>
                <p className="text-sm text-[var(--t-ink-muted)] pl-6">
                  Increase MatchU adoption across all BUs. Improve reward structure for Q3–Q4. Targeted activation for low-performing BUs (PY, DC-STT).
                </p>
              </div>
              
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Target className="w-4 h-4 text-[var(--t-ink)]" />
                  <h4 className="font-bold text-[var(--t-ink)]">Career Tour</h4>
                </div>
                <p className="text-sm text-[var(--t-ink-muted)] pl-6">
                  Build ready talent pool for Internship and Fresher programs. Complete overall campaign report.
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Target className="w-4 h-4 text-[var(--t-ink)]" />
                  <h4 className="font-bold text-[var(--t-ink)]">Public Service</h4>
                </div>
                <p className="text-sm text-[var(--t-ink-muted)] pl-6">
                  Continue follow-up with remaining 8 universities. Expand candidate sourcing pipeline via LinkedIn.
                </p>
              </div>
            </div>
          </div>

          {/* AI IN PRACTICE */}
          <div className={cardStyle}>
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[var(--t-border-soft)]">
              <div className="p-2" style={{ background: 'var(--t-canvas)', borderRadius: 'var(--r-sm)', color: 'var(--t-ink-muted)' }}>
                <Bot className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[var(--t-ink)]">3. AI in Practice</h3>
                <p className="text-sm text-[var(--t-ink-muted)]">Automation & Efficiency</p>
              </div>
            </div>

            <div className="space-y-6 flex-1">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="w-4 h-4" style={{ color: 'var(--t-orange)' }} />
                  <h4 className="font-bold text-[var(--t-ink)]">ATS & AI Agent</h4>
                </div>
                <p className="text-sm text-[var(--t-ink-muted)] pl-6">
                  Continue developing AI use cases:
                </p>
                <ul className="list-disc pl-10 mt-2 space-y-1 text-sm text-[var(--t-ink-muted)]">
                  <li>Interview question generation</li>
                  <li>Interview scheduling automation</li>
                </ul>
              </div>
              
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <CalendarRange className="w-4 h-4" style={{ color: 'var(--t-orange)' }} />
                  <h4 className="font-bold text-[var(--t-ink)]">AI Orientation</h4>
                </div>
                <p className="text-sm text-[var(--t-ink-muted)] pl-6">
                  Closely monitor progress. Complete all deliverables under Phase 1 by the June 10 milestone.
                </p>
              </div>
            </div>
            
            <div className="mt-8 p-4 rounded-lg flex items-center justify-between" style={{ background: 'rgba(20,24,33,0.04)', border: '1px solid var(--t-border-soft)' }}>
              <div>
                <span className="block text-[10px] font-bold text-[var(--t-ink-muted)] uppercase tracking-wide mb-1">Focus Period</span>
                <span className="font-bold text-[var(--t-ink)]">June 2026</span>
              </div>
              <div className="text-right">
                <span className="block text-[10px] font-bold text-[var(--t-ink-muted)] uppercase tracking-wide mb-1">Status</span>
                <span className="font-bold text-[var(--t-ink)] flex items-center gap-1 justify-end">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span> Active
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
