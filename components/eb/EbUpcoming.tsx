"use client";

import React from 'react';

const UPCOMING_PROJECTS = [
  { id: '01', project: 'VNG University Week 2026', team: 'All teams', timeline: '25–29 May & 5 June', role: 'PM / IC / Comm', impact: '1,000+ students target · 4.7/5 SatScore target · Strengthen EB across 13+ partner universities' },
  { id: '02', project: 'SAIH × Qualcomm OneVoice Launch', team: 'B&C', timeline: '22 May', role: 'Comm Launch', impact: '100% submission KPI · Expand AI community · Global partner visibility' },
  { id: '03', project: 'Annual General Meeting 2026', team: 'BC', timeline: '4–16 June', role: 'Communication', impact: 'Comprehensive comm plan aligned with CC · Major corporate milestone' },
  { id: '04', project: 'VNG Careers Site & Social Revamp', team: 'B&C', timeline: 'May–June', role: 'Communication', impact: 'Complete comm strategy execution · Smooth TA + BC collaboration · Achieve follower KPI' },
  { id: '05', project: 'myVNG Revamp (Phase 2)', team: 'EC', timeline: 'May–June', role: 'Co-owner', impact: 'Stakeholder-aligned UX sitemap · AI Agent use cases finalized · IT feedback loop' },
  { id: '06', project: 'GreenNode Clawathon', team: 'EC', timeline: 'June–July', role: 'IC Owner', impact: '40+ team registrations · 20 impactful AI Agents built by starters' },
  { id: '07', project: "VNG Family's Day", team: 'EC', timeline: 'June', role: 'IC Lead', impact: 'Lead internal comm plan · Strong Starter engagement event' },
  { id: '08', project: 'The New UpRace 2026', team: 'BC, B&C, EC', timeline: 'June–Nov', role: 'Comm / IC', impact: 'Year-round fanpage comms · Key message for Super Event 2026' },
  { id: '09', project: 'UpRace × Uni', team: 'TE, B&C', timeline: 'June+', role: 'Uni Engagement', impact: 'Co-host Uni-Race with VNU, Thành Đoàn, ĐHĐN · New university partnership model' },
  { id: '10', project: 'VNU MOU Signing', team: 'TE', timeline: 'June 2026', role: 'PM', impact: 'Formalize MOU with HCMUT, UIT, HCMUS · 3 key strategic partnerships' },
  { id: '11', project: 'Code Tour 2026', team: 'TE', timeline: '30 May kick-off', role: 'PM', impact: 'Finalize project proposal · Kick off team · Accelerate from planning to execution' },
  { id: '12', project: 'Co-training VNG-ZPS × UIT', team: 'TE', timeline: 'May–June', role: 'PM / Ops', impact: 'Align SoW · Completed mentoring class · Ready operations for Game Dev 2 & Game Design 1' },
  { id: '13', project: 'HCMUS SSIP Midterm Review', team: 'TE', timeline: '4 June', role: 'PM', impact: 'Quality midterm review · Preparation for Demo Day (15 July)' },
  { id: '14', project: 'Social Monitoring & Listening', team: 'BC', timeline: 'June–Dec', role: 'PM', impact: 'New YouNet package · 2 monthly reports + crisis alert system' },
  { id: '15', project: 'EB Dashboard', team: 'TE', timeline: '15 June', role: 'PM', impact: 'EB data sync recommendation · Consistent KPI tracking automated across all sub-teams' },
  { id: '16', project: 'Social Media (Always-on)', team: 'BC, B&C', timeline: 'Always-on', role: 'Channel', impact: 'Sustain organic growth and engagement optimization across VNG & LAV channels' },
  { id: '17', project: 'Employee Communications (Always-on)', team: 'EC', timeline: 'Always-on', role: 'Channel', impact: 'Maintain IC operations (myVNG, OA, Monday Buzz, TVS) · Drive Starter engagement' },
];

export default function EbUpcoming() {
  return (
    <section className="nb-section fill-canvas border-b-2 border-border">
      <div className="container mx-auto px-4 md:px-6">

        {/* Section Header */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-[4.5rem] leading-[0.95] font-black uppercase tracking-tight text-[var(--t-orange)]">
              Upcoming<br />Focus
            </h2>
          </div>
          <span className="nb-badge nb-badge-orange border border-[rgba(20,24,33,0.10)]">
            17 Active Initiatives
          </span>
        </div>

        {/* Compact Neo-Brutalist Table */}
        <div className="w-full overflow-x-auto nb-card bg-white">
          <table className="w-full text-left border-collapse min-w-[1000px]">
            <thead>
              <tr className="text-white" style={{ background: 'var(--g-navy)' }}>
                <th className="p-3 border-r border-[rgba(20,24,33,0.08)] font-bold text-xs uppercase tracking-widest w-12 text-center">#</th>
                <th className="p-3 border-r border-[rgba(20,24,33,0.08)] font-bold text-xs uppercase tracking-widest">Project / Initiative</th>
                <th className="p-3 border-r border-[rgba(20,24,33,0.08)] font-bold text-xs uppercase tracking-widest w-32">Team</th>
                <th className="p-3 border-r border-[rgba(20,24,33,0.08)] font-bold text-xs uppercase tracking-widest w-36">Timeline</th>
                <th className="p-3 border-r border-[rgba(20,24,33,0.08)] font-bold text-xs uppercase tracking-widest w-36">Role</th>
                <th className="p-3 font-bold text-xs uppercase tracking-widest">Expected Impact</th>
              </tr>
            </thead>
            <tbody>
              {UPCOMING_PROJECTS.map((row) => (
                <tr key={row.id} className="border-b border-[rgba(20,24,33,0.08)] last:border-b-0 hover:bg-[var(--t-warm-tint-2)] transition-colors group">
                  <td className="p-3 border-r border-[rgba(20,24,33,0.08)] text-xs font-black text-[var(--t-ink-muted)] text-center group-hover:text-[var(--t-orange)] transition-colors">
                    {row.id}
                  </td>
                  <td className="p-3 border-r border-[rgba(20,24,33,0.08)] font-black text-[13px] text-[var(--t-ink)]">
                    {row.project}
                  </td>
                  <td className="p-3 border-r border-[rgba(20,24,33,0.08)]">
                    <span className="inline-block px-2 py-0.5 bg-[#F0F2F7] border border-[rgba(20,24,33,0.10)] text-[10px] font-bold rounded-sm">
                      {row.team}
                    </span>
                  </td>
                  <td className="p-3 border-r border-[rgba(20,24,33,0.08)] text-[11px] font-bold text-[var(--t-orange)]">
                    {row.timeline}
                  </td>
                  <td className="p-3 border-r border-[rgba(20,24,33,0.08)] text-[11px] font-black uppercase tracking-wider text-[var(--t-ink)]">
                    {row.role}
                  </td>
                  <td className="p-3 text-[12px] font-medium leading-snug text-[var(--t-ink)]">
                    {row.impact}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </section>
  );
}
