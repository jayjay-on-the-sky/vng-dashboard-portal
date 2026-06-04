"use client";

import React, { useState } from 'react';

const APPENDICES = [
  {
    id: 'agm',
    title: 'AGM Proposal 2026',
    url: 'https://agm2026-landing.vercel.app'
  },
  {
    id: 'ironman',
    title: 'VNG Ironman Vietnam 2026',
    url: '/VNG_IRONMAN_Vietnam_2026_Report.html'
  }
];

export default function BieAppendix() {
  const [activeTab, setActiveTab] = useState(APPENDICES[0].id);

  const activeDoc = APPENDICES.find(app => app.id === activeTab);

  return (
    <section className="nb-section fill-canvas border-t-2 border-border">
      <div className="container mx-auto px-4 md:px-6">

        <div className="mb-8">
          <h2 className="text-5xl md:text-6xl lg:text-[4.5rem] font-black uppercase tracking-tight border-none mb-4 text-[var(--t-orange)]">
            Appendix
          </h2>
          <p className="text-[var(--t-ink-muted)] text-sm font-medium">Detailed reports and supplementary materials</p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-col sm:flex-row gap-2 mb-6 p-1 bg-[rgba(20,24,33,0.06)] rounded-lg">
          {APPENDICES.map((app) => (
            <button
              key={app.id}
              onClick={() => setActiveTab(app.id)}
              className={`flex-1 py-3 px-6 text-sm font-bold uppercase tracking-widest rounded-md transition-all ${
                activeTab === app.id
                  ? 'bg-white text-[var(--t-orange)] shadow-sm'
                  : 'text-[var(--t-ink-muted)] hover:text-[var(--t-ink)]'
              }`}
            >
              {app.title}
            </button>
          ))}
        </div>

        {/* Iframe Viewer */}
        <div className="w-full bg-white rounded-xl shadow-sm border border-[var(--t-border)] overflow-hidden" style={{ height: '700px' }}>
          {activeDoc && (
            <iframe
              src={activeDoc.url}
              className="w-full h-full border-none"
              title={activeDoc.title}
              sandbox="allow-scripts allow-same-origin allow-popups"
            />
          )}
        </div>

      </div>
    </section>
  );
}
