// components/shared/nb/NbChartCard.tsx
import React from 'react'
import { cn } from '@/lib/utils'

interface Props {
  title: string
  badge?: string
  height?: number | string
  children: React.ReactNode
  className?: string
}

export default function NbChartCard({ title, badge, height = 280, children, className }: Props) {
  return (
    <div className={cn('nb-card', className)}>
      <div
        className="px-5 py-3 flex items-center justify-between"
        style={{ borderBottom: '2px solid var(--nb-border-color)' }}
      >
        <p className="text-[11px] font-black uppercase tracking-[0.1em] text-[#0F0F0F]">
          {title}
        </p>
        {badge && <span className="nb-badge">{badge}</span>}
      </div>
      <div style={{ height, padding: '1rem' }}>
        {children}
      </div>
    </div>
  )
}
