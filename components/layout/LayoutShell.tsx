// components/layout/LayoutShell.tsx
'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import AppSidebar from './AppSidebar'
import GlobalHeader from './GlobalHeader'
import type { Month } from '@/types/bie'

interface LayoutShellProps {
  children: React.ReactNode
  months: Month[]
}

export default function LayoutShell({ children, months }: LayoutShellProps) {
  const pathname = usePathname()
  const showSidebar = pathname === '/'

  return (
    <div className="flex h-screen overflow-hidden">
      {showSidebar && <AppSidebar />}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden text-[#1A1F3A]" style={{ background: 'linear-gradient(160deg, #F0F2F7 0%, #E8EBF2 60%, #EEF0F5 100%)' }}>
        <GlobalHeader months={months} />
        
        {/* Top action bar with Back and Input Data */}
        <div
          className="flex items-center justify-between px-6 py-3 gap-4 shrink-0"
          style={{
            background: '#FFFFFF',
            borderBottom: '1px solid rgba(20,24,33,0.08)',
          }}
        >
          {/* Back button */}
          <Link
            href="/"
            className="nb-btn text-[10px] flex items-center gap-1.5"
          >
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M6 2L3 5L6 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Back
          </Link>

          {/* Right — input data + timestamp */}
          <div className="flex items-center gap-3">
            <button className="nb-btn nb-btn-orange text-[10px]">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M5 2V8M2 5H8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              Input Data
            </button>
          </div>
        </div>

        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
