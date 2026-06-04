import React from 'react';

export default function BieReports() {
  return (
    <section className="nb-section fill-canvas">
      <div className="nb-container">

        <div className="mb-8">
          <h2 className="border-none mb-1 text-2xl font-bold">Detailed Event Reports</h2>
          <p className="text-[var(--t-ink-muted)] text-sm font-medium">Interactive summaries for recent major campaigns</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Report 1 */}
          <div className="nb-card overflow-hidden flex flex-col h-[650px] relative">
            <div className="p-4 border-b-2 border-border bg-[var(--t-warm-tint-2)] flex items-center justify-between z-10 relative">
              <h3 className="font-bold text-lg">Women's Day 2026</h3>
              <a href="/reports/bie/womens-day-2026.html" target="_blank" rel="noreferrer" className="nb-badge nb-badge-orange cursor-pointer text-xs">
                Open Fullscreen ↗
              </a>
            </div>
            <div className="flex-1 w-full relative bg-white">
              <iframe
                src="/reports/bie/womens-day-2026.html"
                className="absolute inset-0 w-full h-full border-none"
                title="Women's Day 2026 Report"
              />
            </div>
          </div>

          {/* Report 2 */}
          <div className="nb-card overflow-hidden flex flex-col h-[650px] relative">
            <div className="p-4 border-b-2 border-border bg-[var(--t-canvas)] flex items-center justify-between z-10 relative">
              <h3 className="font-bold text-lg">Year End Party 2025</h3>
              <a href="/reports/bie/yet-2025.html" target="_blank" rel="noreferrer" className="nb-badge nb-badge-black cursor-pointer text-xs">
                Open Fullscreen ↗
              </a>
            </div>
            <div className="flex-1 w-full relative bg-white">
              <iframe
                src="/reports/bie/yet-2025.html"
                className="absolute inset-0 w-full h-full border-none"
                title="Year End Party 2025 Report"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
