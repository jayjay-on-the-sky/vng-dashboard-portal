// components/shared/nb/NbSectionHeader.tsx
import React from 'react'

interface Props {
  label: string
  title: string
  badge?: string
  action?: React.ReactNode
}

export default function NbSectionHeader({ label, title, badge, action }: Props) {
  return (
    <div className="pb-5 mb-8" style={{ borderBottom: '2px solid var(--nb-border-color)' }}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="nb-label nb-label-orange mb-2">{label}</p>
          <h2 className="text-3xl font-black uppercase tracking-tight text-[var(--t-orange)] leading-none">
            {title}
          </h2>
        </div>
        {(badge || action) && (
          <div className="flex items-center gap-2 shrink-0 mt-1">
            {badge && <span className="nb-badge nb-badge-orange">{badge}</span>}
            {action}
          </div>
        )}
      </div>
    </div>
  )
}
