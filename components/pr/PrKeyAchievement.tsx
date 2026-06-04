import React from 'react';

export default function PrKeyAchievement() {
  return (
    <section className="nb-section fill-canvas border-t-2 border-[var(--t-border)]">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Yellow Alert Banner */}
        <div className="mb-8 w-full bg-[var(--t-warm-tint)] border-[var(--t-border)] p-4 elev-2 flex items-start gap-3">
          <div className="shrink-0 w-6 h-6 bg-[#F05A22] rounded flex items-center justify-center text-white font-bold mt-0.5">
            !
          </div>
          <p className="text-sm font-medium text-[var(--t-ink)] leading-relaxed">
            <span className="font-bold">On-going coverage:</span> 3 overseas articles in progress — <span className="italic">Business Times</span> (GameVerse 2026), <span className="italic">DealStreet Asia</span> (Google AI Labs x Zalo) + 1 VTV feature. Results to be updated upon publication.
          </p>
        </div>

        {/* Main Achievement Card */}
        <div className="w-full fill-navy border-[var(--t-border)] p-8 md:p-12 elev-2 text-white flex flex-col gap-8 relative overflow-hidden">
          
          {/* Subtle Background Pattern/Shape for creativity */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full mix-blend-screen filter blur-[100px] pointer-events-none"></div>

          {/* Header */}
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-yellow-400 text-lg">★</span>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/60">
                Key Achievement · Government Relations
              </span>
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4 leading-tight border-none text-white">
              Featured on the Government Information Fanpage (TTCP) three times in one week
            </h2>
            
            <p className="text-white/80 text-sm md:text-base max-w-3xl leading-relaxed font-medium">
              Between May 4-11, 2026, VNG achieved an unprecedented milestone: three consecutive appearances on the TTCP Fanpage, the Vietnamese Government's official communication channel with millions of followers.
            </p>
          </div>

          {/* 3 Instances Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
            
            {/* Instance 1 */}
            <div className="border-t border-[var(--t-border)] pt-4">
              <h4 className="text-white/40 text-xl font-bold mb-2">Instance 1</h4>
              <p className="text-sm text-white/60 font-medium">
                <span className="text-white block mb-1">May 4</span>
                SAIH launch (Google x VNG x VNUHCM)
              </p>
            </div>

            {/* Instance 2 */}
            <div className="border-t border-[var(--t-border)] pt-4">
              <h4 className="text-white/40 text-xl font-bold mb-2">Instance 2</h4>
              <p className="text-sm text-white/60 font-medium">
                <span className="text-white block mb-1">May 8</span>
                Vietnam GameVerse 2026 • Game Awards
              </p>
            </div>

            {/* Instance 3 */}
            <div className="border-t border-[var(--t-border)] pt-4">
              <h4 className="text-white/40 text-xl font-bold mb-2">Instance 3</h4>
              <p className="text-sm text-white/60 font-medium">
                <span className="text-white block mb-1">May 7</span>
                Deputy PM Hồ Quốc Dũng visits VNG Group & Zalo Platforms
              </p>
            </div>

          </div>

          {/* Bottom Highlight */}
          <div className="mt-4 inline-flex items-center gap-3 bg-white/10 border-[var(--t-border)] px-4 py-3 rounded-sm relative z-10 w-fit">
            <span className="text-white/40">★</span>
            <p className="text-sm font-medium">
              <span className="text-white font-bold">GameVerse TTCP post:</span>{' '}
              <span className="text-yellow-400 font-bold">27.7K</span> likes ·{' '}
              <span className="text-yellow-400 font-bold">1.9K</span> shares ·{' '}
              <span className="text-yellow-400 font-bold">1.4M</span> reach ·{' '}
              <span className="text-yellow-400 font-bold">1.1M+</span> clicks
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
