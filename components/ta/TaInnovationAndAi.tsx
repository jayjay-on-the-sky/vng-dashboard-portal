"use client";

import React from 'react';
import { Cpu, Zap, Presentation, CheckCircle2, Clock } from 'lucide-react';

export default function TaInnovationAndAi() {
  const cardStyle = "nb-card p-6 h-full flex flex-col";

  return (
    <section className="nb-section fill-canvas border-b-2 border-border">
      <div className="container mx-auto px-4 md:px-6">

        <div className="mb-10">
          <h2 className="text-[4.5rem] leading-[0.95] font-black uppercase tracking-tight text-[var(--t-orange)] mb-2">
            AI in<br/>Practice
          </h2>
          <p className="text-[var(--t-ink-muted)] font-medium">Technology & Process Automation (May 2026)</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          
          {/* ATS & AI AGENT */}
          <div className={cardStyle}>
            <div className="flex items-center gap-3 mb-4 pb-4 border-b border-[var(--t-border-soft)]">
              <div className="p-2" style={{ background: 'var(--t-canvas)', borderRadius: 'var(--r-sm)', color: 'var(--t-ink-muted)' }}>
                <Cpu className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[var(--t-ink)]">ATS & AI Agent</h3>
                <span className="inline-flex items-center gap-1 mt-1 text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: 'rgba(240,90,34,0.1)', color: '#C0481A' }}>
                  <Clock className="w-3 h-3" /> In Progress
                </span>
              </div>
            </div>
            <p className="text-sm text-[var(--t-ink-muted)] mb-6">
              Assessed AI applications within recruitment — focused on automating CV screening, candidate ranking, and profile summarization.
            </p>
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="p-3 rounded-lg" style={{ background: 'rgba(20,24,33,0.03)' }}>
                <div className="text-2xl font-black text-[var(--t-ink)]">5</div>
                <div className="text-[10px] font-bold text-[var(--t-ink-muted)] uppercase tracking-wide mt-1">Use Cases ID'd</div>
              </div>
              <div className="p-3 rounded-lg" style={{ background: 'rgba(16,185,129,0.08)' }}>
                <div className="text-2xl font-black" style={{ color: '#065F46' }}>30%</div>
                <div className="text-[10px] font-bold uppercase tracking-wide mt-1" style={{ color: '#065F46' }}>Screening Reduction</div>
              </div>
            </div>
            <ul className="space-y-3 mt-auto">
              <li className="flex gap-2 text-sm text-[var(--t-ink-muted)]">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--t-ink-muted)' }} />
                <span>Rank candidates based on JD-fit criteria</span>
              </li>
              <li className="flex gap-2 text-sm text-[var(--t-ink-muted)]">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--t-ink-muted)' }} />
                <span>Shortlist most relevant (Top 20 → Top 5–10)</span>
              </li>
              <li className="flex gap-2 text-sm text-[var(--t-ink-muted)]">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--t-ink-muted)' }} />
                <span>Generate candidate summaries for TA</span>
              </li>
              <li className="flex gap-2 text-sm text-[var(--t-ink-muted)]">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--t-ink-muted)' }} />
                <span>Automate CV intake/parsing from Outlook</span>
              </li>
            </ul>
          </div>

          {/* TA REPORT AUTOMATION */}
          <div className={cardStyle}>
            <div className="flex items-center gap-3 mb-4 pb-4 border-b border-[var(--t-border-soft)]">
              <div className="p-2" style={{ background: 'var(--t-canvas)', borderRadius: 'var(--r-sm)', color: 'var(--t-ink-muted)' }}>
                <Zap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[var(--t-ink)]">Report Automation</h3>
                <span className="inline-flex items-center gap-1 mt-1 text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: 'rgba(240,90,34,0.1)', color: '#C0481A' }}>
                  <Clock className="w-3 h-3" /> In Progress
                </span>
              </div>
            </div>
            <p className="text-sm text-[var(--t-ink-muted)] mb-6">
              Automated the weekly TA report export pipeline. Integrated Claude for data standardization and 1-click deploy to Netlify.
            </p>
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="p-3 rounded-lg" style={{ background: 'rgba(14,74,74,0.06)' }}>
                <div className="text-2xl font-black" style={{ color: '#0E4A4A' }}>70%</div>
                <div className="text-[10px] font-bold uppercase tracking-wide mt-1" style={{ color: '#0E4A4A' }}>Time Reduction</div>
              </div>
              <div className="p-3 rounded-lg" style={{ background: 'rgba(16,185,129,0.08)' }}>
                <div className="text-2xl font-black" style={{ color: '#065F46' }}>0</div>
                <div className="text-[10px] font-bold uppercase tracking-wide mt-1" style={{ color: '#065F46' }}>Human Errors</div>
              </div>
            </div>
            <ul className="space-y-3 mt-auto">
              <li className="flex gap-2 text-sm text-[var(--t-ink-muted)]">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--t-ink-muted)' }} />
                <span>Auto-sync script to Netlify</span>
              </li>
              <li className="flex gap-2 text-sm text-[var(--t-ink-muted)]">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--t-ink-muted)' }} />
                <span>1-click deploy via deploy.bat</span>
              </li>
              <li className="flex gap-2 text-sm text-[var(--t-ink-muted)]">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--t-ink-muted)' }} />
                <span>Zero technical errors in code push</span>
              </li>
              <li className="flex gap-2 text-sm text-[var(--t-ink-muted)]">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--t-ink-muted)' }} />
                <span>Claude AI used for standardization</span>
              </li>
            </ul>
          </div>

          {/* AI ORIENTATION */}
          <div className={cardStyle}>
            <div className="flex items-center gap-3 mb-4 pb-4 border-b border-[var(--t-border-soft)]">
              <div className="p-2" style={{ background: 'var(--t-canvas)', borderRadius: 'var(--r-sm)', color: 'var(--t-ink-muted)' }}>
                <Presentation className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[var(--t-ink)]">AI Orientation</h3>
                <span className="inline-flex items-center gap-1 mt-1 text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: 'rgba(240,90,34,0.1)', color: '#C0481A' }}>
                  <Clock className="w-3 h-3" /> In Progress
                </span>
              </div>
            </div>
            <p className="text-sm text-[var(--t-ink-muted)] mb-6">
              Onboarding standardization project with L&D, C&B, CBC. Converting traditional presentation to interactive HTML format.
            </p>
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="p-3 rounded-lg" style={{ background: 'rgba(240,90,34,0.06)' }}>
                <div className="text-2xl font-black" style={{ color: 'var(--t-orange)' }}>-30m</div>
                <div className="text-[10px] font-bold uppercase tracking-wide mt-1" style={{ color: 'var(--t-orange)' }}>Session Time</div>
              </div>
              <div className="p-3 rounded-lg" style={{ background: 'rgba(20,24,33,0.03)' }}>
                <div className="text-2xl font-black text-[var(--t-ink)]">Phase 1</div>
                <div className="text-[10px] font-bold text-[var(--t-ink-muted)] uppercase tracking-wide mt-1">Status</div>
              </div>
            </div>
            <ul className="space-y-3 mt-auto">
              <li className="flex gap-2 text-sm text-[var(--t-ink-muted)]">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--t-ink-muted)' }} />
                <span>Aligned on new Day 1 flow</span>
              </li>
              <li className="flex gap-2 text-sm text-[var(--t-ink-muted)]">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--t-ink-muted)' }} />
                <span>Consolidated document signing process</span>
              </li>
              <li className="flex gap-2 text-sm text-[var(--t-ink-muted)]">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--t-ink-muted)' }} />
                <span>Automated follow-up email flow finalized</span>
              </li>
              <li className="flex gap-2 text-sm text-[var(--t-ink-muted)]">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--t-ink-muted)' }} />
                <span>Targeting June 10 for HTML interface</span>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
