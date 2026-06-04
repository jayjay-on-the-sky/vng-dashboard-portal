"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TheNewUpraceBanner() {
  const [activeTab, setActiveTab] = useState<'overall' | 'partner' | 'functional'>('overall');

  return (
    <div className="mt-16 bg-[#006FFC] relative overflow-hidden flex flex-col p-6 md:p-8 pt-8 md:pt-10" style={{ borderRadius: 'var(--r-lg)' }}>
      {/* Halftone decoration at the bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-48 opacity-[0.15] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #000 2px, transparent 2.5px)', backgroundSize: '12px 12px' }}></div>

      <div className="relative z-10 flex flex-col gap-8 md:gap-12">
        {/* Header and Timeline */}
        <div className="flex flex-col xl:flex-row items-center gap-6 xl:gap-8 w-full">
          {/* Title */}
          <div className="xl:w-1/4 flex-shrink-0 w-full text-center xl:text-left">
            <h2 className="text-white text-5xl md:text-6xl leading-[1.1] font-black uppercase tracking-wider">
              THE NEW<br />UPRACE
            </h2>
          </div>

          {/* Metrics */}
          <div className="xl:w-3/4 w-full flex flex-col xl:items-end justify-center gap-2 pb-4 pt-4">
            <div className="flex flex-wrap gap-4">
              <div className="bg-white/10 rounded-xl p-4 min-w-[120px] text-center backdrop-blur-sm border border-white/20">
                <div className="text-white/80 text-xs font-bold uppercase tracking-wider mb-1">Users</div>
                <div className="text-white text-3xl font-black">13,309</div>
              </div>
              <div className="bg-white/10 rounded-xl p-4 min-w-[120px] text-center backdrop-blur-sm border border-white/20">
                <div className="text-white/80 text-xs font-bold uppercase tracking-wider mb-1">Distance (km)</div>
                <div className="text-white text-3xl font-black">387,764</div>
              </div>
              <div className="bg-white/10 rounded-xl p-4 min-w-[120px] text-center backdrop-blur-sm border border-white/20">
                <div className="text-white/80 text-xs font-bold uppercase tracking-wider mb-1">Donation</div>
                <div className="text-white text-3xl font-black">50M</div>
              </div>
              <div className="bg-white/10 rounded-xl p-4 min-w-[120px] text-center backdrop-blur-sm border border-white/20">
                <div className="text-white/80 text-xs font-bold uppercase tracking-wider mb-1">New Partners</div>
                <div className="text-white text-3xl font-black">9</div>
              </div>
            </div>
            <div className="text-white/70 text-xs font-medium pr-2">Update: May 2026</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="nb-card overflow-hidden flex flex-col md:flex-row h-[420px] relative z-10">
          {/* Left Side Tabs */}
          <div className="md:w-1/4 flex flex-row md:flex-col border-b-2 md:border-b-0 md:border-r-2 border-border bg-[var(--t-canvas)] shrink-0 overflow-y-auto">
            <button
              onClick={() => setActiveTab('overall')}
              className={`p-5 font-bold text-left border-b-2 md:border-b-0 border-border transition-all flex items-center justify-between ${activeTab === 'overall' ? 'bg-white text-[#006FFC] shadow-[inset_4px_0_0_#006FFC]' : 'hover:bg-black/5 text-[var(--t-ink-muted)]'}`}
            >
              <span>Overall</span>
            </button>
            <button
              onClick={() => setActiveTab('partner')}
              className={`p-5 font-bold text-left border-b-2 md:border-b-0 border-border transition-all flex items-center justify-between ${activeTab === 'partner' ? 'bg-white text-[#006FFC] shadow-[inset_4px_0_0_#006FFC]' : 'hover:bg-black/5 text-[var(--t-ink-muted)]'}`}
            >
              <span>Partner</span>
            </button>
            <button
              onClick={() => setActiveTab('functional')}
              className={`p-5 font-bold text-left border-b-2 md:border-b-0 border-border transition-all flex items-center justify-between ${activeTab === 'functional' ? 'bg-white text-[#006FFC] shadow-[inset_4px_0_0_#006FFC]' : 'hover:bg-black/5 text-[var(--t-ink-muted)]'}`}
            >
              <span>Functional Team update</span>
            </button>
          </div>

          {/* Right Side Content */}
          <div className="md:w-3/4 p-6 md:p-8 overflow-y-auto relative bg-white">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.15 }}
                className="h-full"
              >
                {activeTab === 'overall' && (
                  <div className="space-y-4 text-sm font-medium text-[var(--t-ink)]">
                    <p className="font-bold mb-4 text-base">The New UpRace 2026 is in active pre-launch phase finalizing event formats, building partner pipeline, and aligning all functional teams ahead of a July launch.</p>
                    <ul className="list-disc pl-5 space-y-2">
                      <li><span className="font-bold">First Return Signal UpRace × VNG Ironman Vietnam 2026</span> Virtual Race (1km & 5km): 857 participants | 282 active users (33%) | 583km completed | 200 gift recipients (71%) Newborn Vietnam Run-out booth: 300 athletes reached. Touchpoints: 3 partnerships | 5 run clubs | 3 KOL/KOC</li>
                      <li><span className="font-bold">2 Flagship Events Confirmed</span> Summer Virtual Challenge & Super Event UpRace:
                        <ul className="list-disc pl-5 mt-1 space-y-1">
                          <li>Competition format: initial ideas drafted, pending team brainstorm & feasibility review</li>
                          <li>Key milestones proposed & mapped to timeline</li>
                          <li>Ongoing alignment with Product team on feasibility & feedback</li>
                        </ul>
                      </li>
                      <li><span className="font-bold">Product:</span> Major App demo end of May | The New App launching end of July</li>
                      <li><span className="font-bold">All functional teams</span> have submitted initial proposals and are now moving into detailed execution planning</li>
                    </ul>
                  </div>
                )}

                {activeTab === 'partner' && (
                  <div className="w-full overflow-x-auto no-scrollbar">
                    <p>Supporting partners to host events on the App</p>
                    <table className="w-full text-sm text-left border-collapse">
                      <thead className="bg-black/5 text-[var(--t-ink)] font-bold border-y border-border">

                        <tr>
                          <th className="p-3">Partner</th>
                          <th className="p-3">Event name</th>
                          <th className="p-3 text-right">Total users</th>
                          <th className="p-3 text-right">Active users</th>
                          <th className="p-3 text-right">Total distance</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        <tr>
                          <td className="p-3 font-bold" rowSpan={2}>Eximbank</td>
                          <td className="p-3">EXIMBANK ONE RUN 2026 - NIỀM TIN ĐỘNG LỰC - CHINH PHỤC MỤC TIÊU (Đồng đội)</td>
                          <td className="p-3 text-right">1,119</td>
                          <td className="p-3 text-right">835</td>
                          <td className="p-3 text-right">78,616</td>
                        </tr>
                        <tr>
                          <td className="p-3">EXIMBANK ONE RUN 2026 - NIỀM TIN ĐỘNG LỰC - CHINH PHỤC MỤC TIÊU (Cá nhân)</td>
                          <td className="p-3 text-right">1,277</td>
                          <td className="p-3 text-right">821</td>
                          <td className="p-3 text-right">77,254</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-bold">ROX</td>
                          <td className="p-3">ROXMei 30 - ROX RUN</td>
                          <td className="p-3 text-right">1,906</td>
                          <td className="p-3 text-right">1703</td>
                          <td className="p-3 text-right">115,371</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-bold">Shopee</td>
                          <td className="p-3">MONEE STEP CHALLENGE 2026 - Bước càng nhiều, MOOD càng CHILL</td>
                          <td className="p-3 text-right">107</td>
                          <td className="p-3 text-right">92</td>
                          <td className="p-3 text-right">1,960</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-bold">An Phước</td>
                          <td className="p-3">AN PHƯỚC TEAM CHALLENGE 2026</td>
                          <td className="p-3 text-right">362</td>
                          <td className="p-3 text-right">165</td>
                          <td className="p-3 text-right">9,883</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-bold">Puma</td>
                          <td className="p-3">PUMA - THỬ THÁCH TRỰC TUYẾN 5KM TOO FAST CÙNG PUMA!</td>
                          <td className="p-3 text-right">2,385</td>
                          <td className="p-3 text-right">703</td>
                          <td className="p-3 text-right">41,469</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-bold">Hội Sinh viên</td>
                          <td className="p-3">NHỮNG BƯỚC CHÂN SINH VIÊN THỦ ĐÔ - LẦN THỨ I</td>
                          <td className="p-3 text-right">5,296</td>
                          <td className="p-3 text-right">2174</td>
                          <td className="p-3 text-right">62,627</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-bold">UpRace x IronMan</td>
                          <td className="p-3">UPRACE x VNG IRONMAN DANANG 2026 VIRTUAL CHALLENGE</td>
                          <td className="p-3 text-right">857</td>
                          <td className="p-3 text-right">282</td>
                          <td className="p-3 text-right">584</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                )}

                {activeTab === 'functional' && (
                  <ul className="list-none space-y-4 text-base font-medium">
                    <li className="flex gap-3 items-start"><span className="text-[var(--t-ink-muted)] leading-snug">-</span> <div className="leading-snug"><span className="text-[#006FFC] font-black">Communication:</span> Comm Proposal hoàn tất: tagline, key message, content angles theo 4 phases</div></li>
                    <li className="flex gap-3 items-start"><span className="text-[var(--t-ink-muted)] leading-snug">-</span> <div className="leading-snug"><span className="text-[#006FFC] font-black">PR:</span> Key message & target audience xác định | PR Plan đang hoàn thiện</div></li>
                    <li className="flex gap-3 items-start"><span className="text-[var(--t-ink-muted)] leading-snug">-</span> <div className="leading-snug"><span className="font-black">Community partner:</span> Tiêu chí & danh sách CPs đang hoàn thiện | Đề xuất giữ Vừ A Dính & ASVDO</div></li>
                    <li className="flex gap-3 items-start"><span className="text-[var(--t-ink-muted)] leading-snug">-</span> <div className="leading-snug"><span className="font-black">Sponsorship:</span> Hoàn tất credential & sponsor package, Follow-up Motive, COROS, Minh Long, Biti's</div></li>
                    <li className="flex gap-3 items-start"><span className="text-[var(--t-ink-muted)] leading-snug">-</span> <div className="leading-snug"><span className="text-[#006FFC] font-black">Ambassador & KOL/KOC:</span> Đề xuất danh sách Ambassador Super Event | Phối hợp KOL/KOC theo từng tệp</div></li>
                    <li className="flex gap-3 items-start"><span className="text-[var(--t-ink-muted)] leading-snug">-</span> <div className="leading-snug"><span className="text-[#006FFC] font-black">Uni Engagement:</span> Tiếp cận 2 cấp: hệ thống & trường | Ưu tiên Hội SV, Thành Đoàn, ĐH</div></li>
                    <li className="flex gap-3 items-start"><span className="text-[var(--t-ink-muted)] leading-snug">-</span> <div className="leading-snug"><span className="text-[#006FFC] font-black">Sport Engagement:</span> Club Alliance đa cấp | Offline Activations HCMC | Community engagement xuyên năm</div></li>
                    <li className="flex gap-3 items-start"><span className="text-[var(--t-ink-muted)] leading-snug">-</span> <div className="leading-snug"><span className="font-black">Creative:</span> Triển khai KV: Summer Challenge, Super Event, Race Kit & Merchandise</div></li>
                    <li className="flex gap-3 items-start"><span className="text-[var(--t-ink-muted)] leading-snug">-</span> <div className="leading-snug"><span className="font-black">UpRace Day 2026:</span> Kế hoạch triển khai</div></li>
                  </ul>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
