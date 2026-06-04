// components/ld/LdHero.tsx


export default function LdHero() {
  return (
    <section className="nb-section fill-canvas border-b-2 border-border pt-16 md:pt-24 pb-12 md:pb-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col gap-6 max-w-4xl">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-black text-white text-[11px] font-black uppercase tracking-widest" style={{ borderRadius: 'var(--r-pill)' }}>HR</span>
            <span className="text-[11px] font-bold text-[var(--t-ink-muted)] uppercase tracking-widest">Learning &amp; Development</span>
          </div>
          <h2 className="text-[4rem] md:text-[5rem] leading-[0.9] font-black uppercase tracking-tight text-[var(--t-orange)]">
            L&amp;D<br />Report
          </h2>
          <p className="text-lg md:text-xl font-medium text-[var(--t-ink-muted)] leading-relaxed max-w-3xl">
            Building capability and culture through AI-powered learning programs, corporate development, and daily operations for May 2026.
          </p>
        </div>
      </div>
    </section>
  )
}