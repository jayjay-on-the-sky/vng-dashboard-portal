import React from 'react';
import { Users, Presentation, Smile, BookOpen, Clock, Target, CheckCircle, ArrowRight } from 'lucide-react';

export default function LdMetrics() {
  return (
    <section className="nb-section fill-canvas">
      <div className="container mx-auto px-4 md:px-6">

        <div className="mb-10 flex flex-col gap-2">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#B45309]">A · Overall Operational Metrics</p>
          <h2 className="text-5xl md:text-6xl lg:text-[4.5rem] font-black uppercase tracking-tight border-none mb-4 text-[var(--t-orange)]">
            Key Figures
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:auto-rows-[160px]">

          {/* Card 1: E-Learning (2x2) */}
          <div className="lg:col-span-2 lg:row-span-2 nb-card p-6 relative overflow-hidden group hover:shadow-md transition-all flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-[#B45309]/5 to-transparent rounded-bl-full group-hover:from-[#B45309]/10 transition-colors pointer-events-none"></div>

            <div>
              <div className="flex items-center gap-3 mb-6 relative z-10">
                <div className="w-10 h-10 r-sm bg-[#B45309]/10 flex items-center justify-center text-[#B45309]">
                  <BookOpen className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-[#1C2B36] text-lg">E-Learning</h3>
              </div>

              <div className="text-[11px] font-bold text-[var(--t-ink-muted)] uppercase tracking-[1px] mb-2 flex items-center gap-2">
                <Clock className="w-3.5 h-3.5" /> Total Learning Hours
              </div>

              <div className="flex items-end gap-4 mb-2">
                <div className="text-6xl font-black text-[var(--t-ink)] tracking-tight leading-none">2,752</div>
                <div className="inline-flex items-center px-2 py-1 rounded-md bg-red-50 text-red-600 text-xs font-bold mb-1">
                  ↓ 51% MoM
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--t-border)] flex justify-between items-center relative z-10 mt-6">
              <span className="text-sm font-medium text-[var(--t-ink-muted)]">Average per Learner</span>
              <span className="text-xl font-black text-[var(--t-ink)]">6.18h</span>
            </div>
          </div>

          {/* Card 2: AImpowerYou (1x2) */}
          <div className="lg:col-span-1 lg:row-span-2 nb-card p-6 relative overflow-hidden flex flex-col justify-between hover:border-[#B45309]/30 transition-colors">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Presentation className="w-4 h-4 text-[var(--t-ink-muted)]" />
                <h3 className="font-bold text-[#1C2B36] text-base">AImpowerYou</h3>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="text-3xl font-black text-[var(--t-ink)]">169<span className="text-sm font-medium text-[var(--t-ink-muted)] ml-1">pax</span></div>
                  <div className="text-xs font-bold text-[var(--t-ink-muted)] uppercase tracking-wide">Registrations</div>
                  <div className="text-[10px] font-bold text-[var(--t-ink-muted)] uppercase tracking-wide mt-1">5 Domains</div>
                </div>

                <div className="pt-4 border-t border-dashed border-[var(--t-border)]">
                  <div className="text-2xl font-black text-[var(--t-ink)]">3</div>
                  <div className="text-xs font-bold text-[var(--t-ink-muted)] uppercase tracking-wide">Sessions</div>
                </div>
              </div>
            </div>

            <div className="bg-[var(--t-canvas)] r-sm p-3 flex justify-between items-center mt-6 border border-[var(--t-border)]">
              <div className="text-xs font-bold text-[var(--t-ink-muted)] flex items-center gap-1">
                <Smile className="w-3.5 h-3.5" /> eNPS
              </div>
              <div className="text-xl font-black text-[var(--t-ink-muted)]">94</div>
            </div>
          </div>

          {/* Card 3: CP Development (1x2) */}
          <div className="lg:col-span-1 lg:row-span-2 nb-card p-6 relative overflow-hidden flex flex-col justify-between hover:border-[#B45309]/30 transition-colors">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Users className="w-4 h-4 text-[var(--t-ink-muted)]" />
                <h3 className="font-bold text-[#1C2B36] text-base">CP Development</h3>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="text-3xl font-black text-[var(--t-ink)]">71<span className="text-sm font-medium text-[var(--t-ink-muted)] ml-1">pax</span></div>
                  <div className="text-xs font-bold text-[var(--t-ink-muted)] uppercase tracking-wide">MBTI Assessments</div>
                  <div className="text-[10px] font-bold text-[#B45309] uppercase tracking-wide mt-1">7 Teams</div>
                </div>

                <div className="pt-4 border-t border-dashed border-[var(--t-border)]">
                  <div className="text-2xl font-black text-[var(--t-ink)]">3<span className="text-sm font-medium text-[var(--t-ink-muted)] ml-1">teams</span></div>
                  <div className="text-xs font-bold text-[var(--t-ink-muted)] uppercase tracking-wide">Debriefs</div>
                </div>
              </div>
            </div>

            <div className="bg-[var(--t-canvas)] r-sm p-3 flex justify-between items-center mt-6 border border-[var(--t-border)]">
              <div className="text-xs font-bold text-[var(--t-ink-muted)] flex items-center gap-1">
                <Smile className="w-3.5 h-3.5" /> eNPS
              </div>
              <div className="text-xl font-black text-[var(--t-ink-muted)]">79</div>
            </div>
          </div>

          {/* Card 4: Unlock Your Potential (3x1) */}
          <div className="lg:col-span-3 lg:row-span-1 nb-card p-6 flex flex-col md:flex-row items-center justify-between gap-6 hover:shadow-md transition-shadow">
            <div className="flex-1">
              <div className="flex items-center gap-2 text-[var(--t-ink-muted)] font-bold text-xs uppercase tracking-[1px] mb-2">
                <Target className="w-3.5 h-3.5" /> Unlock Your Potential
              </div>
              <h4 className="text-lg font-extrabold text-[var(--t-ink)]">CliftonStrengths Rollout</h4>
            </div>

            <div className="flex items-center gap-6 md:gap-8 w-full md:w-auto divide-x divide-[var(--t-border)]">
              <div>
                <div className="text-3xl font-black text-[var(--t-ink)] mb-0.5">140</div>
                <div className="text-[10px] font-bold text-[#B45309] uppercase tracking-wide flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" /> Done
                </div>
              </div>
              <div className="pl-6 md:pl-8">
                <div className="text-3xl font-black text-[var(--t-ink)] mb-0.5">91</div>
                <div className="text-[10px] font-bold text-[var(--t-orange)] uppercase tracking-wide">
                  Pending
                </div>
              </div>
              <div className="pl-6 md:pl-8">
                <div className="text-3xl font-black text-[var(--t-ink-muted)] mb-0.5">56.5%</div>
                <div className="text-[10px] font-bold text-[var(--t-ink-muted)] uppercase tracking-wide">
                  Response Rate
                </div>
              </div>
            </div>
          </div>

          {/* Card 5: Daily Ops (1x1) */}
          <div className="lg:col-span-1 lg:row-span-1 nb-card p-6 flex flex-col justify-center hover:shadow-md transition-shadow">
            <h4 className="font-bold text-[var(--t-ink)] mb-3 text-sm">Daily Ops SLA</h4>
            <div className="space-y-2.5 flex-1 flex flex-col justify-center">
              <div className="flex justify-between items-center text-sm">
                <span className="font-medium text-[var(--t-ink-muted)]">LMS Setup</span>
                <span className="font-black text-[var(--t-ink)]">100%</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="font-medium text-[var(--t-ink-muted)]">T&D Req</span>
                <span className="font-black text-[var(--t-ink)]">98%</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="font-medium text-[var(--t-ink-muted)]">CS Tickets</span>
                <span className="font-black text-[var(--t-ink)]">99%</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
