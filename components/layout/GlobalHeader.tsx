// components/layout/GlobalHeader.tsx
'use client'
import { Suspense } from 'react'
import { usePathname } from 'next/navigation'
import type { Month } from '@/types/bie'
import MonthSelector from '@/components/shared/MonthSelector'

const DEPT_NAMES: Record<string, string> = {
  '/bie':  'Business Intelligence & Experience',
  '/pr':   'Public Relations',
  '/cc':   'Creative & Content',
  '/eb':   'Employer Brand',
  '/cnb':  'Compensation & Benefits',
  '/hrms': 'HR Management Systems',
  '/ld':   'Learning & Development',
  '/ta':   'Talent Acquisition',
  '/hrbp': 'HR Business Partners',
}

interface Props {
  months: Month[]
}

export default function GlobalHeader({ months }: Props) {
  const pathname = usePathname()
  const deptKey = '/' + (pathname.split('/')[1] ?? '')
  const deptName = DEPT_NAMES[deptKey] ?? 'VNG Dashboard Portal'

  return (
    <header className="nb-header h-14 flex items-center justify-between px-6 shrink-0 gap-6">
      {/* Left — dept name with orange gradient accent */}
      <div className="flex items-center gap-3 shrink-0">
        <div
          className="w-1 h-5 shrink-0"
          style={{
            background: 'linear-gradient(180deg, #F05A22 0%, #FF8C42 100%)',
            borderRadius: 99,
          }}
        />
        <h1 className="text-[11px] font-bold tracking-[0.08em] text-[#141821] whitespace-nowrap uppercase">
          {deptName}
        </h1>
      </div>

      {/* Center — month tabs */}
      <div className="flex-1 min-w-0 overflow-hidden">
        {months.length > 0 && (
          <Suspense fallback={
            <span className="text-[10px] font-semibold text-[#9CA3B0] uppercase tracking-wider">
              {months.find(m => m.is_active)?.label ?? months[0]?.label}
            </span>
          }>
            <MonthSelector months={months} />
          </Suspense>
        )}
      </div>

      {/* Right — avatar */}
      <div
        className="shrink-0 w-8 h-8 flex items-center justify-center text-white text-[9px] font-black"
        style={{
          background: 'linear-gradient(135deg, #1A1F3A 0%, #232850 100%)',
          borderRadius: 8,
          boxShadow: '0 2px 8px rgba(26,31,58,0.25)',
        }}
      >
        VNG
      </div>
    </header>
  )
}
