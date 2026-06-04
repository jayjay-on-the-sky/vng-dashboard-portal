"use client";

import React, { useState, useRef } from 'react';

const SUMMARY_DATA = [
  { id: '01', project: 'Q1 2026 Financial Statement', pr: '1', total: '46', pitching: '20', earned: '30', booking: '-', sentiment: '95.7%', value: '~644M', topTier: '10' },
  { id: '02', project: 'Vietnam GameVerse 2026 + Game Awards', pr: '2', total: '49', pitching: '20', earned: '23', booking: '3 + 3 pitch', sentiment: '100%', value: '~1.12B', topTier: '8' },
  { id: '03', project: 'VNG IRONMAN Vietnam 2026', pr: '1', total: '10', pitching: '8', earned: '1', booking: '1', sentiment: '100%', value: '~275.5M', topTier: '8' },
  { id: '04', project: 'Deputy PM Hồ Quốc Dũng visits VNG Group & Zalo Platforms', pr: '0', total: '29', pitching: '11', earned: '18', booking: '1', sentiment: '100%', value: '~693M', topTier: '10' },
  { id: '05', project: 'Google × VNG × VNUHCM · Saigon AI Hub', pr: '1', total: '44', pitching: '19', earned: '23', booking: '2', sentiment: '100%', value: '~535M', topTier: '7' },
  { id: '06', project: 'HCMC Venture Capital Fund', pr: '1', total: '6', pitching: '6', earned: '-', booking: '-', sentiment: '100%', value: '~95M', topTier: '3+' },
  { id: '07', project: 'Saigon AI Hub Global AI Challenge', pr: '1', total: '10', pitching: 'PR: 5', earned: '5', booking: '-', sentiment: '100%', value: '~123M', topTier: '-' },
];

const TOTALS = {
  pr: '7', total: '194+', pitching: '82', earned: '100', booking: '7', sentiment: '~99.1%', value: '~3.49B VND', topTier: '46+'
};

const BREAKDOWN_CARDS = [
  {
    title: "Q1 2026 Financial Statement",
    metric: "46", metricSub: "total articles",
    sub: "Press release: 04/05/2026 · Report: 05/05/2026",
    badges: [{ label: "PR: 16", color: "text-[#F05A22] bg-[#F05A22]/10" }, { label: "Earned: 30", color: "text-[#10B981] bg-[#10B981]/10" }],
    desc: "Q1 2026 financial results. VNG's highest-ever quarterly profit since listing: 182B VND net profit, up 1,904% YoY. Zalopay approaching breakeven. 46 articles within ~24 hours (2 negative).",
    stats: [{ val: "~644M VND", label: "Media value", color: "text-[#10B981] bg-[#10B981]/10" }, { val: "95.7%", label: "Positive", color: "text-[#F05A22]" }, { val: "10", label: "Top Tier", color: "text-[var(--t-ink)]" }],
    accent: "border-[#F05A22]"
  },
  {
    title: "Vietnam GameVerse 2026 + Game Awards",
    metric: "49", metricSub: "articles · fanpage (TTCP) + 4 TV",
    sub: "Event: 08/05/2026 · Report: 10/05/2026",
    badges: [{ label: "PR: 20", color: "text-[#F05A22] bg-[#F05A22]/10" }, { label: "Earned: 23", color: "text-[#10B981] bg-[#10B981]/10" }, { label: "Booking: 3", color: "text-[#3B82F6] bg-[#3B82F6]/10" }, { label: "Pitching: 3", color: "text-[#D97706] bg-[#D97706]/10" }],
    desc: "Two press releases issued in one day (morning + evening, May 8). VNGGames named Outstanding Publisher for the 4th consecutive year. TTCP Fanpage post: 27.7K likes, 1.4M reach.",
    stats: [{ val: "~1.12B VND", label: "Media value", color: "text-[#8B5CF6] bg-[#8B5CF6]/10" }, { val: "100%", label: "Positive", color: "text-[#3B82F6]" }, { val: "8", label: "Top Tier", color: "text-[var(--t-ink)]" }],
    accent: "border-[#F05A22]"
  },
  {
    title: "VNG IRONMAN Vietnam 2026",
    metric: "10", metricSub: "articles · fanpage",
    sub: "Press release: 07/05/2026 · Report: 11/05/2026",
    badges: [{ label: "Pitching: 8", color: "text-[#D97706] bg-[#D97706]/10" }, { label: "Earned: 1", color: "text-[#10B981] bg-[#10B981]/10" }, { label: "Booking: 2", color: "text-[#3B82F6] bg-[#3B82F6]/10" }],
    desc: "10th season of VNG IRONMAN Vietnam. First-ever full-distance (140.6 miles) format in the country. $65M USD economic impact over 9 seasons. 8 pitching articles including 2 TV news segments on HTV.",
    stats: [{ val: "~275.5M VND", label: "Media value", color: "text-[#10B981] bg-[#10B981]/10" }, { val: "100%", label: "Positive", color: "text-[#F05A22]" }, { val: "8", label: "Top Tier", color: "text-[var(--t-ink)]" }],
    accent: "border-[#F05A22]"
  },
  {
    title: "Deputy PM Visit to VNG Group & Zalo",
    metric: "29", metricSub: "articles · fanpage (TTCP)",
    sub: "Event: 07/05/2026 · Report: 11/05/2026",
    badges: [{ label: "Pitching: 11", color: "text-[#D97706] bg-[#D97706]/10" }, { label: "Earned: 18", color: "text-[#10B981] bg-[#10B981]/10" }],
    desc: "Deputy PM Hồ Quốc Dũng's visit to Zalo Platforms. 100% pitching success on-site and in-network. 3rd appearance on the Government Fanpage (TTCP) in the week of May 4-11. Zalo positioned as Vietnam's national tech champion.",
    stats: [{ val: "~693M VND", label: "Media value", color: "text-[#D97706] bg-[#D97706]/10" }, { val: "100%", label: "Positive", color: "text-[#10B981]" }, { val: "10", label: "Top Tier", color: "text-[var(--t-ink)]" }],
    accent: "border-[#F05A22]"
  },
  {
    title: "Google × VNG × VNUHCM · Saigon AI Hub",
    metric: "44", metricSub: "articles · fanpage (TTCP)",
    sub: "Press release: 04/05/2026 · Report: 05/05/2026",
    badges: [{ label: "PR: 19", color: "text-[#F05A22] bg-[#F05A22]/10" }, { label: "Earned: 23", color: "text-[#10B981] bg-[#10B981]/10" }, { label: "Booking: 2", color: "text-[#3B82F6] bg-[#3B82F6]/10" }],
    desc: "Vietnam's first Applied AI Lab. Google AI Futures Fund's inaugural direct investment in Vietnam. 2nd TTCP Fanpage appearance in the May 4-11 week. 4 international articles: DealStreet, TechinAsia, Asia Business Outlook, TechNode.",
    stats: [{ val: "~535M VND", label: "Media value", color: "text-[#3B82F6] bg-[#3B82F6]/10" }, { val: "100%", label: "Positive", color: "text-[#3B82F6]" }, { val: "7", label: "Top Tier", color: "text-[var(--t-ink)]" }],
    accent: "border-[#3B82F6]"
  },
  {
    title: "HCMC Venture Capital Fund",
    metric: "27", metricSub: "total articles",
    sub: "Q1-Q2 2026",
    badges: [{ label: "PR: 6", color: "text-[#F05A22] bg-[#F05A22]/10" }],
    desc: "First time Vingroup, Sovico, VinaCapital, FPT, and VNG co-invested in a single fund. 500B VND (~$19.7M USD) venture capital fund. Counting press release articles only (6 articles, earned excluded).",
    stats: [{ val: "~95M VND", label: "Media value", color: "text-[#0D9488] bg-[#0D9488]/10" }, { val: "100%", label: "Positive", color: "text-[#0D9488]" }, { val: "3+", label: "Top Tier", color: "text-[var(--t-ink)]" }],
    accent: "border-[#0D9488]"
  },
  {
    title: "Saigon AI Hub Global AI Challenge",
    metric: "10+", metricSub: "updating",
    sub: "Press release issued · Data updating",
    badges: [{ label: "PR: 5", color: "text-[#F05A22] bg-[#F05A22]/10" }, { label: "Earned: 5", color: "text-[#10B981] bg-[#10B981]/10" }],
    desc: "\"Saigon AI Hub Launches Global AI Challenge to Build Real-World AI Solutions.\" 5 press release + 5 earned articles counted so far — coverage still updating. Top tiers: Vietnamplus, Hà Nội Mới, Lao Động, Đầu Tư.",
    stats: [{ val: "~123M VND", label: "Media value", color: "text-[#3B82F6] bg-[#3B82F6]/10" }, { val: "100%", label: "Sentiment", color: "text-[#3B82F6]" }, { val: "4", label: "Top tier", color: "text-[var(--t-ink)]" }],
    accent: "border-[#3B82F6]"
  }
];

export default function PrAppendix() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isTableExpanded, setIsTableExpanded] = useState(true);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -420, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 420, behavior: 'smooth' });
    }
  };

  return (
    <section className="nb-section fill-canvas border-t-2 border-[var(--t-border)]">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Summary Table Section */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <h2 className="text-5xl md:text-6xl lg:text-[4.5rem] font-black uppercase tracking-tight border-none text-[var(--t-orange)]">
              Summary Table
            </h2>
            <button 
              onClick={() => setIsTableExpanded(!isTableExpanded)}
              className="w-8 h-8 flex items-center justify-center border border-[rgba(20,24,33,0.10)] bg-[var(--t-canvas)] shadow-[0_4px_20px_rgba(20,24,33,0.08),_0_1px_4px_rgba(20,24,33,0.05)] hover:-translate-y-0.5 hover:shadow-[0_4px_20px_rgba(20,24,33,0.08),_0_1px_4px_rgba(20,24,33,0.05)] transition-all font-bold"
            >
              {isTableExpanded ? '−' : '+'}
            </button>
            <div className="flex-1 h-[2px] bg-[var(--t-border)] opacity-20"></div>
          </div>
          
          {isTableExpanded && (
            <div className="w-full overflow-x-auto nb-card">
              <table className="w-full text-left border-collapse min-w-[900px]">
                <thead>
                  <tr className="border-b border-[rgba(20,24,33,0.10)] bg-[var(--t-canvas)] text-[10px] uppercase tracking-widest text-[var(--t-ink-muted)] font-bold">
                    <th className="px-4 py-4 w-12">#</th>
                    <th className="px-4 py-4 w-64">PROJECT</th>
                    <th className="px-4 py-4">PRESS RELEASES</th>
                    <th className="px-4 py-4">TOTAL ARTICLES</th>
                    <th className="px-4 py-4">PRESS RELEASE / PITCHING</th>
                    <th className="px-4 py-4">EARNED</th>
                    <th className="px-4 py-4">BOOKING</th>
                    <th className="px-4 py-4">SENTIMENT</th>
                    <th className="px-4 py-4">MEDIA VALUE</th>
                    <th className="px-4 py-4">TOP TIER</th>
                  </tr>
                </thead>
                <tbody className="text-sm font-bold text-[var(--t-ink)]">
                  {SUMMARY_DATA.map((row, i) => (
                    <tr key={i} className="border-b border-[var(--t-border)]/20 hover:bg-[var(--t-canvas)] transition-colors">
                      <td className="px-4 py-4 text-[var(--t-ink-muted)]">{row.id}</td>
                      <td className="px-4 py-4">{row.project}</td>
                      <td className="px-4 py-4 text-[#F05A22]">{row.pr}</td>
                      <td className="px-4 py-4 text-[#F05A22]">{row.total}</td>
                      <td className="px-4 py-4 text-[#F05A22]">{row.pitching}</td>
                      <td className="px-4 py-4 text-[#10B981]">{row.earned}</td>
                      <td className="px-4 py-4 text-[#3B82F6]">{row.booking}</td>
                      <td className="px-4 py-4 text-[#10B981]">{row.sentiment}</td>
                      <td className="px-4 py-4 text-[#10B981]">{row.value}</td>
                      <td className="px-4 py-4 text-[var(--t-ink)]">{row.topTier}</td>
                    </tr>
                  ))}
                </tbody>
                {/* Table Footer Totals */}
                <tfoot className="bg-[#FFF3EE] border-t border-[rgba(20,24,33,0.08)] text-sm font-black">
                  <tr>
                    <td className="px-4 py-4" colSpan={2}>Total · 7 projects</td>
                    <td className="px-4 py-4 text-[#F05A22]">{TOTALS.pr}</td>
                    <td className="px-4 py-4 text-[#F05A22]">{TOTALS.total}</td>
                    <td className="px-4 py-4 text-[#F05A22]">{TOTALS.pitching}</td>
                    <td className="px-4 py-4 text-[#10B981]">{TOTALS.earned}</td>
                    <td className="px-4 py-4 text-[#3B82F6]">{TOTALS.booking}</td>
                    <td className="px-4 py-4 text-[var(--t-ink)]">{TOTALS.sentiment}</td>
                    <td className="px-4 py-4 text-[#F05A22]">{TOTALS.value}</td>
                    <td className="px-4 py-4 text-[var(--t-ink)]">{TOTALS.topTier}</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          )}
        </div>

        {/* Project Breakdown Carousel Section */}
        <div>
          <div className="flex items-center justify-between mb-6 gap-4">
            <h2 className="text-5xl md:text-6xl lg:text-[4.5rem] font-black uppercase tracking-tight border-none text-[var(--t-orange)] flex items-center gap-4 flex-1">
              Project Breakdown
              <div className="flex-1 h-[2px] bg-[var(--t-border)] opacity-20 hidden md:block"></div>
            </h2>
            
            {/* Scroll Navigation Buttons */}
            <div className="flex gap-2">
              <button 
                onClick={scrollLeft}
                className="w-10 h-10 flex items-center justify-center border border-[rgba(20,24,33,0.10)] bg-[var(--t-canvas)] shadow-[0_4px_20px_rgba(20,24,33,0.08),_0_1px_4px_rgba(20,24,33,0.05)] hover:-translate-y-0.5 hover:shadow-[0_4px_20px_rgba(20,24,33,0.08),_0_1px_4px_rgba(20,24,33,0.05)] hover:bg-[var(--t-canvas)] transition-all text-[#141414]"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="square"/>
                </svg>
              </button>
              <button 
                onClick={scrollRight}
                className="w-10 h-10 flex items-center justify-center border border-[rgba(20,24,33,0.10)] bg-[#1A1F3A] shadow-[0_4px_20px_rgba(20,24,33,0.08),_0_1px_4px_rgba(20,24,33,0.05)] hover:-translate-y-0.5 hover:shadow-[0_4px_20px_rgba(20,24,33,0.08),_0_1px_4px_rgba(20,24,33,0.05)] hover:bg-black transition-all text-white"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="square"/>
                </svg>
              </button>
            </div>
          </div>

          <div 
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto pb-8 pt-2 px-2 snap-x snap-mandatory scrollbar-hide"
            style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}
          >
            {BREAKDOWN_CARDS.map((card, idx) => (
              <div 
                key={idx} 
                className={`nb-card snap-center shrink-0 w-[320px] md:w-[400px] p-6 flex flex-col border-t-4 ${card.accent} transition-transform hover:-translate-y-1 hover:shadow-[0_4px_20px_rgba(20,24,33,0.08)]`}
              >
                {/* Header */}
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-[var(--t-ink)] text-lg leading-tight mb-1">{card.title}</h3>
                    <p className="text-[10px] text-[var(--t-ink-muted)] uppercase tracking-wider">{card.sub}</p>
                  </div>
                  <div className="text-right shrink-0 ml-4">
                    <div className="text-4xl font-black text-[#F05A22] tracking-tighter leading-none">{card.metric}</div>
                    <div className="text-[9px] text-[var(--t-ink-muted)] uppercase tracking-widest mt-1 w-16 whitespace-pre-wrap leading-tight">{card.metricSub}</div>
                  </div>
                </div>

                {/* Badges */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {card.badges.map((badge, i) => (
                    <span key={i} className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${badge.color}`}>
                      {badge.label}
                    </span>
                  ))}
                </div>

                {/* Description */}
                <p className="text-xs text-[var(--t-ink-muted)] font-medium leading-relaxed mb-6">
                  {card.desc}
                </p>

                {/* Footer Stats */}
                <div className="mt-auto pt-4 border-t border-[var(--t-border)] flex items-center justify-between">
                  {card.stats.map((stat, i) => (
                    <div key={i} className="text-center">
                      <div className={`text-sm font-bold px-2 py-1 rounded mb-1 ${stat.color}`}>
                        {stat.val}
                      </div>
                      <div className="text-[10px] text-[var(--t-ink-muted)] uppercase tracking-wider">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
