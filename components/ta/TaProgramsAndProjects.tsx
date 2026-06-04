"use client";

import React from 'react';
import { Briefcase, Layers, Users, TrendingUp, Presentation, Globe, Search, BookOpen, FileText } from 'lucide-react';

const MATCHMAKER_DATA = [
  { bu: 'VNGG', referrals: 23, offers: '-', rate: '-' },
  { bu: 'BO', referrals: 16, offers: '-', rate: '-' },
  { bu: 'DB', referrals: 13, offers: '-', rate: '-' },
  { bu: 'PY', referrals: 12, offers: '-', rate: '-' },
  { bu: 'VRC', referrals: 7, offers: '-', rate: '-' },
  { bu: 'ZPS', referrals: 5, offers: '-', rate: '-' },
  { bu: 'DC-STT', referrals: 1, offers: '-', rate: '-' },
  { bu: 'INCT', referrals: 1, offers: '-', rate: '-' },
];

const CAREER_TOUR_DATA = [
  { school: 'NEU', tech: 589, nonTech: 1415, total: 2008 },
  { school: 'UIT', tech: 1408, nonTech: 27, total: 1455 },
  { school: 'HCMUS', tech: 1141, nonTech: 0, total: 1141 },
  { school: 'UEH', tech: 62, nonTech: 753, total: 817 },
  { school: 'HCMUT', tech: 600, nonTech: 22, total: 623 },
  { school: 'UET', tech: 560, nonTech: 20, total: 583 },
  { school: 'SOICT', tech: 480, nonTech: 12, total: 492 },
  { school: 'FTU', tech: 23, nonTech: 452, total: 478 },
  { school: 'RMIT', tech: 116, nonTech: 282, total: 410 },
  { school: 'UTE', tech: 287, nonTech: 88, total: 377 },
  { school: 'FUV', tech: 34, nonTech: 66, total: 100 },
];

export default function TaProgramsAndProjects() {
  const cardStyle = "nb-card p-6";

  return (
    <section className="nb-section fill-canvas border-b-2 border-border">
      <div className="container mx-auto px-4 md:px-6">

        <div className="mb-10">
          <h2 className="text-[4.5rem] leading-[0.95] font-black uppercase tracking-tight text-[var(--t-orange)] mb-2">
            Programs &<br/>Projects
          </h2>
          <p className="text-[var(--t-ink-muted)] font-medium">Strategic Talent Acquisition Initiatives (May 2026)</p>
        </div>

        <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          
          {/* Matchmaker */}
          <div className={`${cardStyle}`}>
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[var(--t-border-soft)]">
              <div className="p-2" style={{ background: 'var(--t-canvas)', borderRadius: 'var(--r-sm)', color: 'var(--t-ink-muted)' }}><Users className="w-6 h-6" /></div>
              <div>
                <h3 className="text-xl font-bold text-[var(--t-ink)]">Matchmaker (Referral Program)</h3>
                <p className="text-sm text-[var(--t-ink-muted)]">Status: Active</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <div className="nb-card-sm p-4 text-center">
                <div className="text-[var(--t-ink-muted)] text-xs font-bold uppercase tracking-wider mb-1">Participants</div>
                <div className="text-3xl font-black text-[var(--t-ink)]">358</div>
              </div>
              <div className="nb-card-sm p-4 text-center">
                <div className="text-[var(--t-ink-muted)] text-xs font-bold uppercase tracking-wider mb-1">Total Offers</div>
                <div className="text-3xl font-black" style={{ color: '#0E4A4A' }}>78</div>
                <div className="text-[10px] text-[var(--t-ink-muted)] mt-1">TA Corp Offers: 40</div>
              </div>
              <div className="nb-card-sm p-4 text-center">
                <div className="text-[var(--t-ink-muted)] text-xs font-bold uppercase tracking-wider mb-1">Payout Cases</div>
                <div className="text-3xl font-black" style={{ color: '#10B981' }}>22</div>
              </div>
              <div className="nb-card-sm p-4 text-center">
                <div className="text-[var(--t-ink-muted)] text-xs font-bold uppercase tracking-wider mb-1">Payout Amount</div>
                <div className="text-3xl font-black" style={{ color: 'var(--t-orange)' }}>92M</div>
                <div className="text-[10px] text-[var(--t-ink-muted)] mt-1">VND</div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <h4 className="text-sm font-bold text-[var(--t-ink-muted)] uppercase mb-4">Referral Volume By BU (YTD)</h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-[var(--t-border)]">
                        <th className="pb-2 font-bold text-[var(--t-ink-muted)]">BU</th>
                        <th className="pb-2 font-bold text-[var(--t-ink-muted)] text-center">Referrals</th>
                      </tr>
                    </thead>
                    <tbody>
                      {MATCHMAKER_DATA.map((row, i) => (
                        <tr key={i} className="border-b border-[var(--t-border-soft)] last:border-0">
                          <td className="py-2 font-bold text-[var(--t-ink)]">{row.bu}</td>
                          <td className="py-2 text-center text-[var(--t-ink-muted)]">{row.referrals}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="nb-card-warm p-5 flex flex-col justify-between">
                <div>
                  <h4 className="text-sm font-bold uppercase mb-3 flex items-center gap-2" style={{ color: 'var(--t-orange)' }}>
                    <TrendingUp className="w-4 h-4" /> Highlights
                  </h4>
                  <p className="text-lg font-black text-[var(--t-ink)] mb-2">21% VNG Group Offers</p>
                  <p className="text-sm text-[var(--t-ink-muted)] mb-4">Matchmaker represents 21% of total offers across the VNG Group.</p>
                </div>
              </div>
            </div>
          </div>

          {/* GreenNode Internship Program */}
          <div className={`${cardStyle}`}>
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[var(--t-border-soft)]">
              <div className="p-2" style={{ background: 'var(--t-canvas)', borderRadius: 'var(--r-sm)', color: 'var(--t-ink-muted)' }}><Globe className="w-6 h-6" /></div>
              <div>
                <h3 className="text-xl font-bold text-[var(--t-ink)]">GreenNode Internship Program</h3>
                <p className="text-sm text-[var(--t-ink-muted)]">Status: Completed</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <div className="nb-card-sm p-4 text-center">
                <div className="text-[var(--t-ink-muted)] text-xs font-bold uppercase tracking-wider mb-1">Applications</div>
                <div className="text-3xl font-black text-[var(--t-ink)]">2,300+</div>
                <div className="text-[10px] text-[var(--t-ink-muted)] mt-1">1,200% of KPI</div>
              </div>
              <div className="nb-card-sm p-4 text-center">
                <div className="text-[var(--t-ink-muted)] text-xs font-bold uppercase tracking-wider mb-1">Qualified CVs</div>
                <div className="text-3xl font-black" style={{ color: '#0E4A4A' }}>935</div>
                <div className="text-[10px] text-[var(--t-ink-muted)] mt-1">~39% of apps</div>
              </div>
              <div className="nb-card-sm p-4 text-center">
                <div className="text-[var(--t-ink-muted)] text-xs font-bold uppercase tracking-wider mb-1">Test & Interview</div>
                <div className="text-3xl font-black" style={{ color: '#F05A22' }}>794</div>
              </div>
              <div className="nb-card-sm p-4 text-center">
                <div className="text-[var(--t-ink-muted)] text-xs font-bold uppercase tracking-wider mb-1">Onboarded</div>
                <div className="text-3xl font-black" style={{ color: '#10B981' }}>16</div>
                <div className="text-[10px] text-[var(--t-ink-muted)] mt-1">100% KPI</div>
              </div>
            </div>
          </div>

          {/* Career Tour */}
          <div className={`${cardStyle}`}>
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[var(--t-border-soft)]">
              <div className="p-2" style={{ background: 'var(--t-canvas)', borderRadius: 'var(--r-sm)', color: 'var(--t-ink-muted)' }}><Presentation className="w-6 h-6" /></div>
              <div>
                <h3 className="text-xl font-bold text-[var(--t-ink)]">Career Tour (Talent Pipeline)</h3>
                <p className="text-sm text-[var(--t-ink-muted)]">Status: In Progress</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <div className="nb-card-sm p-4 text-center" style={{ background: 'rgba(14,74,74,0.06)' }}>
                <div className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: '#0E4A4A' }}>Talent Pipeline</div>
                <div className="text-4xl font-black" style={{ color: '#0E4A4A' }}>8,484</div>
                <div className="text-[10px] mt-1" style={{ color: '#0E4A4A' }}>11 campuses · Q2 2026</div>
              </div>
              <div className="nb-card-sm p-4 text-center flex flex-col justify-center">
                <div className="text-[var(--t-ink-muted)] text-xs font-bold uppercase tracking-wider mb-1">Tech Profiles</div>
                <div className="text-2xl font-bold text-[var(--t-ink)]">5,300 <span className="text-sm font-normal text-[var(--t-ink-muted)]">(62.5%)</span></div>
              </div>
              <div className="nb-card-sm p-4 text-center flex flex-col justify-center">
                <div className="text-[var(--t-ink-muted)] text-xs font-bold uppercase tracking-wider mb-1">Non-Tech Profiles</div>
                <div className="text-2xl font-bold text-[var(--t-ink)]">3,137 <span className="text-sm font-normal text-[var(--t-ink-muted)]">(37.0%)</span></div>
              </div>
              <div className="nb-card-sm p-4 text-center flex flex-col justify-center">
                <div className="text-[var(--t-ink-muted)] text-xs font-bold uppercase tracking-wider mb-1">Year 3 & 4</div>
                <div className="text-2xl font-bold" style={{ color: '#10B981' }}>4,797</div>
                <div className="text-[10px] text-[var(--t-ink-muted)] mt-1">56.5% Fresher-ready</div>
              </div>
            </div>

            <h4 className="text-sm font-bold text-[var(--t-ink-muted)] uppercase mb-4">Data Collected By University</h4>
            <div className="overflow-x-auto max-h-[400px]">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[var(--t-border)]">
                    <th className="pb-2 font-bold text-[var(--t-ink-muted)]">University</th>
                    <th className="pb-2 font-bold text-[var(--t-ink-muted)] text-center">Tech</th>
                    <th className="pb-2 font-bold text-[var(--t-ink-muted)] text-center">Non-Tech</th>
                    <th className="pb-2 font-bold text-[var(--t-ink)] text-center">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {CAREER_TOUR_DATA.map((row, i) => (
                    <tr key={i} className="border-b border-[var(--t-border-soft)] last:border-0">
                      <td className="py-2 font-bold text-[var(--t-ink)]">{row.school}</td>
                      <td className="py-2 text-center" style={{ color: '#0E4A4A' }}>{row.tech}</td>
                      <td className="py-2 text-center" style={{ color: 'var(--t-orange)' }}>{row.nonTech}</td>
                      <td className="py-2 text-center font-black text-[var(--t-ink)]">{row.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          {/* Other Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Public Service Hiring */}
            <div className="nb-card p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2" style={{ background: 'var(--t-canvas)', borderRadius: 'var(--r-sm)', color: 'var(--t-ink-muted)' }}><Briefcase className="w-5 h-5" /></div>
                <div>
                  <h3 className="font-bold text-[var(--t-ink)]">Public Service Hiring</h3>
                  <p className="text-xs text-[var(--t-ink-muted)]">In Progress</p>
                </div>
              </div>
              <div className="space-y-2 text-sm text-[var(--t-ink-muted)] mb-4">
                <div className="flex justify-between"><span className="font-bold">Open Roles</span><span>4</span></div>
                <div className="flex justify-between"><span className="font-bold">CVs Screened</span><span>6</span></div>
                <div className="flex justify-between"><span className="font-bold">Universities Reached</span><span>9</span></div>
              </div>
              <p className="text-xs text-[var(--t-ink-muted)]">Challenge: Hybrid Talent scarcity — must understand public policy AND digital transformation.</p>
            </div>
            
            {/* SEO-V */}
            <div className="nb-card p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2" style={{ background: 'var(--t-canvas)', borderRadius: 'var(--r-sm)', color: 'var(--t-ink-muted)' }}><Search className="w-5 h-5" /></div>
                <div>
                  <h3 className="font-bold text-[var(--t-ink)]">SEO-V</h3>
                  <p className="text-xs text-[var(--t-ink-muted)]">In Progress</p>
                </div>
              </div>
              <div className="space-y-2 text-sm text-[var(--t-ink-muted)] mb-4">
                <div className="flex justify-between"><span className="font-bold">Applications</span><span>180</span></div>
                <div className="flex justify-between"><span className="font-bold">Shortlisted by HM</span><span>56</span></div>
                <div className="flex justify-between"><span className="font-bold">Offers Extended</span><span>2/3</span></div>
              </div>
              <p className="text-xs text-[var(--t-ink-muted)]">Strategic Finance and International Accountant offers extended. Marketing Intern in progress.</p>
            </div>

            {/* GreenNode MI */}
            <div className="nb-card p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2" style={{ background: 'rgba(16,185,129,0.10)', borderRadius: 'var(--r-sm)', color: '#065F46' }}><BookOpen className="w-5 h-5" /></div>
                <div>
                  <h3 className="font-bold text-[var(--t-ink)]">GreenNode — Market Intelligence</h3>
                  <p className="text-xs text-[var(--t-ink-muted)]">Completed</p>
                </div>
              </div>
              <div className="space-y-2 text-sm text-[var(--t-ink-muted)] mb-4">
                <div className="flex justify-between"><span className="font-bold">Days to Deliver</span><span>7</span></div>
                <div className="flex justify-between"><span className="font-bold">Target Companies</span><span>2</span></div>
                <div className="flex justify-between"><span className="font-bold">Analysis Dimensions</span><span>5</span></div>
              </div>
              <p className="text-xs text-[var(--t-ink-muted)]">Full Market Mapping Report + LinkedIn Candidate Pool delivered in 7 days.</p>
            </div>

            {/* NTU Partnership */}
            <div className="nb-card p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2" style={{ background: 'rgba(16,185,129,0.10)', borderRadius: 'var(--r-sm)', color: '#065F46' }}><Globe className="w-5 h-5" /></div>
                <div>
                  <h3 className="font-bold text-[var(--t-ink)]">NTU International Partnership</h3>
                  <p className="text-xs text-[var(--t-ink-muted)]">Completed</p>
                </div>
              </div>
              <div className="space-y-2 text-sm text-[var(--t-ink-muted)] mb-4">
                <div className="flex justify-between"><span className="font-bold">AI Intern Onboarded</span><span>1 (GreenNode)</span></div>
                <div className="flex justify-between"><span className="font-bold">BUs Screened</span><span>4</span></div>
              </div>
              <p className="text-xs text-[var(--t-ink-muted)]">First cross-functional process involving Business, Legal, and C&B.</p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
