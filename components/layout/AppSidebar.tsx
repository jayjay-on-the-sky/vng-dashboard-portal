// components/layout/AppSidebar.tsx
'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

const DEPTS = [
  { href: '/bie',  label: 'BIE',  group: 'CBC' },
  { href: '/pr',   label: 'PR',   group: 'CBC' },
  { href: '/cc',   label: 'CC',   group: 'CBC' },
  { href: '/eb',   label: 'EB',   group: 'CBC' },
  { href: '/cnb',  label: 'C&B',  group: 'HR' },
  { href: '/hrms', label: 'HRMS', group: 'HR' },
  { href: '/ld',   label: 'L&D',  group: 'HR' },
  { href: '/ta',   label: 'TA',   group: 'HR' },
  { href: '/hrbp', label: 'HRBP', group: 'HR' },
] as const

export default function AppSidebar() {
  const pathname = usePathname()

  return (
    <aside
      className="nb-sidebar w-52 shrink-0 flex flex-col h-screen sticky top-0 overflow-y-auto"
    >
      {/* Wordmark */}
      <div className="px-5 py-5 flex items-center gap-3" style={{ borderBottom: '1px solid rgba(20,24,33,0.08)' }}>
        {/* Gradient orange mark */}
        <div
          className="w-7 h-7 shrink-0 flex items-center justify-center text-white text-[10px] font-black"
          style={{
            background: 'linear-gradient(135deg, #F05A22 0%, #FF8C42 100%)',
            borderRadius: 8,
            boxShadow: '0 2px 8px rgba(240,90,34,0.30)',
          }}
        >
          V
        </div>
        <div>
          <p className="text-[11px] font-black uppercase tracking-[0.12em] text-[#141821] leading-none">
            VNG
          </p>
          <p className="text-[9px] font-semibold text-[#9CA3B0] leading-none mt-0.5">
            Dashboard Portal
          </p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-5 space-y-6" aria-label="Main navigation">
        {(['CBC', 'HR'] as const).map(group => (
          <div key={group}>
            <p className="px-2 mb-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-[#9CA3B0]">
              {group}
            </p>

            <div className="space-y-0.5">
              {DEPTS.filter(d => d.group === group).map(dept => {
                const isActive = pathname === dept.href || pathname.startsWith(dept.href + '/')

                return (
                  <Link
                    key={dept.href}
                    href={dept.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'flex items-center gap-2 px-3 py-2 text-[11px] font-semibold tracking-[0.04em] transition-all duration-150 rounded-lg',
                      isActive
                        ? 'text-white shadow-sm'
                        : 'text-[#6B7585] hover:text-[#141821] hover:bg-white/60'
                    )}
                    style={isActive ? {
                      background: 'linear-gradient(135deg, #F05A22 0%, #FF8C42 100%)',
                      boxShadow: '0 2px 10px rgba(240,90,34,0.25)',
                    } : undefined}
                  >
                    {dept.label}
                  </Link>
                )
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4" style={{ borderTop: '1px solid rgba(20,24,33,0.08)' }}>
        <p className="text-[9px] font-semibold text-[#9CA3B0]">
          VNG Corp · 2026
        </p>
      </div>
    </aside>
  )
}
