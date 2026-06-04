"use client";

import React, { useState } from 'react';

const APPENDIX_DATA = [
  {
    team: "Brand Communications (BC)",
    links: [
      "May 2026 Report — Link TBU",
      "Channels Performance Tracking",
      "Social Channels Development",
      "VNG IRONMAN 2026 Comm Report"
    ]
  },
  {
    team: "Employee Communications (EC)",
    links: [
      "May 2026 Report — Link TBU",
      "EC Performance 2026",
      "VNG IRONMAN VN 2026 Report (Internal)"
    ]
  },
  {
    team: "Brand & Culture (B&C)",
    links: [
      "May 2026 Report — Link TBU",
      "B&C 2026 Channel & Project Performance",
      "VNGGames NextGen 2026 Comm Report",
      "OneVoice Social Comm Plan",
      "SAIH × Google Labs Comm Plan",
      "VNG Careers Master File",
      "VNG Career Tour 2026 Comm Plan",
      "VNG University Week Comm Plan"
    ]
  },
  {
    team: "Talent Engagement (TE)",
    links: [
      "May 2026 Report — Link TBU",
      "VNG UniWeek 2026 Master Plan",
      "VNG UniWeek 2026 Planning Landing Page",
      "UpRace × Uni 2026 Plan"
    ]
  }
];

export default function EbAppendix() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="w-full text-white py-6" style={{ background: 'var(--g-navy)' }}>
      <div className="container mx-auto px-4 md:px-6">

        {/* Toggle Button / Header */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between text-left opacity-80 hover:opacity-100 transition-opacity focus:outline-none"
        >
          <div className="flex items-center gap-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[var(--t-orange)]">07</span>
            <h2 className="text-sm font-bold uppercase tracking-widest border-none p-0 m-0 text-white">Appendix & References</h2>
          </div>
          <span className="text-xl font-bold">{isOpen ? '−' : '+'}</span>
        </button>

        {/* Collapsible Content */}
        {isOpen && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 animate-in fade-in slide-in-from-top-2 duration-300">
            {APPENDIX_DATA.map((section, idx) => (
              <div key={idx}>
                <h4 className="text-xs font-black uppercase tracking-wider mb-4 border-b border-white/20 pb-2 text-white/60">
                  {section.team}
                </h4>
                <ul className="flex flex-col gap-3">
                  {section.links.map((link, lidx) => (
                    <li key={lidx}>
                      <a href="#" className="text-xs font-medium text-white/50 hover:text-white hover:underline transition-colors flex items-start gap-2">
                        <span className="text-[var(--t-orange)] mt-0.5">↳</span>
                        <span className="leading-tight">{link}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
