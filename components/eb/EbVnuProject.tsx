"use client";

import React, { useState } from 'react';

const CO_TRAINING = [
  {
    title: 'VNG-ZPS × UIT Co-training',
    status: 'Ongoing · Sep 2026 – Jan 2027',
    highlights: [
      'Completed internal operational planning, timeline mapping, and budget alignment.',
      'Scheduled a ZPS alignment meeting for late May to finalize the collaboration scope.',
      'Coordinated logistics & media recaps for the Mentoring training session (6 May).',
      'Secured 4 dedicated training rooms for 3 official classes.'
    ],
    kpi: '1 Mentoring Program (20 pax); 1 Game Dev Class (50 students); 1 Game Design Class (50 students).',
    nextStep: 'Alignment meeting on 21 May · Execution: June.'
  },
  {
    title: 'Roblox × VNGGames × UIT Co-training',
    status: 'Ongoing · Mock class Aug 2026',
    highlights: [
      'MOU Sharing Event: Attracted 508 participants, achieving >100% of the participation KPI with an excellent Satisfaction Score of 4.7/5.',
      'Successfully built strong prior interest for the upcoming Roblox × UIT co-training program.',
      'Currently revising the 2nd draft of the course outline.'
    ],
    kpi: '>100% participation KPI; 1 Game Dev Class → 42 students.',
    nextStep: 'Mock class execution planned in Aug 2026.'
  }
];

const SAIGON_AI_HUB = {
  communication: [
    { channel: 'SAIH Facebook', followers: '691', new: '+379', impressions: '22,604', er: '2.02%' },
    { channel: 'SAIH FB Group', followers: '41', new: '—', impressions: '111', er: '31.5%' },
    { channel: 'SAIH LinkedIn', followers: '469', new: '+301', impressions: '24,224', er: '12.17%' },
  ],
  operations: [
    'Supporting research teams throughout their working experience at VNG Campus.',
    'Arranging logistics for Meet-up #1 on 29 May — target: 90% research members in attendance.',
    'Completed Google Chat ecosystem setup and established Bi-Weekly Operations Team Meetings to ensure alignment.'
  ],
  googleLabs: {
    desc: "The Google Labs AI Futures Fund and Saigon AI Hub (SAIH) — Ho Chi Minh City's first open AI research space, co-founded by VNG Group and VNUHCM — have officially announced a strategic partnership to establish Google Labs' first Applied AI Lab in Vietnam.",
    performance: "Delivered 18 posts generating 36K impressions, 14K reach, 1.8K engagements, and a 1.3% ER.",
    plan: "The overall communication plan is 80% complete, maintaining a consistently positive sentiment across channels.",
    engagement: "Early Access Program: 60 core members onboarded. Google Office Hours: 10 dedicated technical sessions arranged."
  },
  qualcomm: {
    desc: "An AI innovation competition co-organized by SAIH and Qualcomm Vietnam, targeting the broader AI developer and tech community.",
    status: "Soft Launch on 17 April with 40+ high-profile guests and ecosystem partners. Confirmed the Grand Jury panel and finalized the competition topics along with core technical requirements. Official Launch Date: 22 May 2026."
  }
};

const HCMUS_SSIP = {
  desc: "SSIP 2026 is a joint innovation program by VNG and HCMUS – VNUHCM that empowers students to develop AI-powered digital solutions through hands-on mentorship, product development, and real-world pitching under the theme \"Multimodal Technology Transformation Lab.\"",
  stats: [
    { label: 'Students', value: '50' },
    { label: 'SatScore', value: '4.40/5' },
    { label: 'Tech Experts', value: '2' }
  ],
  upcoming: [
    { event: 'Midterm Review', date: '4 June' },
    { event: 'Demo Day & Product Pitching', date: '15 July' }
  ]
};

const MILESTONES = [
  { project: 'Co-training Program VNG-ZPS × UIT', team: 'TE', timeline: '21 May – June', impact: 'Align SoW CBC, ZPS, UIT. ≥90% student participation' },
  { project: 'Roblox × VNGGames × UIT Co-training', team: 'B&C', timeline: 'Aug 2026 (Mock)', impact: 'Mock class: August 2026. 4 training rooms secured' },
  { project: 'SAIH Operations: Meet-up #1', team: 'B&C', timeline: '29 May', impact: '90% research members attending. 100% May reports' },
  { project: 'SAIH × Qualcomm OneVoice Full Launch', team: 'B&C', timeline: '22 May 2026', impact: '100% submission KPI. Expand AI community' },
  { project: 'HCMUS SSIP Midterm Review', team: 'TE', timeline: '4 June', impact: 'Quality midterm review. Prep for Demo Day' },
  { project: 'VNU MOU Signing', team: 'TE', timeline: 'June 2026', impact: 'Formalize MOU with HCMUT, UIT, HCMUS' },
  { project: 'Code Tour', team: 'TE', timeline: 'June', impact: 'Develop project proposal with VNU' },
  { project: 'UpRace × VNU', team: 'TE, B&C', timeline: 'June', impact: 'Develop project proposal with VNU' },
  { project: 'Game Jam Challenge', team: 'B&C', timeline: 'June', impact: 'Develop comm plan and launch materials' },
];

type TabType = 'co_training' | 'saih' | 'hcmus';

export default function EbVnuProject() {
  const [activeTab, setActiveTab] = useState<TabType>('co_training');
  const [isExpanded, setIsExpanded] = useState(false);

  const displayedMilestones = isExpanded ? MILESTONES : MILESTONES.slice(0, 3);

  return (
    <section className="nb-section fill-canvas border-b-2 border-border">
      <div className="container mx-auto px-4 md:px-6">

        {/* Section Header */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-[4.5rem] leading-[0.95] font-black uppercase tracking-tight text-[var(--t-orange)]">
              VNU<br />Project
            </h2>
          </div>

          {/* Tab Navigation */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveTab('co_training')}
              className={activeTab === 'co_training' ? 'nb-btn-orange' : 'nb-btn'}
            >
              Co-Training Programmes
            </button>
            <button
              onClick={() => setActiveTab('saih')}
              className={activeTab === 'saih' ? 'nb-btn-orange' : 'nb-btn'}
            >
              Saigon AI HUB
            </button>
            <button
              onClick={() => setActiveTab('hcmus')}
              className={activeTab === 'hcmus' ? 'nb-btn-orange' : 'nb-btn'}
            >
              HCMUS SSIP 2026
            </button>
          </div>
        </div>

        {/* Dynamic Tab Content Area */}
        <div className="nb-card bg-white p-6 md:p-8 min-h-[400px] mb-12">

          {/* CO-TRAINING TAB */}
          {activeTab === 'co_training' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h3 className="text-2xl mb-6">Co-Training Programmes</h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {CO_TRAINING.map((prog, idx) => (
                  <div key={idx} className="nb-card bg-[var(--t-warm-tint-2)] p-6 flex flex-col h-full hover:-translate-y-1 hover:shadow-lg hover:border-[var(--t-orange)] transition-all duration-300 cursor-default">
                    <div className="flex items-center justify-between mb-4 pb-4 border-b border-[rgba(20,24,33,0.08)]">
                      <h4 className="text-xl font-black">{prog.title}</h4>
                      <span className="nb-badge nb-badge-orange whitespace-nowrap text-xs">{prog.status}</span>
                    </div>

                    <div className="flex-1">
                      <ul className="list-disc pl-5 mb-6 space-y-2 font-medium text-sm text-[var(--t-ink)]">
                        {prog.highlights.map((h, i) => (
                          <li key={i}>{h}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-auto flex flex-col gap-3 pt-4 border-t border-[rgba(20,24,33,0.08)]">
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-[var(--t-ink-muted)] mr-2">KPI:</span>
                        <span className="text-sm font-bold">{prog.kpi}</span>
                      </div>
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-[var(--t-ink-muted)] mr-2">Next Step:</span>
                        <span className="text-sm font-bold text-[var(--t-orange)]">{prog.nextStep}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SAIGON AI HUB TAB */}
          {activeTab === 'saih' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h3 className="text-2xl mb-6">Saigon AI Hub (SAIH)</h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* Comm & Ops Column */}
                <div className="flex flex-col gap-6">
                  {/* Operations */}
                  <div className="nb-card bg-[var(--t-surface)] p-6 hover:-translate-y-1 hover:shadow-lg hover:border-[var(--t-orange)] transition-all duration-300 cursor-default">
                    <h4 className="text-lg font-black mb-4 uppercase tracking-wider">Operations</h4>
                    <ul className="list-disc pl-5 space-y-2 font-medium text-sm">
                      {SAIGON_AI_HUB.operations.map((op, i) => (
                        <li key={i}>{op}</li>
                      ))}
                    </ul>
                  </div>
                  {/* Comm Table */}
                  <div className="nb-card bg-white p-0 overflow-hidden">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="text-white" style={{ background: 'var(--g-navy)' }}>
                          <th className="p-3 font-bold">Channel</th>
                          <th className="p-3 font-bold">Followers</th>
                          <th className="p-3 font-bold">ER</th>
                        </tr>
                      </thead>
                      <tbody>
                        {SAIGON_AI_HUB.communication.map((ch, idx) => (
                          <tr key={idx} className="border-b border-[var(--t-border-soft)]">
                            <td className="p-3 font-bold">{ch.channel}</td>
                            <td className="p-3 font-medium">
                              {ch.followers} <span className="text-[var(--t-ink-muted)] text-xs">({ch.new})</span>
                            </td>
                            <td className="p-3 font-black text-[var(--t-ink)]">{ch.er}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Partnerships Column */}
                <div className="flex flex-col gap-6">
                  {/* Google Labs */}
                  <div className="nb-card bg-[#F0F2F7] p-6 border-l-8 border-l-[#1B2A4A] hover:-translate-y-1 hover:shadow-lg hover:border-[var(--t-orange)] transition-all duration-300 cursor-default">
                    <h4 className="text-lg font-black mb-3">SAIH × Google Labs</h4>
                    <p className="text-sm font-medium mb-3">{SAIGON_AI_HUB.googleLabs.desc}</p>

                    <div className="nb-card bg-white p-3 text-sm font-bold mb-3">
                      {SAIGON_AI_HUB.googleLabs.performance}
                    </div>

                    <p className="text-sm font-medium mb-3">{SAIGON_AI_HUB.googleLabs.plan}</p>
                    <p className="text-xs font-bold text-[var(--t-ink-muted)]">{SAIGON_AI_HUB.googleLabs.engagement}</p>
                  </div>
                  {/* Qualcomm */}
                  <div className="nb-card bg-[#F0F2F7] p-6 border-l-8 border-l-[var(--t-orange)] hover:-translate-y-1 hover:shadow-lg hover:border-black transition-all duration-300 cursor-default">
                    <h4 className="text-lg font-black mb-3">SAIH × Qualcomm (OneVoice)</h4>
                    <p className="text-sm font-medium mb-3">{SAIGON_AI_HUB.qualcomm.desc}</p>
                    <div className="nb-card bg-white p-3 text-sm font-bold text-[var(--t-ink)]">
                      {SAIGON_AI_HUB.qualcomm.status}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* HCMUS SSIP TAB */}
          {activeTab === 'hcmus' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h3 className="text-2xl mb-6">HCMUS SSIP 2026</h3>
              <div className="nb-card bg-[#F0F2F7] p-6 md:p-8">
                <p className="text-lg font-medium leading-relaxed mb-8 max-w-4xl">
                  {HCMUS_SSIP.desc}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  {HCMUS_SSIP.stats.map((stat, idx) => (
                    <div key={idx} className="nb-card bg-white p-6 flex flex-col items-center justify-center text-center hover:-translate-y-1 hover:shadow-lg hover:border-[var(--t-orange)] transition-all duration-300 cursor-default">
                      <div className="text-4xl font-black text-[var(--t-ink-muted)] mb-2">{stat.value}</div>
                      <div className="text-xs font-bold uppercase tracking-widest">{stat.label}</div>
                    </div>
                  ))}
                </div>

                <div className="nb-card bg-white p-6">
                  <h4 className="font-black text-lg mb-4 uppercase tracking-wider">Upcoming Milestones</h4>
                  <div className="flex flex-col gap-3">
                    {HCMUS_SSIP.upcoming.map((up, idx) => (
                      <div key={idx} className="flex items-center gap-4">
                        <span
                          className="px-3 py-1 bg-black text-white text-xs font-bold w-24 text-center"
                          style={{ borderRadius: 'var(--r-pill)' }}
                        >
                          {up.date}
                        </span>
                        <span className="font-bold text-sm">{up.event}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Persistent Milestone Timeline */}
        <div className="mt-16 animate-in fade-in slide-in-from-bottom-8 nb-card bg-white p-6 md:p-8 mb-12">

          {/* Section header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--t-orange)] mb-2">EB · VNU Program</p>
              <h3 className="text-4xl font-black uppercase tracking-tight text-[var(--t-navy)] leading-none">
                Upcoming<br />Milestones
              </h3>
            </div>
            <span
              className="text-[11px] font-bold uppercase tracking-widest text-white px-4 py-2 self-start sm:self-auto"
              style={{
                background: 'var(--g-navy)',
                borderRadius: 20,
                boxShadow: '0 4px 16px rgba(26,31,58,0.25)',
              }}
            >
              May – June 2026
            </span>
          </div>

          {/* Timeline */}
          <div className="relative ml-4 md:ml-8 pl-8 md:pl-12 flex flex-col gap-5"
            style={{
              borderLeft: '2px solid transparent',
              backgroundImage: 'linear-gradient(white, white), linear-gradient(180deg, #F05A22 0%, #1A1F3A 100%)',
              backgroundOrigin: 'border-box',
              backgroundClip: 'padding-box, border-box',
            }}
          >
            {displayedMilestones.map((row, idx) => (
              <div key={idx} className="relative group">

                {/* Timeline node */}
                <div
                  className="absolute -left-[44px] md:-left-[52px] top-5 w-8 h-8 flex items-center justify-center z-10 transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: 'var(--g-orange)',
                    borderRadius: '50%',
                    boxShadow: '0 4px 12px rgba(240,90,34,0.35)',
                  }}
                >
                  <span className="text-white text-[9px] font-black">{String(idx + 1).padStart(2, '0')}</span>
                </div>

                {/* Card */}
                <div
                  className="bg-white overflow-hidden transition-all duration-300 group-hover:-translate-y-1"
                  style={{
                    boxShadow: '0 4px 24px rgba(20,24,33,0.07), 0 1px 4px rgba(20,24,33,0.04)',
                    border: '1px solid rgba(20,24,33,0.07)',
                    borderRadius: 'var(--r-md)',
                  }}
                >
                  {/* Card top bar */}
                  <div
                    className="flex items-center justify-between px-5 py-4 gap-3"
                    style={{ borderBottom: '1px solid rgba(20,24,33,0.06)' }}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {/* Date pill */}
                      <span
                        className="text-white text-[10px] font-bold uppercase tracking-wide px-3 py-1 shrink-0 whitespace-nowrap"
                        style={{
                          background: 'var(--g-navy)',
                          borderRadius: 6,
                          boxShadow: '0 2px 6px rgba(26,31,58,0.20)',
                        }}
                      >
                        {row.timeline}
                      </span>
                      {/* Title */}
                      <h4 className="text-[15px] font-bold text-[var(--t-navy)] leading-tight">{row.project}</h4>
                    </div>
                    {/* Team badge */}
                    <span
                      className="text-white text-[10px] font-black uppercase tracking-wider px-3 py-1.5 shrink-0"
                      style={{
                        background: 'var(--g-orange)',
                        borderRadius: 20,
                        boxShadow: '0 2px 8px rgba(240,90,34,0.28)',
                      }}
                    >
                      {row.team}
                    </span>
                  </div>

                  {/* Impact section */}
                  <div className="px-5 py-4 bg-white border-t lg:border-t-0 lg:border-l border-[rgba(20,24,33,0.08)]">
                    <span className="block text-[9px] font-black uppercase tracking-[0.16em] text-[var(--t-orange)] mb-1.5">
                      Expected Impact / Target
                    </span>
                    <p className="text-sm font-medium text-[var(--t-ink)] leading-relaxed">{row.impact}</p>
                  </div>
                </div>

              </div>
            ))}
          </div>

          {MILESTONES.length > 3 && (
            <div className="mt-10 flex justify-center">
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="flex items-center gap-2 text-sm font-semibold text-[var(--t-ink-muted)] hover:text-[var(--t-navy)] transition-colors px-5 py-2.5"
                style={{
                  background: 'rgba(20,24,33,0.04)',
                  borderRadius: 12,
                  border: '1px solid rgba(20,24,33,0.08)',
                }}
              >
                {isExpanded
                  ? <>Collapse Timeline <span>↑</span></>
                  : <>Show {MILESTONES.length - 3} More Milestones <span>↓</span></>
                }
              </button>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
