"use client";

import React, { useState } from 'react';

const INSIGHTS = `In May, the Employer Branding team expanded strategic initiatives across AI, ecosystem partnerships, and employer branding transformation. Despite increasing workload complexity and multiple parallel projects across BUs, universities, and external partners, the team maintained stable execution and delivery momentum across all key workstreams.

Key highlights included the launch of SAIH × Google Labs' Applied AI Lab — among Vietnam's pioneering industry-academia AI collaboration initiatives — alongside the integration of AI Agent into myVNG, the successful execution of VNG IRONMAN, successful delivery of VNG University Week engaging 1,000+ university students from 13 universities, and the completion of the EBBP transition for VNGGames and Zalopay with 100% KPI achievement. The team also strengthened collaboration with AI researchers, global partners, and strategic university stakeholders through initiatives such as OneVoice AI Challenge and VNU partnership programs.

Across all workstreams, the team expanded VNG's social community to 657,490 followers (+13,224), generated 7,300+ talent engagement touchpoints, delivered 149 internal communication contents, and sustained a strong 91% E-newsletter open rate. AI-enabled workflows also continued to scale across communications, reporting and operational coordination, helping improve execution efficiency and support higher project throughput amid increasing workload complexity.`;

const KEY_NUMBERS = [
  { label: 'Total Social Followers', value: '657,490', sub: '+13,224 new', color: 'nb-metric-orange' },
  { label: 'Total Social Reach', value: '1.1M+', sub: 'Across 7 channels', color: 'nb-metric-green' },
  { label: 'Internal Content Reach', value: '58,624', sub: '131 contents delivered', color: 'nb-metric-blue' },
  { label: 'Talent Touchpoints', value: '7,300+', sub: '3,562 database profiles', color: 'nb-metric-yellow' },
  { label: 'Major Projects Active', value: '25+', sub: 'Multi-scale projects', color: 'nb-metric-black' },
  { label: 'EBBP Transition', value: '100%', sub: 'VNGGames & Zalopay', color: 'nb-metric-pink' },
];

const SCORECARD = [
  { team: 'BC', highlight: "Strengthened VNG's digital brand presence through integrated communications, leadership storytelling, and refreshed social content direction, with VNG IRONMAN emerging as the month's top-performing campaign.", results: '12 projects delivered\n+11,375 new followers\n1M+ reach · 10.16% AER\n71 posts · 8 leadership articles\nCEO LinkedIn: 7,686 followers', kpi: 'Followers: 35%\nReach: 61%\nAER: 87.3%' },
  { team: 'EC', highlight: "Enhanced employee experience and accelerated internal AI adoption through the rollout of myVNG AI Agent Phase 1, while maintaining stable IC operations across high-volume parallel projects.", results: '149 contents delivered\n11 multi-scale projects\n58,624 total reach\n56 BU support requests\nmyVNG Revamp Phase 1 done', kpi: 'Content: 49%\nReach: 71%\nmyVNG: On-track' },
  { team: 'TE', highlight: "Expanded VNG's talent ecosystem through strategic university partnerships, career activations, and international engagement initiatives, with University Week & Career Tour 2026 exceeding KPI targets.", results: '20 projects delivered\n7,300 participants engaged\n3,562 talent pipeline profiles\n13 university partners (3 new)\n4.8/5 avg SatScore', kpi: 'Career Tour: 117%\nUni Week (P1): 73%\nUni Relations: 65%' },
  { team: 'B&C', highlight: "Enabled strategic BU partnership transformation through the successful completion of the EBBP Transition for VNGGames and Zalopay at 100%, while leading communications for key AI and employer branding initiatives.", results: '15 projects delivered\n7 strategic partners\nVR Fanpage: +1,849 followers\nSAIH: 1,555 total followers', kpi: 'EBBP: 100%\nRecruitment MKT: 45%\nSAIH community: 76%' },
  { team: 'VNU', highlight: "Strengthened partnership with VNU, driving the Triple Helix collaboration model through strategic initiatives in AI research, co-training programs, and talent pipeline development.", results: '3 co-training active\nSAIH × Google Labs: Vietnam\'s first Applied AI Lab\nSAIH × Qualcomm: OneVoice launched\nHCMUS SSIP: 4.40/5 SatScore', kpi: 'Co-training: on track\nSAIH: on track\nSSIP SatScore: 4.40' },
];

const LEARNINGS = [
  { type: 'learning', title: 'Cross-functional collaboration', desc: 'The VNG IRONMAN campaign demonstrated that integrated execution between external branding and internal engagement teams can significantly amplify campaign resonance, reach, and visibility.' },
  { type: 'learning', title: 'Authentic storytelling', desc: 'Content built around real employee experiences, campus interactions, and genuine project milestones consistently generated stronger engagement and positive sentiment compared to purely informational communication.' },
  { type: 'learning', title: 'Early stakeholder alignment', desc: 'Projects with clearly aligned scopes, defined timelines, and structured stakeholder ownership achieved smoother delivery and reduced coordination overhead.' },
  { type: 'challenge', title: 'Multi-party synchronization', desc: 'Initiatives involving global partners, academic institutions, and multiple internal BUs required extended alignment cycles due to differing timelines, operational priorities, and decision-making processes.' },
  { type: 'challenge', title: 'Resource bandwidth', desc: 'With 16+ active initiatives running simultaneously, continuous prioritization and agile resource re-allocation were required across sub-teams to prevent burnout and ensure quality delivery.' },
];

type TabType = 'insights' | 'numbers' | 'scorecard' | 'learnings';

export default function EbExecutiveSummary() {
  const [activeTab, setActiveTab] = useState<TabType>('insights');

  return (
    <section className="nb-section fill-canvas border-b-2 border-border">
      <div className="container mx-auto px-4 md:px-6">

        {/* Section Header */}
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-[4.5rem] leading-[0.95] font-black uppercase tracking-tight text-[var(--t-orange)] mb-2">
              Executive<br />Summary
            </h2>
          </div>

          {/* Tab Navigation */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveTab('insights')}
              className={activeTab === 'insights' ? 'nb-btn-orange' : 'nb-btn'}
            >
              Consolidated Insights
            </button>
            <button
              onClick={() => setActiveTab('numbers')}
              className={activeTab === 'numbers' ? 'nb-btn-orange' : 'nb-btn'}
            >
              Key Numbers
            </button>
            <button
              onClick={() => setActiveTab('scorecard')}
              className={activeTab === 'scorecard' ? 'nb-btn-orange' : 'nb-btn'}
            >
              KPI Scorecard
            </button>
            <button
              onClick={() => setActiveTab('learnings')}
              className={activeTab === 'learnings' ? 'nb-btn-orange' : 'nb-btn'}
            >
              Learnings & Challenges
            </button>
          </div>
        </div>

        {/* Tab Content Area */}
        <div className="nb-card bg-[var(--t-surface)] p-6 md:p-8 min-h-[400px]">

          {/* INSIGHTS TAB */}
          {activeTab === 'insights' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h3 className="text-2xl mb-6 flex items-center gap-2">
                <span className="nb-badge nb-badge-black">Overview</span>
                Strategic Highlights & Core Milestones
              </h3>
              <div className="prose prose-lg max-w-none text-[var(--t-ink)]">
                {INSIGHTS.split('\n\n').map((paragraph, idx) => (
                  <p key={idx} className="mb-4 font-medium leading-relaxed">{paragraph}</p>
                ))}
              </div>
            </div>
          )}

          {/* KEY NUMBERS TAB */}
          {activeTab === 'numbers' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h3 className="text-2xl mb-6">Key Numbers at a Glance</h3>
              <div className="w-full border-l border-t border-[rgba(20,24,33,0.10)] overflow-hidden elev-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-fr">
                  {KEY_NUMBERS.map((item, idx) => (
                    <div key={idx} className="bg-white p-8 flex flex-col justify-between border-r border-b border-[rgba(20,24,33,0.08)] hover:bg-[var(--t-warm-tint-2)] hover:-translate-y-1 hover:shadow-lg hover:z-10 relative transition-all duration-300">
                      <div className="nb-label mb-4 w-fit">{item.label}</div>
                      <div className={`nb-metric ${item.color} text-4xl lg:text-5xl mb-2 w-fit`}>{item.value}</div>
                      <div className="text-sm font-bold text-[var(--t-ink-muted)] uppercase tracking-wider mt-2">{item.sub}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SCORECARD TAB */}
          {activeTab === 'scorecard' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h3 className="text-2xl mb-6">Strategic Focus Areas — KPI Scorecard</h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {SCORECARD.map((row, idx) => (
                  <div key={idx} className="nb-card bg-white p-6 flex flex-col gap-5 hover:-translate-y-1 hover:shadow-lg hover:border-[var(--t-orange)] transition-all duration-300 cursor-default">

                    <div className="flex items-center gap-3">
                      <span className="nb-badge nb-badge-orange text-xl">{row.team}</span>
                    </div>

                    <p className="text-sm font-medium leading-relaxed">{row.highlight}</p>

                    <div className="flex flex-col gap-4 mt-auto">
                      <div className="pt-4 border-t border-[rgba(20,24,33,0.08)]">
                        <div className="text-xs font-black text-[var(--t-ink-muted)] uppercase tracking-widest mb-3">Key Results</div>
                        <div className="flex flex-wrap gap-2">
                          {row.results.split('\n').map((res, i) => (
                            <span key={i} className="px-3 py-1.5 bg-[#F0F2F7] border border-[rgba(20,24,33,0.10)] text-[11px] font-bold uppercase tracking-wider">
                              {res}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-[rgba(20,24,33,0.08)]">
                        <div className="text-xs font-black text-[var(--t-ink-muted)] uppercase tracking-widest mb-3">KPI Achievement</div>
                        <div className="flex flex-wrap gap-2">
                          {row.kpi.split('\n').map((kpi, i) => (
                            <span
                              key={i}
                              className="px-3 py-1.5 border border-[rgba(20,24,33,0.10)] text-[11px] font-bold uppercase tracking-wider"
                              style={{ background: 'rgba(16,185,129,0.10)', color: '#065F46' }}
                            >
                              {kpi}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            </div>
          )}

          {/* LEARNINGS TAB */}
          {activeTab === 'learnings' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h3 className="text-2xl mb-6">Key Learnings & Challenges</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                {/* Learnings Column */}
                <div className="flex flex-col gap-4">
                  <h4 className="flex items-center gap-2 text-xl font-black mb-2">
                    <span className="text-[var(--t-ink-muted)]">✦</span> Key Learnings
                  </h4>
                  {LEARNINGS.filter(l => l.type === 'learning').map((item, idx) => (
                    <div key={idx} className="nb-card bg-[#F0F2F7] p-5 hover:-translate-y-1 hover:shadow-md transition-all duration-300 cursor-default">
                      <div className="font-black text-lg mb-2">{item.title}</div>
                      <p className="text-sm font-medium leading-relaxed text-[var(--t-ink)]">{item.desc}</p>
                    </div>
                  ))}
                </div>

                {/* Challenges Column */}
                <div className="flex flex-col gap-4">
                  <h4 className="flex items-center gap-2 text-xl font-black mb-2">
                    <span style={{ color: '#e03b3b' }}>⚠</span> Key Challenges
                  </h4>
                  {LEARNINGS.filter(l => l.type === 'challenge').map((item, idx) => (
                    <div key={idx} className="nb-card bg-[var(--t-warm-tint-2)] p-5 hover:-translate-y-1 hover:shadow-md hover:border-[var(--t-orange)] transition-all duration-300 cursor-default">
                      <div className="font-black text-lg mb-2">{item.title}</div>
                      <p className="text-sm font-medium leading-relaxed text-[var(--t-ink)]">{item.desc}</p>
                    </div>
                  ))}
                </div>

              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
