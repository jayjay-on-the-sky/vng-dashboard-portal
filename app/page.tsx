'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowRight, Sparkles, Shield, Compass, FileText, Palette, Users, BarChart3, Database, BriefcaseBusiness } from 'lucide-react'

const PORTALS = [
  {
    group: 'CBC (Creative, Brand & Communications)',
    description: 'Corporate campaign metrics, employer branding tracking, and public relations analysis.',
    items: [
      {
        href: '/bie',
        title: 'BIE Dashboard',
        desc: 'Business Intelligence & Experience tracking, surveys, and digital core performance.',
        icon: BarChart3,
        color: 'from-orange-500/20 to-amber-500/20 text-orange-600',
        badge: 'Core Analytics'
      },
      {
        href: '/cc',
        title: 'CC Dashboard',
        desc: 'Creative & Content metrics, content lifecycle, and design production analytics.',
        icon: Palette,
        color: 'from-pink-500/20 to-purple-500/20 text-pink-600',
        badge: 'Production'
      },
      {
        href: '/eb',
        title: 'EB Dashboard',
        desc: 'Employer Brand performance, channel matrices, and high-fidelity project trackers.',
        icon: Sparkles,
        color: 'from-orange-600/25 to-coral-500/20 text-[#F05A22]',
        badge: 'Brand Equity'
      },
      {
        href: '/pr',
        title: 'PR Dashboard',
        desc: 'Public Relations tracking, external campaigns, and media visibility index.',
        icon: Compass,
        color: 'from-blue-500/20 to-indigo-500/20 text-blue-600',
        badge: 'External Media'
      }
    ]
  },
  {
    group: 'HR (Human Resources)',
    description: 'Workforce analytics, headcount trends, talent pipeline size, and compensation metrics.',
    items: [
      {
        href: '/cnb',
        title: 'C&B Dashboard',
        desc: 'Compensation & Benefits planning, salary band compliance, and benefit metrics.',
        icon: Shield,
        color: 'from-emerald-500/20 to-teal-500/20 text-emerald-600',
        badge: 'Governance'
      },
      {
        href: '/hrbp',
        title: 'HRBP & L&D Dashboard',
        desc: 'Workforce overview, attrition analysis, business partner programs, and learning tracks.',
        icon: BriefcaseBusiness,
        color: 'from-amber-500/20 to-orange-500/20 text-[#DA6807]',
        badge: 'Partnership & Capability'
      },
      {
        href: '/hrms',
        title: 'HRGS Dashboard',
        desc: 'HR General Services — operations, systems, helpdesk, and workforce governance.',
        icon: Database,
        color: 'from-violet-500/20 to-purple-500/20 text-violet-600',
        badge: 'General Services'
      },
      {
        href: '/ta',
        title: 'TA Dashboard',
        desc: 'Talent Acquisition funnel, source efficiency matrices, and recruitment velocity.',
        icon: Users,
        color: 'from-rose-500/20 to-red-500/20 text-rose-600',
        badge: 'Recruitment'
      }
    ]
  }
]

export default function RootPage() {
  return (
    <div className="fill-canvas min-h-full py-10 px-6 sm:px-10 animate-fadeIn">
      <div className="max-w-6xl mx-auto space-y-12">

        {/* Hero Section */}
        <div className="relative overflow-hidden nb-card p-8 sm:p-12 elev-3 text-white" style={{ background: 'var(--g-navy)' }}>
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#F05A22]/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange-500/5 rounded-full blur-3xl -ml-40 -mb-40"></div>

          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold bg-[#F05A22]/20 border border-[#F05A22]/30 text-[#FF8A50] rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              Corporate Dashboard Portal
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              VNG HR &amp; CBC <br className="sm:hidden" /> Performance Hub
            </h1>
            <p className="text-sm sm:text-base text-white/60 font-medium leading-relaxed">
              Secure gateway to individual team analytics, talent performance, strategic planning, and branding communications matrices. Please select your dedicated department dashboard below.
            </p>
          </div>
        </div>

        {/* Dashboard Categories */}
        <div className="space-y-10">
          {PORTALS.map((section, sIdx) => (
            <div key={sIdx} className="space-y-6">
              <div className="border-b border-[var(--t-border)] pb-3">
                <h2 className="nb-label flex items-center gap-2">
                  <span className="inline-block w-1.5 h-5 bg-[#F05A22] rounded-md"></span>
                  {section.group}
                </h2>
                <p className="text-xs text-[var(--t-ink-muted)] font-semibold mt-1">
                  {section.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {section.items.map((item, iIdx) => {
                  const Icon = item.icon
                  return (
                    <Link
                      key={iIdx}
                      href={item.href}
                      className="group relative flex flex-col justify-between nb-card p-5 transition-all duration-300 hover:shadow-md hover:-translate-y-1 hover:border-[#F05A22]/40"
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className={`p-2.5 rounded-xl bg-gradient-to-br ${item.color}`}>
                            <Icon className="w-5 h-5" />
                          </div>
                        </div>
                        <div className="space-y-1.5">
                          <h3 className="font-extrabold text-sm text-[var(--t-ink)] group-hover:text-[var(--t-orange)] transition-colors">
                            {item.title}
                          </h3>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 text-[11px] font-black text-[#F05A22] uppercase tracking-wider pt-5 mt-4 border-t border-[var(--t-border-soft)] group-hover:gap-2 transition-all">
                        <span>Access Dashboard</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}
