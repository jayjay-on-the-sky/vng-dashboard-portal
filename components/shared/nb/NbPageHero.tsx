// components/shared/nb/NbPageHero.tsx
import React from 'react'

interface Props {
  eyebrow: string
  title: string
  subtitle?: string
  cta?: { label: string; onClick: () => void }
  rightSlot?: React.ReactNode
}

export default function NbPageHero({ eyebrow, title, subtitle, cta, rightSlot }: Props) {
  return (
    <section
      className="w-full flex flex-col lg:flex-row overflow-hidden"
      style={{ borderBottom: '1px solid rgba(20,24,33,0.08)', minHeight: '50vh', background: '#FFFFFF' }}
    >
      {/* Left panel */}
      <div
        className="flex-1 flex flex-col justify-center p-8 lg:p-16"
        style={rightSlot ? { borderRight: '1px solid rgba(20,24,33,0.10)' } : undefined}
      >
        <p className="nb-label nb-label-orange mb-4">{eyebrow}</p>
        <h1 className="text-5xl lg:text-7xl font-black uppercase tracking-tight text-[var(--t-orange)] leading-[0.95] mb-6">
          {title}
        </h1>
        {subtitle && (
          <p className="text-sm font-medium text-[#6B7280] mb-8 max-w-md leading-relaxed">
            {subtitle}
          </p>
        )}
        {cta && (
          <button
            className="nb-btn nb-btn-orange self-start"
            onClick={cta.onClick}
          >
            {cta.label}
          </button>
        )}
      </div>
      {/* Right panel */}
      {rightSlot && (
        <div className="w-full lg:flex-1 flex items-center justify-center p-8 bg-[#F0F2F7] overflow-hidden">
          {rightSlot}
        </div>
      )}
    </section>
  )
}
