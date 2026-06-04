"use client";

import React, { useState, useRef } from 'react';

const OWNER_PROJECTS = [
  {
    title: 'VNG Career Tour 2026',
    team: 'B&C, TE',
    results: 'Engaged 5,270 students and generated 1,924 pre-event participants. Achieved 140K reach and 14K engagements across social media channels.',
    status: 'On-going',
    kpi: 'Data pool: 123%\nParticipants: 117%'
  },
  {
    title: 'VNG University Week 2026',
    team: 'All teams',
    results: 'Secured 13/15 university partners, planned 11 sessions for 1,000+ students, and confirmed 11 industry speakers across 3 BUs.',
    status: 'On-going',
    kpi: '87% partner KPI'
  },
  {
    title: 'University Relations',
    team: 'TE',
    results: 'HCMUT: Sponsored CSE Summer School. HCMUS: Supported Coding Challenge. PTIT & RMIT collaborations refined.',
    status: 'On-going',
    kpi: '26/40 active partners\n65% KPI'
  },
  {
    title: 'International Universities',
    team: 'TE',
    results: '54 international participants (NUS MBA, SMU Singapore). 3 new partners established.',
    status: 'Done',
    kpi: '4/5 visits: 80%\n4.94/5 SatScore'
  },
  {
    title: 'International Partners',
    team: 'B&C',
    results: 'NDU: Welcomed 15 high-level US Army officers. US Consulate × VNGGames EB hosted partnership engagements.',
    status: 'Done',
    kpi: '100% KPI'
  },
  {
    title: 'QVIC 2026 Field Trip & Fireside',
    team: 'B&C',
    results: '44 participants engaged through QVIC 2026. Positive feedback received on program content and operations.',
    status: 'Done',
    kpi: 'Completed'
  },
  {
    title: 'BU EB Function Transition',
    team: 'B&C',
    results: '90% knowledge transfer completed. Comprehensive transition guidelines delivered for BU teams.',
    status: 'Done',
    kpi: 'Recruitment: 100%\nKnowledge Txfr: 90%'
  },
];

const COMMS_PROJECTS = [
  {
    title: 'VNG IRONMAN Vietnam 2026',
    team: 'BC, EC',
    results: 'BC: 30+ posts, 897K impr, 660K reach, 16.2% ER. EC: 12 contents, 37,690 reach, 7% AER.',
    status: 'Done',
    kpi: 'ER: 16.2%\nTop highlight'
  },
  {
    title: 'Vietnam GameVerse 2026',
    team: 'BC, EC',
    results: "BC: 31K impr, 18K reach, 3% ER — 'Best Game Publisher' post top-performing.",
    status: 'Done',
    kpi: 'Completed'
  },
  {
    title: 'VNG Annual Report 2025',
    team: 'BC, EC',
    results: 'BC: 13,237 reach, 4% AER. EC: 5 contents across OA, myVNG, Monday Buzz, 3,683 OA reach.',
    status: 'Done',
    kpi: 'Completed'
  },
  {
    title: 'CEO LinkedIn & Leadership Branding',
    team: 'BC',
    results: '7,660 followers, 7 leadership articles published. 2 Growth Talk episodes.',
    status: 'On-going',
    kpi: '67.7% KPI'
  },
  {
    title: 'VNGGames NextGen 2026',
    team: 'B&C',
    results: 'Employee storytelling + internal advocacy approach effective.',
    status: 'Done',
    kpi: '100% CV application KPI'
  },
  {
    title: 'VNG Careers Site + FB Revamp',
    team: 'B&C',
    results: 'Strategy draft finalized. 1st Job Board post: 100K impr. Auto-reply boosted to 55%.',
    status: 'On-going',
    kpi: 'Community: 30%'
  },
  {
    title: 'myVNG Revamp + AI Agent',
    team: 'EC',
    results: 'New myVNG UI released with integrated AI Agent. UX sitemap in development.',
    status: 'On-going',
    kpi: '83.99% avg ER'
  },
  {
    title: 'L&D AImpowerYou',
    team: 'EC',
    results: '6 contents, 1,999 reach. Monthly AI upskilling sessions for starters.',
    status: 'On-going',
    kpi: '470 registrations'
  },
  {
    title: 'VNG Matchmaker 2026',
    team: 'EC',
    results: '12 contents, 80.91% avg ER, 94 starters, 139 CVs referred.',
    status: 'On-going',
    kpi: '9 successful offers'
  },
];

type TabType = 'owner' | 'comms';

export default function EbProjectPerformance() {
  const [activeTab, setActiveTab] = useState<TabType>('owner');
  const scrollRef = useRef<HTMLDivElement>(null);

  const currentProjects = activeTab === 'owner' ? OWNER_PROJECTS : COMMS_PROJECTS;

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = window.innerWidth < 768 ? 300 : 400;
      if (direction === 'left') {
        scrollRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      } else {
        scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }
  };

  return (
    <section className="nb-section fill-canvas border-b-2 border-border overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">

        {/* Section Header */}
        <div className="mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <h2 className="text-[4.5rem] leading-[0.95] font-black uppercase tracking-tight text-[var(--t-orange)]">
              Project<br />Performance
            </h2>
          </div>

          {/* Tab Navigation & Controls */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex gap-2">
              <button
                onClick={() => setActiveTab('owner')}
                className={activeTab === 'owner' ? 'nb-btn-orange' : 'nb-btn'}
              >
                PM & Coordination
              </button>
              <button
                onClick={() => setActiveTab('comms')}
                className={activeTab === 'comms' ? 'nb-btn-orange' : 'nb-btn'}
              >
                Lead Communications
              </button>
            </div>

            {/* Desktop Scroll Buttons */}
            <div className="hidden md:flex gap-2">
              <button
                onClick={() => scroll('left')}
                className="nb-btn bg-[#F0F2F7] text-black px-4 py-2 hover:bg-[var(--t-orange)] hover:text-white transition-colors"
                aria-label="Scroll left"
              >
                ←
              </button>
              <button
                onClick={() => scroll('right')}
                className="nb-btn bg-[#F0F2F7] text-black px-4 py-2 hover:bg-[var(--t-orange)] hover:text-white transition-colors"
                aria-label="Scroll right"
              >
                →
              </button>
            </div>
          </div>
        </div>

        {/* Carousel Container */}
        <div className="relative w-full">
          {/* Scrollable area */}
          <div
            ref={scrollRef}
            className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-8 pt-2 px-2 scroll-smooth"
            style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(20,24,33,0.3) #F0F2F7' }}
          >
            {currentProjects.map((project, idx) => (
              <div
                key={idx}
                className="snap-center shrink-0 w-[85vw] sm:w-[350px] md:w-[400px] flex flex-col justify-between nb-card bg-white p-6 hover:-translate-y-2 hover:shadow-xl hover:border-[var(--t-orange)] transition-all duration-300 cursor-default"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="nb-label">{project.team}</span>
                    <span
                      className="px-3 py-1 text-xs font-bold uppercase tracking-widest border border-[rgba(20,24,33,0.10)]"
                      style={project.status === 'Done'
                        ? { background: 'rgba(16,185,129,0.10)', color: '#065F46' }
                        : { background: 'rgba(245,158,11,0.10)', color: '#92400E' }
                      }
                    >
                      {project.status}
                    </span>
                  </div>
                  <h3 className="text-xl font-black mb-4 h-[56px] line-clamp-2">{project.title}</h3>
                  <p className="text-sm font-medium leading-relaxed mb-6 text-[var(--t-ink-muted)] h-[100px] overflow-hidden">
                    {project.results}
                  </p>
                </div>

                <div className="pt-4 border-t border-[rgba(20,24,33,0.08)]">
                  <div className="text-[10px] uppercase font-black tracking-widest text-[var(--t-ink)] mb-2 opacity-50">KPI / Impact</div>
                  <div className="text-sm font-bold whitespace-pre-line text-[var(--t-ink)]">
                    {project.kpi}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
