// components/shared/KpiProgressBar.tsx
import { cn } from '@/lib/utils'

export type KpiType = 'percent' | 'ratio' | 'score' | 'number'

export interface KpiProgressBarProps {
  label: string
  value: number
  type: KpiType
  target?: number
  max?: number
  unit?: string
  delta?: string
  className?: string
}

function getBarPercent(props: KpiProgressBarProps): number {
  const { type, value, target, max } = props
  switch (type) {
    case 'percent':
      return Math.min(100, Math.max(0, value))
    case 'ratio':
      if (!target || target === 0) return 0
      return Math.min(100, Math.round((value / target) * 100))
    case 'score':
      return Math.min(100, Math.round((value / (max ?? 5)) * 100))
    default:
      return 0
  }
}

function formatDisplay(props: KpiProgressBarProps): string {
  const { type, value, target, max, unit } = props
  const u = unit ?? ''
  switch (type) {
    case 'percent':
      return `${value}${u || '%'}`
    case 'ratio':
      return target != null ? `${value}/${target}${u}` : `${value}${u}`
    case 'score':
      return `${value}/${max ?? 5}${u}`
    case 'number':
      return u ? `${value} ${u}` : `${value}`
    default:
      return `${value}`
  }
}

export default function KpiProgressBar({
  label,
  value,
  type,
  target,
  max,
  unit,
  delta,
  className,
}: KpiProgressBarProps) {
  const percent = getBarPercent({ label, value, type, target, max, unit })
  const display = formatDisplay({ label, value, type, target, max, unit })
  const showBar = type !== 'number'

  return (
    <div className={cn('space-y-1', className)}>
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-xs text-muted-foreground truncate">{label}</span>
        <div className="flex items-baseline gap-1 shrink-0">
          <span className="text-sm font-semibold">{display}</span>
          {delta && (
            <span className={cn(
              'text-xs font-medium',
              delta.startsWith('+') ? 'text-green-600' : delta.startsWith('-') ? 'text-red-500' : 'text-muted-foreground'
            )}>
              {delta}
            </span>
          )}
        </div>
      </div>
      {showBar && (
        <div className="h-1.5 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-500"
            style={{ width: `${percent}%` }}
            role="progressbar"
            aria-valuenow={percent}
            aria-valuemin={0}
            aria-valuemax={100}
          />
        </div>
      )}
    </div>
  )
}
