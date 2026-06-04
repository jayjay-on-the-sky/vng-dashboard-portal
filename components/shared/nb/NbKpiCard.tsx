// components/shared/nb/NbKpiCard.tsx
import React from 'react'
import { cn } from '@/lib/utils'

interface Props {
  label: string
  value: string | number
  unit?: string
  delta?: string
  accent?: boolean
  className?: string
}

export default function NbKpiCard({ label, value, unit, delta, accent, className }: Props) {
  const isPositive = delta?.startsWith('+')
  const isNegative = delta?.startsWith('-')

  return (
    <div
      className={cn('nb-card p-5 flex flex-col', className)}
      style={accent ? { borderLeft: '4px solid #F05A22' } : undefined}
    >
      <p className="nb-label mb-3">{label}</p>
      <div className="flex items-baseline gap-1 flex-1">
        <span className="nb-metric">{value}</span>
        {unit && (
          <span className="text-sm font-medium text-[#6B7280] ml-1">{unit}</span>
        )}
      </div>
      {delta && (
        <span
          className={cn(
            'text-xs font-bold mt-2',
            isPositive ? 'text-green-600' : isNegative ? 'text-red-500' : 'text-[#6B7280]'
          )}
        >
          {delta}
        </span>
      )}
    </div>
  )
}
