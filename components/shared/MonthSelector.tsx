// components/shared/MonthSelector.tsx
'use client'
import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import type { Month } from '@/types/bie'

const MONTH_ABBRS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                     'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

interface Props {
  months: Month[]
}

export default function MonthSelector({ months }: Props) {
  const router       = useRouter()
  const pathname     = usePathname()
  const searchParams = useSearchParams()

  const currentSlug =
    searchParams.get('m') ??
    months.find(m => m.is_active)?.slug ??
    months[0]?.slug ??
    ''

  function handleSelect(slug: string) {
    const params = new URLSearchParams(searchParams.toString())
    params.set('m', slug)
    router.push(`${pathname}?${params.toString()}`)
  }

  const years = Array.from(new Set(months.map(m => m.year))).sort((a, b) => b - a)

  return (
    <div
      className="flex items-center gap-3 overflow-x-auto"
      role="tablist"
      aria-label="Select month"
      style={{ scrollbarWidth: 'none' }}
    >
      {years.map(year => (
        <div key={year} className="flex items-center gap-1 shrink-0">
          <span className="text-[9px] font-bold text-[#9CA3B0] mr-2 shrink-0 uppercase tracking-wider">
            {year}
          </span>

          {/* Pill container */}
          <div
            className="flex gap-0.5 p-1"
            style={{
              background: 'rgba(20,24,33,0.05)',
              borderRadius: 10,
            }}
          >
            {MONTH_ABBRS.map((abbr, idx) => {
              const monthNum   = idx + 1
              const match      = months.find(m => m.year === year && m.month === monthNum)
              const isActive   = match?.slug === currentSlug
              const isApril    = abbr === 'Apr'
              const isAvailable = !!match && !isApril

              return (
                <button
                  key={abbr}
                  role="tab"
                  aria-selected={isActive}
                  disabled={!isAvailable}
                  onClick={() => match && handleSelect(match.slug)}
                  className={cn(
                    'px-2.5 py-1 text-[10px] font-semibold transition-all duration-150',
                    isActive
                      ? 'text-white'
                      : isAvailable
                      ? 'text-[#6B7585] hover:text-[#141821] hover:bg-white/70 cursor-pointer'
                      : 'text-[#C8CDD8] cursor-not-allowed'
                  )}
                  style={{
                    borderRadius: 7,
                    ...(isActive ? {
                      background: 'linear-gradient(135deg, #F05A22 0%, #FF8C42 100%)',
                      boxShadow: '0 2px 8px rgba(240,90,34,0.30)',
                    } : {}),
                  }}
                >
                  {abbr}
                </button>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}
