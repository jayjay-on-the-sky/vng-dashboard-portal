"use client";

import React from 'react';
import { Lightbulb, Building2, Users, UserPlus, FileBarChart, PieChart } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HrbpWorkforce() {
  return (
    <section className="nb-section fill-canvas">
      <div className="container mx-auto px-4 md:px-6">

        <div className="mb-10 flex flex-col gap-2">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--t-orange)]">A2 · Workforce Overview</p>
          <h2 className="text-5xl md:text-6xl lg:text-[4.5rem] font-black uppercase tracking-tight border-none mb-4 text-[var(--t-orange)]">
            Insights &amp; Analysis
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            <div className="lg:col-span-2 space-y-6">

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                <div className="nb-card p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Building2 className="w-4 h-4" style={{ color: '#3D1A5C' }} />
                    <h3 className="text-[13px] font-bold text-[var(--t-ink)]">Employees by Department</h3>
                  </div>
                  <div className="text-[11px] text-[var(--t-ink-muted)] mb-6 font-medium">All Depts · 398 employees</div>

                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-[11px] font-bold text-[var(--t-ink)] mb-1">
                        <span>FA (Finance)</span>
                        <span>82 (21%)</span>
                      </div>
                      <div className="w-full bg-[var(--t-canvas)] rounded-full h-2">
                        <div className="h-2 rounded-full" style={{ width: '21%', background: 'linear-gradient(90deg, #3D1A5C, #5E2A8C)', transition: 'width 1s cubic-bezier(0.4, 0, 0.2, 1) 0.3s' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-[11px] font-bold text-[var(--t-ink)] mb-1">
                        <span>ISO</span>
                        <span>66 (17%)</span>
                      </div>
                      <div className="w-full bg-[var(--t-canvas)] rounded-full h-2">
                        <div className="h-2 rounded-full" style={{ width: '17%', background: 'linear-gradient(90deg, #3D1A5C, #5E2A8C)', transition: 'width 1s cubic-bezier(0.4, 0, 0.2, 1) 0.4s' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-[11px] font-bold text-[var(--t-ink)] mb-1">
                        <span>IT &amp; AF (Combined)</span>
                        <span>72 (18%)</span>
                      </div>
                      <div className="w-full bg-[var(--t-canvas)] rounded-full h-2">
                        <div className="h-2 rounded-full" style={{ width: '18%', background: 'linear-gradient(90deg, #3D1A5C, #5E2A8C)', transition: 'width 1s cubic-bezier(0.4, 0, 0.2, 1) 0.5s' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-[11px] font-bold text-[var(--t-ink)] mb-1">
                        <span>Other Depts (14)</span>
                        <span>178 (44%)</span>
                      </div>
                      <div className="w-full bg-[var(--t-canvas)] rounded-full h-2">
                        <div className="bg-[#0270AE] h-2 rounded-full" style={{ width: '44%', transition: 'width 1s cubic-bezier(0.4, 0, 0.2, 1) 0.6s' }}></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="nb-card p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <PieChart className="w-4 h-4 text-[#0270AE]" />
                    <h3 className="text-[13px] font-bold text-[var(--t-ink)]">Tech vs Non-Tech</h3>
                  </div>
                  <div className="text-[11px] text-[var(--t-ink-muted)] mb-6 font-medium">Headcount Distribution</div>

                  <div className="flex items-end gap-6 h-[100px] mt-4 mb-4">
                    <div className="flex-1 flex flex-col items-center gap-2">
                      <div className="w-full bg-[#0270AE] rounded-t-lg relative group" style={{ height: '45%', transition: 'height 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.1s' }}>
                        <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[11px] font-bold text-[var(--t-ink)]">180</span>
                      </div>
                      <span className="text-[11px] font-bold text-[var(--t-ink-muted)] uppercase">Tech</span>
                    </div>
                    <div className="flex-1 flex flex-col items-center gap-2">
                      <div className="w-full rounded-t-lg relative group" style={{ height: '55%', background: 'linear-gradient(180deg, #3D1A5C, #5E2A8C)', transition: 'height 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.2s' }}>
                        <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[11px] font-bold text-[var(--t-ink)]">218</span>
                      </div>
                      <span className="text-[11px] font-bold text-[var(--t-ink-muted)] uppercase">Non-Tech</span>
                    </div>
                  </div>
                  <div className="text-[11px] text-center text-[var(--t-ink-muted)] mt-2 font-medium">
                    Tech (45%) vs Non-Tech (55%)
                  </div>
                </div>

              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                <div className="nb-card p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <FileBarChart className="w-4 h-4 text-[#34C759]" />
                    <h3 className="text-[13px] font-bold text-[var(--t-ink)]">Employees by Level Group</h3>
                  </div>
                  <div className="text-[11px] text-[var(--t-ink-muted)] mb-6 font-medium">Ordered L4 → L1 → Collabs</div>
                  <p className="text-[12.5px] text-[var(--t-ink-muted)] leading-relaxed font-medium">
                    L1–L2 dominate across most departments as the majority level group. INP has the highest L4 count (<strong className="text-[var(--t-ink)]">7 ppl, 28%</strong>) making it the most senior-heavy dept.
                  </p>
                </div>

                <div className="nb-card p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <UserPlus className="w-4 h-4 text-[#e03b3b]" />
                    <h3 className="text-[13px] font-bold text-[var(--t-ink)]">Seniority &amp; Tenure Risk</h3>
                  </div>
                  <div className="text-[11px] text-[var(--t-ink-muted)] mb-6 font-medium">Grouped by years of service</div>
                  <p className="text-[12.5px] text-[var(--t-ink-muted)] leading-relaxed font-medium">
                    The <strong className="text-[#e03b3b]">1–3 yr tenure band</strong> represents the highest retention risk across all groups. PTLab consists entirely of members under 1 year.
                  </p>
                </div>

              </div>
            </div>

            <div className="p-8 text-white relative overflow-hidden shadow-lg" style={{ background: 'linear-gradient(135deg, #3D1A5C, #5E2A8C)', borderRadius: 'var(--r-md)' }}>
              <div className="absolute -top-4 -right-4 text-[90px] opacity-[0.08] transform rotate-12">💡</div>

              <div className="flex items-center gap-2 mb-6">
                <Lightbulb className="w-5 h-5 text-white/90" />
                <h3 className="text-[13px] font-bold uppercase tracking-[1.5px] text-white/90">A2 · Key Insights</h3>
              </div>

              <div className="mb-4">
                <span className="bg-white/25 text-white text-[10.5px] font-extrabold uppercase tracking-[0.8px] px-3 py-1 rounded-full">
                  🌐 All Depts
                </span>
              </div>

              <ul className="space-y-4 text-[12.5px] leading-[1.7] text-white/90 font-medium">
                <li className="flex items-start gap-2">
                  <span className="text-white/60 mt-0.5">•</span>
                  <span>Total: <strong className="text-white">398</strong> employees across 18 depts.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-white/60 mt-0.5">•</span>
                  <span>FA is the largest dept at <strong className="text-white">82 employees (21%)</strong> of total headcount.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-white/60 mt-0.5">•</span>
                  <span>L1–L2 dominate across most departments as the majority level group.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-white/60 mt-0.5">•</span>
                  <span><strong className="text-white">1–3 yr tenure band</strong> represents the highest retention risk across all groups.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-white/60 mt-0.5">•</span>
                  <span>INP has the highest L4 count (<strong className="text-white">7 ppl, 28%</strong>) — most senior-heavy dept.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-white/60 mt-0.5">•</span>
                  <span>CBC and HR stable at 35 each; PTLab all under 1 yr — newly formed team.</span>
                </li>
              </ul>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
