"use client";

import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function TaAppendix() {
  const [showAts, setShowAts] = useState(false);

  return (
    <section className="nb-section fill-canvas pb-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-10">
          <h2 className="text-[4.5rem] leading-[0.95] font-black uppercase tracking-tight text-[var(--t-orange)] mb-2">
            Appendix
          </h2>
        </div>

        <div className="space-y-4">
          <button 
            onClick={() => setShowAts(!showAts)}
            className="w-full text-left nb-card p-6 rounded-xl border border-[var(--t-border-soft)] flex items-center justify-between hover:bg-[rgba(20,24,33,0.02)] transition-colors cursor-pointer"
          >
            <div>
              <h3 className="text-xl font-bold text-[var(--t-ink)]">ATS</h3>
              <p className="text-sm text-[var(--t-ink-muted)]">TA Dashboard Prototype</p>
            </div>
            {showAts ? <ChevronUp className="w-6 h-6 text-[var(--t-ink-muted)]" /> : <ChevronDown className="w-6 h-6 text-[var(--t-ink-muted)]" />}
          </button>

          {showAts && (
            <div className="nb-card p-0 h-[800px] overflow-hidden rounded-xl border border-[var(--t-border-soft)] animate-in slide-in-from-top-2 fade-in duration-300">
              <iframe 
                src="/ta_prototype_video_full.html" 
                className="w-full h-full border-none bg-white" 
                title="TA Dashboard Prototype"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
