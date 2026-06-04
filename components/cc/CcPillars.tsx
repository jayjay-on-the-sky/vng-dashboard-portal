"use client";

import React, { useState } from 'react';

export default function CcPillars() {
  const [activeTab, setActiveTab] = useState<'partnership' | 'platform' | 'product'>('partnership');

  const tabContainer = {
    background: 'rgba(20,24,33,0.06)',
    borderRadius: 'var(--r-sm)',
  };

  const activeTabStyle = { background: 'linear-gradient(135deg, #1A4A2E 0%, #2D6A4F 100%)' };
  const ccColor = '#1A4A2E';

  return (
    <section className="nb-section fill-canvas">
      <div className="container mx-auto px-4 md:px-6">

        {/* Tab Navigation */}
        <div className="flex flex-col md:flex-row w-full gap-4 mb-12">
          <div className="flex gap-1 p-1 w-full" style={tabContainer}>
            {(['partnership', 'platform', 'product'] as const).map((tab, i) => {
              const labels = ['01 Partnership', '02 Platform', '03 Product'];
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 transition-all ${
                    isActive
                      ? 'text-white font-bold px-5 py-2 text-xs uppercase tracking-widest'
                      : 'text-[var(--t-ink-muted)] font-semibold px-5 py-2 text-xs uppercase tracking-widest hover:text-[var(--t-ink)]'
                  }`}
                  style={isActive ? activeTabStyle : undefined}
                >
                  {labels[i]}
                </button>
              );
            })}
          </div>
        </div>

        {/* 01 PARTNERSHIP */}
        {activeTab === 'partnership' && (
          <div className="animate-in fade-in duration-500">
            <div className="mb-8">
              <span className="inline-block px-2 py-1 text-[10px] font-bold uppercase tracking-widest mb-4" style={{ background: 'rgba(26,74,46,0.08)', color: ccColor }}>
                01 PARTNERSHIP
              </span>
              <h2 className="text-5xl md:text-6xl lg:text-[4.5rem] font-black uppercase tracking-tight border-none mb-4 text-[var(--t-orange)]">
                Building Strategic Relationships
              </h2>
              <p className="text-[var(--t-ink-muted)] italic font-medium">
                Every delegation opens a door. Every partner stays engaged.
              </p>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 nb-card mb-8">
              <div className="p-6 border-r border-b md:border-b-0" style={{ borderColor: 'var(--t-border-soft)' }}>
                <div className="text-4xl font-black mb-1" style={{ color: ccColor }}>4</div>
                <h4 className="text-sm font-bold text-[var(--t-ink)]">Corporate Visits</h4>
                <p className="text-[10px] text-[var(--t-ink-muted)]">2 local · 2 international</p>
              </div>
              <div className="p-6 border-r-0 md:border-r border-b md:border-b-0" style={{ borderColor: 'var(--t-border-soft)' }}>
                <div className="text-4xl font-black mb-1" style={{ color: ccColor }}>5/5</div>
                <h4 className="text-sm font-bold text-[var(--t-ink)]">Satisfaction Score</h4>
                <p className="text-[10px] text-[var(--t-ink-muted)]">All delegations</p>
              </div>
              <div className="p-6 border-r" style={{ borderColor: 'var(--t-border-soft)' }}>
                <div className="text-4xl font-black mb-1" style={{ color: ccColor }}>15</div>
                <h4 className="text-sm font-bold text-[var(--t-ink)]">UpRace Partners</h4>
                <p className="text-[10px] text-[var(--t-ink-muted)]">Engaged during Tet</p>
              </div>
              <div className="p-6">
                <div className="text-4xl font-black mb-1" style={{ color: ccColor }}>300+</div>
                <h4 className="text-sm font-bold text-[var(--t-ink)]">Closing Event Attendees</h4>
                <p className="text-[10px] text-[var(--t-ink-muted)]">Co-led with Vu A Dinh Fund</p>
              </div>
            </div>

            {/* Columns */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Col 1 */}
              <div>
                <h3 className="text-lg font-bold text-[var(--t-ink)] border-b-2 pb-2 mb-4" style={{ borderColor: 'rgba(26,74,46,0.20)' }}>
                  Key Delegations
                </h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-bold" style={{ color: ccColor }}>Becamex R&D × VSIP × EIU</h4>
                    <ul className="text-xs text-[var(--t-ink-muted)] mt-1 space-y-1">
                      <li>— Data Center development (STT VNG x VSIP)</li>
                      <li>— Physical Things Lab (robotics, drones, 3D printing) collaboration</li>
                      <li>— VNG&apos;s potential participation in Science &amp; Technology City</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold" style={{ color: ccColor }}>Canadian Ambassador</h4>
                    <ul className="text-xs text-[var(--t-ink-muted)] mt-1 space-y-1">
                      <li>— Connect Canadian corporations to Vietnam markets</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold" style={{ color: ccColor }}>YPO Brazil</h4>
                    <ul className="text-xs text-[var(--t-ink-muted)] mt-1 space-y-1">
                      <li>— C-suite peer network · international reach</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold" style={{ color: ccColor }}>A05 Delegation</h4>
                    <ul className="text-xs text-[var(--t-ink-muted)] mt-1 space-y-1">
                      <li>— commendation ceremony coordinated</li>
                    </ul>
                  </div>
                  <div className="p-3 text-xs italic font-medium border-l-4" style={{ background: 'rgba(26,74,46,0.06)', color: ccColor, borderColor: ccColor }}>
                    + Physical Things Lab added to standard visit itinerary, deepening VNG&apos;s frontier-tech showcase for Tier-1 delegations
                  </div>
                </div>
              </div>

              {/* Col 2 */}
              <div>
                <h3 className="text-lg font-bold text-[var(--t-ink)] border-b-2 pb-2 mb-4" style={{ borderColor: 'rgba(26,74,46,0.20)' }}>
                  What Partners Said
                </h3>
                <div className="space-y-4">
                  <div className="nb-card border-l-4 p-4" style={{ borderLeftColor: ccColor }}>
                    <p className="text-xs text-[var(--t-ink-muted)] italic mb-2">&ldquo;Thoughtful, professional hosting.&rdquo;</p>
                    <p className="text-xs font-bold" style={{ color: ccColor }}>Dr. Le Ngoc Huan</p>
                    <p className="text-[10px] text-[var(--t-ink-muted)]">Director, Industry 4.0 Innovation Center, EIU</p>
                  </div>
                  <div className="nb-card border-l-4 p-4" style={{ borderLeftColor: ccColor }}>
                    <p className="text-xs text-[var(--t-ink-muted)] italic mb-2">&ldquo;Impressed by the dynamism and professionalism of the VNG team.&rdquo;</p>
                    <p className="text-xs font-bold" style={{ color: ccColor }}>Mr. Vo Phu Hau</p>
                    <p className="text-[10px] text-[var(--t-ink-muted)]">Deputy General Director, BVP JSC</p>
                  </div>
                  <div className="nb-card border-l-4 p-4" style={{ borderLeftColor: ccColor }}>
                    <p className="text-xs text-[var(--t-ink-muted)] italic mb-2">&ldquo;Excellent. Thank you for your warm hospitality.&rdquo;</p>
                    <p className="text-xs font-bold" style={{ color: ccColor }}>Ms. Nguyen Kim Long</p>
                    <p className="text-[10px] text-[var(--t-ink-muted)]">Trade Commissioner, Consulate General of Canada</p>
                  </div>
                </div>
              </div>

              {/* Col 3 */}
              <div>
                <h3 className="text-lg font-bold text-[var(--t-ink)] border-b-2 pb-2 mb-4" style={{ borderColor: 'rgba(26,74,46,0.20)' }}>
                  UpRace Ecosystem
                </h3>
                <p className="text-xs text-[var(--t-ink-muted)] mb-4">
                  300+ attendees at closing event, 2 co-led activities with VAD Fund
                </p>
                <div className="grid grid-cols-2 gap-2 mb-6">
                  <div className="nb-card-sm py-2 text-center text-xs font-bold text-[var(--t-ink)]">CP Paper</div>
                  <div className="nb-card-sm py-2 text-center text-xs font-bold text-[var(--t-ink)]">CIMB</div>
                  <div className="nb-card-sm py-2 text-center text-xs font-bold text-[var(--t-ink)]">Biti&apos;s</div>
                  <div className="nb-card-sm py-2 text-center text-xs font-bold text-[var(--t-ink)]">Minh Long</div>
                </div>

                <h4 className="text-sm font-bold text-[var(--t-ink)] mb-2">Valuable Insights after deep engagement</h4>
                <ul className="text-xs text-[var(--t-ink-muted)] space-y-2 list-disc pl-4 mb-6">
                  <li>Structured feedback loop: Event timing, sponsorship allocation cycles, network mobilization via VNG&apos;s vendor ecosystem — direct input into 2026 plans</li>
                  <li>UpRace 2026 live with new info to support ongoing partner comms</li>
                </ul>

                <div className="text-white p-3 text-xs font-bold border" style={{ background: '#1A4A2E', borderColor: 'var(--t-border-soft)' }}>
                  Q2: First-ever UpRace Partners&apos; Day — MOU signings &amp; impact showcase
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 02 PLATFORM */}
        {activeTab === 'platform' && (
          <div className="animate-in fade-in duration-500">
            <div className="mb-8">
              <span className="inline-block px-2 py-1 text-[10px] font-bold uppercase tracking-widest mb-4" style={{ background: 'rgba(26,74,46,0.08)', color: ccColor }}>
                02 PLATFORM
              </span>
              <h2 className="text-5xl md:text-6xl lg:text-[4.5rem] font-black uppercase tracking-tight border-none mb-4 text-[var(--t-orange)]">
                Scalable Engagement Across Every Channel
              </h2>
              <p className="text-[var(--t-ink-muted)] italic font-medium">
                Reach compounds without effort compounding — each platform multiplies the others.
              </p>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 nb-card mb-8">
              <div className="p-6 border-r border-b md:border-b-0" style={{ borderColor: 'var(--t-border-soft)' }}>
                <div className="text-4xl font-black mb-1" style={{ color: ccColor }}>42.5K</div>
                <h4 className="text-sm font-bold text-[var(--t-ink)]">Direct Votes</h4>
                <p className="text-[10px] text-[var(--t-ink-muted)]">Top 5 WeChoice CSR</p>
              </div>
              <div className="p-6 border-r-0 md:border-r border-b md:border-b-0" style={{ borderColor: 'var(--t-border-soft)' }}>
                <div className="text-4xl font-black mb-1" style={{ color: ccColor }}>1.2M</div>
                <h4 className="text-sm font-bold text-[var(--t-ink)]">Total Reach</h4>
                <p className="text-[10px] text-[var(--t-ink-muted)]">WeChoice + press + social</p>
              </div>
              <div className="p-6 border-r" style={{ borderColor: 'var(--t-border-soft)' }}>
                <div className="text-4xl font-black mb-1" style={{ color: ccColor }}>16K</div>
                <h4 className="text-sm font-bold text-[var(--t-ink)]">Engagement</h4>
                <p className="text-[10px] text-[var(--t-ink-muted)]">Across social channels</p>
              </div>
              <div className="p-6">
                <div className="text-4xl font-black mb-1" style={{ color: ccColor }}>42</div>
                <h4 className="text-sm font-bold text-[var(--t-ink)]">Game Awards Nominations</h4>
                <p className="text-[10px] text-[var(--t-ink-muted)]">VNGGames &amp; Zalopay</p>
              </div>
            </div>

            {/* Columns */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Col 1 */}
              <div>
                <h3 className="text-lg font-bold text-[var(--t-ink)] border-b-2 pb-2 mb-4" style={{ borderColor: 'rgba(26,74,46,0.20)' }}>
                  WeChoice CSR Award
                </h3>
                <ul className="text-xs text-[var(--t-ink-muted)] space-y-3">
                  <li className="flex gap-2"><span style={{ color: ccColor }}>●</span> UpRace: Most-Voted CSR Project — Top 5 nationally</li>
                  <li className="flex gap-2"><span style={{ color: ccColor }}>●</span> 42,500 direct votes for UpRace from public</li>
                  <li className="flex gap-2"><span style={{ color: ccColor }}>●</span> Featured at WeChoice Gala: intro video + award cup</li>
                  <li className="flex gap-2"><span style={{ color: ccColor }}>●</span> Integrated campaign: press · social · live event · 37.7K PR reads</li>
                  <li className="flex gap-2"><span style={{ color: ccColor }}>●</span> 16K total engagements across all channels</li>
                </ul>
              </div>

              {/* Col 2 */}
              <div>
                <h3 className="text-lg font-bold text-[var(--t-ink)] border-b-2 pb-2 mb-4" style={{ borderColor: 'rgba(26,74,46,0.20)' }}>
                  Vietnam Game Awards
                </h3>
                <ul className="text-xs text-[var(--t-ink-muted)] space-y-3">
                  <li className="flex gap-2"><span style={{ color: ccColor }}>●</span> 42 nominations for VNGGames &amp; Zalopay titles</li>
                  <li className="flex gap-2"><span style={{ color: ccColor }}>●</span> Key titles represented across all award categories</li>
                  <li className="flex gap-2"><span style={{ color: ccColor }}>●</span> Reinforces VNG as #1 digital entertainment group</li>
                  <li className="flex gap-2"><span style={{ color: ccColor }}>●</span> Insights from VNGG contributed to Vietnam Mobile Game Report (Gamegeek)</li>
                </ul>
              </div>

              {/* Col 3 */}
              <div>
                <h3 className="text-lg font-bold text-[var(--t-ink)] border-b-2 pb-2 mb-4" style={{ borderColor: 'rgba(26,74,46,0.20)' }}>
                  Gov &amp; Institutional Affairs
                </h3>
                <ul className="text-xs text-[var(--t-ink-muted)] space-y-3">
                  <li className="flex gap-2"><span style={{ color: ccColor }}>●</span> 4 government &amp; institutional sessions completed</li>
                  <li className="flex gap-2"><span style={{ color: ccColor }}>●</span> HCMC People&apos;s Council candidacy: photo, content, Q&amp;A prep</li>
                  <li className="flex gap-2"><span style={{ color: ccColor }}>●</span> Voter guides produced across 4 wards</li>
                  <li className="flex gap-2"><span style={{ color: ccColor }}>●</span> Received Ministry (A05) delegation — commendation ceremony coordinated</li>
                </ul>
              </div>
            </div>

            <div className="mt-12 text-center text-xs text-[var(--t-ink-faint)] uppercase tracking-widest font-bold border-t-2 border-[var(--t-border)] pt-6">
              VNG Group · Corporate Communications · Q1 2026
            </div>
          </div>
        )}

        {/* 03 PRODUCT */}
        {activeTab === 'product' && (
          <div className="animate-in fade-in duration-500">
            <div className="mb-8">
              <span className="inline-block px-2 py-1 text-[10px] font-bold uppercase tracking-widest mb-4" style={{ background: 'rgba(26,74,46,0.08)', color: ccColor }}>
                03 PRODUCT
              </span>
              <h2 className="text-5xl md:text-6xl lg:text-[4.5rem] font-black uppercase tracking-tight border-none mb-4 text-[var(--t-orange)]">
                Information Assets That Build Trust
              </h2>
              <p className="text-[var(--t-ink-muted)] italic font-medium">
                With investors, partners, talent, and government — every asset earns its place.
              </p>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 nb-card mb-8">
              <div className="p-6 border-r border-b md:border-b-0" style={{ borderColor: 'var(--t-border-soft)' }}>
                <div className="text-4xl font-black mb-1" style={{ color: ccColor }}>350</div>
                <h4 className="text-sm font-bold text-[var(--t-ink)]">Q4 Snapshot Views</h4>
                <p className="text-[10px] text-[var(--t-ink-muted)]">vng.com.vn</p>
              </div>
              <div className="p-6 border-r-0 md:border-r border-b md:border-b-0" style={{ borderColor: 'var(--t-border-soft)' }}>
                <div className="text-4xl font-black mb-1" style={{ color: ccColor }}>2.67×</div>
                <h4 className="text-sm font-bold text-[var(--t-ink)]">Interactions / View</h4>
                <p className="text-[10px] text-[var(--t-ink-muted)]">vs ~1.0 industry benchmark</p>
              </div>
              <div className="p-6 border-r" style={{ borderColor: 'var(--t-border-soft)' }}>
                <div className="text-4xl font-black mb-1" style={{ color: ccColor }}>18/20</div>
                <h4 className="text-sm font-bold text-[var(--t-ink)]">Keywords at #1</h4>
                <p className="text-[10px] text-[var(--t-ink-muted)]">Google · Brand · Leadership</p>
              </div>
              <div className="p-6">
                <div className="text-4xl font-black mb-1" style={{ color: ccColor }}>60%</div>
                <h4 className="text-sm font-bold text-[var(--t-ink)]">Annual Report Done</h4>
                <p className="text-[10px] text-[var(--t-ink-muted)]">On track for Q2 publication</p>
              </div>
            </div>

            {/* Columns */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Col 1 */}
              <div>
                <h3 className="text-lg font-bold text-[var(--t-ink)] border-b-2 pb-2 mb-4" style={{ borderColor: 'rgba(26,74,46,0.20)' }}>
                  Financial Communications
                </h3>
                <ul className="text-xs text-[var(--t-ink-muted)] space-y-3 mb-6">
                  <li className="flex gap-2"><span style={{ color: ccColor }}>●</span> Q4 2025 Snapshot published on time at vng.com.vn</li>
                  <li className="flex gap-2"><span style={{ color: ccColor }}>●</span> 2.67× interactions/view — readers are engaging, not bouncing</li>
                  <li className="flex gap-2"><span style={{ color: ccColor }}>●</span> 3,595 Monday Buzz email opens — Top 2 most viewed articles in MDB newsletter</li>
                  <li className="flex gap-2"><span style={{ color: ccColor }}>●</span> Building toward public-company transparency standard</li>
                </ul>

                <h4 className="text-sm font-bold text-[var(--t-ink)] mb-2">Annual Report 2025 Progress</h4>
                <div className="w-full bg-[var(--t-canvas)] h-2 mb-2">
                  <div className="h-2 w-[60%]" style={{ background: ccColor }}></div>
                </div>
                <p className="text-[10px] font-bold" style={{ color: ccColor }}>60% Complete · On Track for April publish</p>
              </div>

              {/* Col 2 */}
              <div>
                <h3 className="text-lg font-bold text-[var(--t-ink)] border-b-2 pb-2 mb-4" style={{ borderColor: 'rgba(26,74,46,0.20)' }}>
                  SEO — Corporate Discovery Platform
                </h3>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="nb-card-sm p-4 text-center" style={{ borderColor: ccColor, background: 'rgba(26,74,46,0.05)' }}>
                    <div className="text-3xl font-black mb-1" style={{ color: ccColor }}>#1</div>
                    <p className="text-[10px] text-[var(--t-ink-muted)]">18 of 20 target keywords</p>
                  </div>
                  <div className="nb-card-sm p-4 text-center" style={{ borderColor: ccColor, background: 'rgba(26,74,46,0.05)' }}>
                    <div className="text-3xl font-black mb-1" style={{ color: ccColor }}>#2</div>
                    <p className="text-[10px] text-[var(--t-ink-muted)]">For &apos;VNG&apos; — 90.5K/mo searches</p>
                  </div>
                </div>
                <ul className="text-xs text-[var(--t-ink-muted)] space-y-3">
                  <li className="flex gap-2"><span style={{ color: ccColor }}>●</span> vng.com.vn is authoritative Google source for all VNG brand searches</li>
                  <li className="flex gap-2"><span style={{ color: ccColor }}>●</span> Top 1 for brand, office locations, leadership profiles</li>
                  <li className="flex gap-2"><span style={{ color: ccColor }}>●</span> Top 2 for &apos;VNG&apos; — Google gives VNGGames #1 due to gaming intent</li>
                  <li className="flex gap-2"><span style={{ color: ccColor }}>●</span> 2026 roadmap: 6-month push on tech keywords + AI search pilot</li>
                </ul>
              </div>

              {/* Col 3 */}
              <div>
                <h3 className="text-lg font-bold text-[var(--t-ink)] border-b-2 pb-2 mb-4" style={{ borderColor: 'rgba(26,74,46,0.20)' }}>
                  Corporate Narrative Assets
                </h3>
                <div className="space-y-4">
                  <div className="nb-card p-4">
                    <h4 className="text-sm font-bold text-[var(--t-ink)] mb-1">Corporate Credentials — New Version</h4>
                    <p className="text-xs text-[var(--t-ink-muted)]">Updated product data, restructured content aligned across all BUs. Ready for partner meetings.</p>
                  </div>
                  <div className="nb-card p-4">
                    <h4 className="text-sm font-bold text-[var(--t-ink)] mb-1">&ldquo;We Are Builders&rdquo; — AI Voice-Over</h4>
                    <p className="text-xs text-[var(--t-ink-muted)]">AI-powered production cut time and cost. Now international-ready for partner engagements.</p>
                  </div>
                  <div className="nb-card p-4">
                    <h4 className="text-sm font-bold text-[var(--t-ink)] mb-1">MC Script Developed</h4>
                    <p className="text-xs text-[var(--t-ink-muted)]">Equips presenters with insight and flow for consistent message delivery across all touchpoints.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 text-center text-xs text-[var(--t-ink-faint)] uppercase tracking-widest font-bold border-t-2 border-[var(--t-border)] pt-6">
              VNG Group · Corporate Communications · Q1 2026
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
