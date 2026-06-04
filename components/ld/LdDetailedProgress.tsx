"use client";

import React, { useState } from 'react';
import { Lightbulb, MessageSquare, ArrowRight, BrainCircuit, HeartHandshake } from 'lucide-react';

const TEAM_INSIGHTS = [
  {
    team: "Executing Domain Teams",
    about: "Mạnh về thực thi (Achiever, Responsibility, Belief). Đề cao tính cam kết, trách nhiệm, chất lượng công việc hoàn thành và giá trị đạo đức cốt lõi.",
    needs: "Cần mục tiêu/expectation rõ ràng; người leader/cộng sự là người có năng lực, đáng tin cậy. Khi có thay đổi thì cần communicate clear lý do và cho một buffer time (thời gian chuẩn bị) để thích nghi với thay đổi đó.",
    watchOut: "Dễ rơi vào micromanagement; ôm đồm công việc dẫn đến overload/burnout; thiếu linh hoạt trước những thay đổi/chỉ thị chưa có cơ sở/reasoning rõ ràng; xu hướng tránh né xung đột."
  }
];

export default function LdDetailedProgress() {
  const [activeTab, setActiveTab] = useState<'about' | 'needs' | 'watchOut'>('about');

  return (
    <section className="nb-section fill-canvas">
      <div className="container mx-auto px-4 md:px-6">

        <div className="mb-10 flex flex-col gap-2">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#B45309]">B · Detailed Progress</p>
          <h2 className="text-5xl md:text-6xl lg:text-[4.5rem] font-black uppercase tracking-tight border-none mb-4 text-[var(--t-orange)]">
            Deep Dive
          </h2>
        </div>

        {/* AImpowerYou Deep Dive */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-[var(--t-canvas)] text-[var(--t-ink-muted)] r-sm">
              <BrainCircuit className="w-6 h-6" />
            </div>
            <h2 className="text-5xl md:text-6xl lg:text-[4.5rem] font-black uppercase tracking-tight border-none mb-4 text-[var(--t-orange)]">AImpowerYou: Phase 1 Curriculum</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3 mb-8">
            <div className="nb-card p-6 shadow-sm">
              <div className="text-[var(--t-ink-muted)] font-black text-xl mb-3">01</div>
              <h4 className="font-bold text-[var(--t-ink)] mb-2">Overview & Expectation</h4>
              <p className="text-sm text-[var(--t-ink-muted)] font-medium">Alignment on program goals and establishing a baseline understanding of Generative AI capabilities.</p>
            </div>
            <div className="nb-card p-6 shadow-sm">
              <div className="text-[var(--t-ink-muted)] font-black text-xl mb-3">02</div>
              <h4 className="font-bold text-[var(--t-ink)] mb-2">Design Thinking</h4>
              <p className="text-sm text-[var(--t-ink-muted)] font-medium">Applying design thinking methodologies to frame problems before leveraging AI tools.</p>
            </div>
            <div className="nb-card p-6 shadow-sm">
              <div className="text-[var(--t-ink-muted)] font-black text-xl mb-3">03</div>
              <h4 className="font-bold text-[var(--t-ink)] mb-2">GenAI Applications</h4>
              <p className="text-sm text-[var(--t-ink-muted)] font-medium">Hands-on practice with prompt engineering and deploying AI to solve real-world problems.</p>
            </div>
          </div>

          <div className="fill-canvas p-8 md:p-12 border border-[var(--t-border)] shadow-inner">
            <h4 className="font-black text-[var(--t-ink)] mb-8 flex items-center gap-3 text-xl uppercase">
              <div className="p-2 bg-[var(--t-canvas)] r-sm text-[var(--t-ink-muted)]">
                <MessageSquare className="w-5 h-5" />
              </div>
              Participant Feedback
            </h4>

            <div className="grid gap-6 md:grid-cols-3">

              {/* Testimonial 1 */}
              <div className="bg-white p-6 nb-card shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative">
                <div className="text-5xl text-[var(--t-border)] absolute top-4 right-4 font-serif leading-none">"</div>
                <p className="text-sm text-[var(--t-ink)] font-medium leading-relaxed mb-6 italic relative z-10 mt-2">
                  "Học được prompt technique, practice để giải quyết problem một cách hiệu quả hơn."
                </p>
                <div className="flex items-center gap-3 relative z-10 pt-4 border-t border-[var(--t-border)]">
                  <div className="w-10 h-10 rounded-full bg-[var(--t-canvas)] flex items-center justify-center text-[var(--t-ink-muted)] font-bold text-sm">
                    T
                  </div>
                  <div>
                    <div className="font-bold text-[var(--t-ink)] text-sm">Tech Participant</div>
                    <div className="text-[10px] uppercase tracking-wider text-[var(--t-ink-muted)] font-bold">AImpowerYou</div>
                  </div>
                </div>
              </div>

              {/* Testimonial 2 */}
              <div className="bg-white p-6 nb-card shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative">
                <div className="text-5xl text-[var(--t-border)] absolute top-4 right-4 font-serif leading-none">"</div>
                <p className="text-sm text-[var(--t-ink)] font-medium leading-relaxed mb-6 italic relative z-10 mt-2">
                  "Khoá học có tính thực tế và ứng dụng cao cho công việc hằng ngày."
                </p>
                <div className="flex items-center gap-3 relative z-10 pt-4 border-t border-[var(--t-border)]">
                  <div className="w-10 h-10 rounded-full bg-[var(--t-canvas)] flex items-center justify-center text-[var(--t-ink-muted)] font-bold text-sm">
                    N
                  </div>
                  <div>
                    <div className="font-bold text-[var(--t-ink)] text-sm">Non-Tech Participant</div>
                    <div className="text-[10px] uppercase tracking-wider text-[var(--t-ink-muted)] font-bold">AImpowerYou</div>
                  </div>
                </div>
              </div>

              {/* Testimonial 3 */}
              <div className="bg-white p-6 nb-card shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative">
                <div className="text-5xl text-[var(--t-border)] absolute top-4 right-4 font-serif leading-none">"</div>
                <p className="text-sm text-[var(--t-ink)] font-medium leading-relaxed mb-6 italic relative z-10 mt-2">
                  "Thấy rõ được sức mạnh của GenAI khi kết hợp với Design Thinking."
                </p>
                <div className="flex items-center gap-3 relative z-10 pt-4 border-t border-[var(--t-border)]">
                  <div className="w-10 h-10 rounded-full bg-[var(--t-canvas)] flex items-center justify-center text-[var(--t-ink-muted)] font-bold text-sm">
                    L
                  </div>
                  <div>
                    <div className="font-bold text-[var(--t-ink)] text-sm">Leadership</div>
                    <div className="text-[10px] uppercase tracking-wider text-[var(--t-ink-muted)] font-bold">AImpowerYou</div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* CP Development Team Insights */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-[var(--t-canvas)] text-[var(--t-ink-muted)] r-sm">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h2 className="text-5xl md:text-6xl lg:text-[4.5rem] font-black uppercase tracking-tight border-none mb-4 text-[var(--t-orange)]">CP Development: Team Insights</h2>
          </div>

          <div className="nb-card overflow-hidden flex flex-col md:flex-row">
            {/* Left side: Overview */}
            <div className="md:w-1/3 bg-[#FAFAFC] p-8 border-b md:border-b-0 md:border-r border-[var(--t-border)]">
              <div className="text-[var(--t-ink-muted)] font-bold tracking-wide uppercase text-xs mb-2">Insight Focus</div>
              <h3 className="text-2xl font-black text-[var(--t-ink)] mb-4">Executing Domain Teams</h3>
              <p className="text-sm text-[var(--t-ink-muted)] font-medium mb-6">
                Based on CliftonStrengths assessments and team debriefs across 7 teams.
              </p>

              <div className="space-y-3">
                <button
                  onClick={() => setActiveTab('about')}
                  className={`w-full text-left px-4 py-3 r-sm font-bold transition-colors flex items-center justify-between ${activeTab === 'about' ? 'bg-white shadow-sm text-[var(--t-ink)]' : 'text-[var(--t-ink-muted)] hover:bg-black/5'}`}
                >
                  About the team
                  {activeTab === 'about' && <ArrowRight className="w-4 h-4 text-[var(--t-ink-muted)]" />}
                </button>
                <button
                  onClick={() => setActiveTab('needs')}
                  className={`w-full text-left px-4 py-3 r-sm font-bold transition-colors flex items-center justify-between ${activeTab === 'needs' ? 'bg-white shadow-sm text-[var(--t-ink)]' : 'text-[var(--t-ink-muted)] hover:bg-black/5'}`}
                >
                  What the team needs
                  {activeTab === 'needs' && <ArrowRight className="w-4 h-4 text-[var(--t-ink-muted)]" />}
                </button>
                <button
                  onClick={() => setActiveTab('watchOut')}
                  className={`w-full text-left px-4 py-3 r-sm font-bold transition-colors flex items-center justify-between ${activeTab === 'watchOut' ? 'bg-white shadow-sm text-[var(--t-ink)]' : 'text-[var(--t-ink-muted)] hover:bg-black/5'}`}
                >
                  What to watch out for
                  {activeTab === 'watchOut' && <ArrowRight className="w-4 h-4 text-[var(--t-ink-muted)]" />}
                </button>
              </div>
            </div>

            {/* Right side: Content display */}
            <div className="md:w-2/3 p-8 md:p-12 flex items-center min-h-[300px]">
              <div className="animate-in fade-in slide-in-from-right-4 duration-500 key={activeTab}">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--t-canvas)] text-[var(--t-ink-muted)] rounded-full text-xs font-bold uppercase tracking-wider mb-6">
                  <Lightbulb className="w-4 h-4" />
                  {activeTab === 'about' && 'Team Characteristics'}
                  {activeTab === 'needs' && 'Team Requirements'}
                  {activeTab === 'watchOut' && 'Potential Risks'}
                </div>
                <p className="text-xl md:text-2xl font-medium text-[var(--t-ink)] leading-relaxed">
                  {TEAM_INSIGHTS[0][activeTab]}
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
