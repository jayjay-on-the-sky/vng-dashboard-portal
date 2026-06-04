import React from 'react';

export default function BieExecutiveSummary() {
  return (
    <section className="nb-section fill-canvas border-b-2 border-border">
      <div className="container mx-auto px-4 md:px-6">

        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-5xl md:text-6xl lg:text-[4.5rem] font-black uppercase tracking-tight border-none mb-4 text-[var(--t-orange)]">Executive Summary</h2>
            <p className="text-[var(--t-ink-muted)] text-sm font-medium">May 2026 Overview (vs April)</p>
          </div>
          <span className="nb-badge nb-badge-black">MONTHLY REPORT</span>
        </div>

        {/* Bento Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

          {/* Left Column: Total Projects (Spans 1 col, full height if possible, but we use flex/grid to match) */}
          <div className="lg:col-span-1 nb-card-orange p-6 flex flex-col justify-between relative overflow-hidden group hover:-translate-y-2 transition-all duration-300">
            {/* Background Decorative Icon */}
            <svg className="absolute -bottom-6 -right-6 w-48 h-48 text-white opacity-[0.07] transform group-hover:scale-110 group-hover:-rotate-12 transition-transform duration-500" fill="currentColor" viewBox="0 0 24 24">
              {/* Document Behind */}
              <path opacity="0.6" d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" />
              {/* Folder with Star */}
              <path d="M20 6h-8l-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-2.06 11L15 15.28 12.06 17l.78-3.33-2.59-2.24 3.41-.29L15 8l1.34 3.14 3.41.29-2.59 2.24.78 3.33z" />
            </svg>
            
            <div className="relative z-10">
              <div className="text-white/80 text-xs font-bold tracking-widest uppercase mb-2">Total Output</div>
              <h3 className="text-2xl font-bold mb-4 text-white leading-tight">Total Projects<br/>Delivered</h3>

              {/* Grand Total Projects */}
              <div className="text-7xl font-black mb-4 tracking-tighter drop-shadow-md">36</div>

              <div className="flex items-center gap-2 text-sm font-black w-fit px-3 py-1.5 border border-white/30 bg-white/20 backdrop-blur-md rounded-full shadow-inner text-white group-hover:bg-white/30 transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18"></path></svg>
                <span>+15%</span>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-white/20 relative z-10 flex justify-between items-center">
              <p className="text-xs font-bold text-white/70 uppercase tracking-widest">May vs April</p>
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
            </div>
          </div>

          {/* Right Column: 2 Rows (Creative and Event) */}
          <div className="lg:col-span-3 flex flex-col gap-6">

            {/* ROW 1: CREATIVE */}
            <div className="nb-card p-6 bg-[var(--t-warm-tint-2)]">
              <div className="flex items-center justify-between border-b-2 border-border pb-4 mb-6">
                <h3 className="text-lg uppercase">Creative Assets Delivered</h3>
                <div className="nb-label-orange text-lg">529 Total</div>
              </div>

              {/* Creative KPIs */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-[1px] bg-[rgba(20,24,33,0.10)] border border-[rgba(20,24,33,0.10)] overflow-hidden elev-1">

                {/* Creative Request */}
                <div className="flex flex-col bg-[var(--t-surface)] p-4">
                  <span className="nb-label mb-1">Creative Request</span>
                  <span className="text-2xl font-black">64</span>
                  <span className="text-[10px] font-bold mt-1" style={{ color: 'var(--t-ink-muted)' }}>New requests</span>
                </div>

                {/* Artwork */}
                <div className="flex flex-col bg-[var(--t-surface)] p-4">
                  <span className="nb-label mb-1">Artwork</span>
                  <span className="text-2xl font-black">465</span>
                  <span className="text-[10px] font-bold mt-1" style={{ color: '#065F46' }}>↑ from 210</span>
                </div>

                {/* Video */}
                <div className="flex flex-col bg-[var(--t-surface)] p-4">
                  <span className="nb-label mb-1">Video</span>
                  <span className="text-2xl font-black">4</span>
                  <span className="text-[10px] font-bold mt-1" style={{ color: '#065F46' }}>↑ from 3</span>
                </div>

                {/* Media Session */}
                <div className="flex flex-col bg-[var(--t-surface)] p-4">
                  <span className="nb-label mb-1">Media Session</span>
                  <span className="text-2xl font-black">36</span>
                  <span className="text-[10px] font-bold mt-1" style={{ color: '#065F46' }}>↑ from 16</span>
                </div>

                {/* Websites */}
                <div className="flex flex-col bg-[var(--t-surface)] p-4">
                  <span className="nb-label mb-1">Websites</span>
                  <span className="text-2xl font-black">2</span>
                  <span className="text-[10px] font-bold mt-1" style={{ color: '#065F46' }}>↑ from 0</span>
                </div>

              </div>
            </div>

            {/* ROW 2: EVENT */}
            <div className="nb-card p-6 bg-[var(--t-canvas)]">
              <div className="flex items-center justify-between border-b-2 border-border pb-4 mb-6">
                <h3 className="text-lg uppercase">Event Metrics</h3>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-6 gap-[1px] bg-[rgba(20,24,33,0.10)] border border-[rgba(20,24,33,0.10)] overflow-hidden elev-1">
                
                {/* Number of Events */}
                <div className="flex flex-col bg-[var(--t-surface)] p-4">
                  <span className="nb-label mb-1">Number of Events</span>
                  <span className="text-2xl font-black">6</span>
                </div>

                {/* Participants */}
                <div className="flex flex-col bg-[var(--t-surface)] p-4">
                  <span className="nb-label mb-1">Participants</span>
                  <span className="text-2xl font-black">5000+</span>
                </div>

                {/* Avg Satisfaction */}
                <div className="flex flex-col bg-[var(--t-surface)] p-4">
                  <span className="nb-label mb-1">Avg Satisfaction</span>
                  <span className="text-2xl font-black">4.8/5.0</span>
                </div>

                {/* Eform/PR */}
                <div className="flex flex-col bg-[var(--t-surface)] p-4">
                  <span className="nb-label mb-1">Eform/PR</span>
                  <span className="text-2xl font-black">31</span>
                </div>

                {/* Output items */}
                <div className="flex flex-col bg-[var(--t-surface)] p-4">
                  <span className="nb-label mb-1">Output items</span>
                  <span className="text-2xl font-black">3,882</span>
                </div>

                {/* Request POSM */}
                <div className="flex flex-col bg-[var(--t-surface)] p-4">
                  <span className="nb-label mb-1">Request POSM</span>
                  <span className="text-2xl font-black">20</span>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
