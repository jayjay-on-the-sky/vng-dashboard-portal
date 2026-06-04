"use client";

import { section } from 'framer-motion/client';
import React, { useState } from 'react';

const SOCIAL_CHANNELS = [
  { name: 'Facebook VNG', followers: '171,936', newFlw: '+22', reach: '159,927', er: '15.75%', highlights: 'IRONMAN series drove strong engagement; Ads broadened reach to non-followers' },
  { name: 'LinkedIn VNG', followers: '281,870', newFlw: '+7,773', reach: '106,031 impr', er: '14.97%', highlights: 'IRONMAN + Deputy PM welcome post — highest engagement of 12 posts' },
  { name: 'Facebook LAV', followers: '79,018', newFlw: '+1,043', reach: '117,678', er: '22.12%', highlights: 'IRONMAN + GIP series strong; highest ER in external portfolio' },
  { name: 'TikTok LAV', followers: '46,200', newFlw: '+337', reach: '369,129', er: '4.33%', highlights: 'TikTok Ads launched; graphic career content needs improvement' },
  { name: 'Instagram LAV', followers: '6,589', newFlw: '−31', reach: '11,076', er: '3.63%', highlights: 'Consistent Reels maintained stability; algorithm filtering challenged growth' },
  { name: 'YouTube LAV', followers: '4,922', newFlw: '+9', reach: '21,165', er: '0.86%', highlights: 'Shorts helped retain subscribers; limited new growth contribution' },
  { name: 'FB VNG Recruitment', followers: '63,374', newFlw: '+959', reach: '109,582', er: '12.77%', highlights: 'Job Board Intern/Fresher posts drove strong follower conversion' },
];

const SOCIAL_POSTS = [
  { title: 'Welcome Deputy PM Hồ Quốc Dũng to VNG Campus', channel: 'VNG Facebook & LinkedIn', metrics: 'Reach: 25,295 | Eng: 14,150 | ER: 53.82%' },
  { title: 'VNG "Ironmen" conquered IRONMAN 70.3 & 140.6', channel: 'Life at VNG Facebook', metrics: 'Reach: 10,646 | Eng: 5,219 | ER: 49.02%' },
  { title: 'Sếp vs Nhân viên nổi loạn', channel: 'Life at VNG TikTok', metrics: 'Reach: 2,593 | Eng: 159 | ER: 6.13%' },
  { title: 'Welcome 100+ global talents to VNG Campus', channel: 'Life at VNG Facebook', metrics: 'Reach: 5,170 | Eng: 1,289 | ER: 24.93%' },
  { title: 'Job Board for Intern & Fresher', channel: 'VNG Recruitment Facebook', metrics: 'Reach: 59,856 | Eng: 9,155 | ER: 15.3%' },
];

const INTERNAL_CHANNELS = [
  { name: 'Email Start', contents: '2 contents · 193 sent', reach: '11 engagements', highlights: 'Effective starter onboarding; benefit comms extended across team group mails', kpi: '20%' },
  { name: 'VNG OA (Zalo)', contents: '6 posts (2 long-form)', reach: '705 views', highlights: 'Diverse content formats enhanced information accessibility and engagement', kpi: '30%' },
  { name: 'TV Screen', contents: '43 TVCs (11 Welcome)', reach: '~27,000 reach', highlights: '28 BU/Dept support TVCs; shifted toward employee-centric content', kpi: '36%' },
  { name: 'VNG Monday Buzz', contents: '1 issue · 11 articles', reach: '3,618 reach, 91% open', highlights: 'Post-holiday issue on corp-wide projects; strong 91% open rate sustained', kpi: '40%' },
  { name: 'myVNG', contents: '15 contents (5 proactive)', reach: '3,251 views, 83.99% ER', highlights: 'New UI + AI Agent launched. Highest ER IC channel. Layout optimized.', kpi: '53.89%' },
];

const INTERNAL_POSTS = [
  { title: 'VNG Monday Buzz No. 73', channel: 'VNG Monday Buzz', metrics: 'Reach: 3,658 | Open rate: 90% | ER: 12%' },
  { title: 'VNG Matchmaker 2026 — New ranking points system', channel: 'VNG OA (Zalo)', metrics: 'Reach: 3,684 | Eng: 254 | ER: 7%' },
  { title: 'New coffee machine for BO Team', channel: 'Start Email', metrics: 'Reach: 185 | Reactions: 12 | ER: 6.5%' },
  { title: 'VNGGames at Vietnam GameVerse 2026 recap', channel: 'TV Screens · VNG Campus', metrics: 'Proactive recap of VNGGames achievements at Vietnam GameVerse 2026' },
  { title: 'VNG IRONMAN 2026 — Starters at Finish Line', channel: 'TV Screens · VNG Campus', metrics: 'Amplifying resilient Starters embracing challenges at IRONMAN finish line' },
];

type TabType = 'social_channels' | 'social_posts' | 'internal_channels' | 'internal_posts';

export default function EbChannelPerformance() {
  const [activeTab, setActiveTab] = useState<TabType>('social_channels');

  return (
    <section className="nb-section fill-canvas border-b-2 border-border">
      <div className="container mx-auto px-4 md:px-6">

        {/* Section Header */}
        <div className="mb-10">
          <h2 className="text-[4.5rem] leading-[0.95] font-black uppercase tracking-tight text-[var(--t-orange)]">
            Channel<br />Performance
          </h2>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => setActiveTab('social_channels')}
            className={activeTab === 'social_channels' ? 'nb-btn-orange' : 'nb-btn'}
          >
            Social Channels
          </button>
          <button
            onClick={() => setActiveTab('social_posts')}
            className={activeTab === 'social_posts' ? 'nb-btn-orange' : 'nb-btn'}
          >
            Top Social Posts
          </button>
          <button
            onClick={() => setActiveTab('internal_channels')}
            className={activeTab === 'internal_channels' ? 'nb-btn-orange' : 'nb-btn'}
          >
            Internal Channels
          </button>
          <button
            onClick={() => setActiveTab('internal_posts')}
            className={activeTab === 'internal_posts' ? 'nb-btn-orange' : 'nb-btn'}
          >
            Top Internal Posts
          </button>
        </div>

      {/* Tab Content Area */}
      <div className="nb-card bg-white p-6 md:p-8 min-h-[400px]">

        {/* SOCIAL CHANNELS TAB */}
        {activeTab === 'social_channels' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
              <h3 className="text-2xl">Social Media Performance</h3>
              <div className="text-sm font-bold bg-[var(--t-warm-tint-2)] text-[var(--t-orange)] px-4 py-2 border border-[rgba(20,24,33,0.10)]">
                653,909 followers · 1M+ reach · 10.63% avg AER
              </div>
            </div>
            <div className="w-full overflow-x-auto nb-card bg-white">
              <table className="w-full text-left border-collapse min-w-[800px]">
                <thead>
                  <tr className="bg-[#F0F2F7] border-b border-[rgba(20,24,33,0.08)]">
                    <th className="p-4 border-r border-[rgba(20,24,33,0.08)] font-black uppercase tracking-wider">Channel</th>
                    <th className="p-4 border-r border-[rgba(20,24,33,0.08)] font-black uppercase tracking-wider">Followers</th>
                    <th className="p-4 border-r border-[rgba(20,24,33,0.08)] font-black uppercase tracking-wider">Reach / Impr</th>
                    <th className="p-4 border-r border-[rgba(20,24,33,0.08)] font-black uppercase tracking-wider">ER</th>
                    <th className="p-4 font-black uppercase tracking-wider w-1/3">Key Highlights</th>
                  </tr>
                </thead>
                <tbody>
                  {SOCIAL_CHANNELS.map((row, idx) => (
                    <tr key={idx} className="border-b border-[rgba(20,24,33,0.08)] last:border-b-0 hover:bg-[var(--t-warm-tint-2)] transition-colors">
                      <td className="p-4 border-r border-[rgba(20,24,33,0.08)] font-black text-[var(--t-orange)]">{row.name}</td>
                      <td className="p-4 border-r border-[rgba(20,24,33,0.08)] font-medium">
                        <div>{row.followers}</div>
                        <div className={`text-xs font-bold ${row.newFlw.includes('+') ? 'text-[var(--t-ink-muted)]' : 'text-[var(--t-ink-muted)]'}`}>{row.newFlw} new</div>
                      </td>
                      <td className="p-4 border-r border-[rgba(20,24,33,0.08)] font-medium">{row.reach}</td>
                      <td className="p-4 border-r border-[rgba(20,24,33,0.08)] font-black text-[var(--t-ink)]">{row.er}</td>
                      <td className="p-4 text-sm font-medium leading-relaxed">{row.highlights}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* SOCIAL POSTS TAB */}
        {activeTab === 'social_posts' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h3 className="text-2xl mb-6">Top 5 Social Content Highlights</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SOCIAL_POSTS.map((post, idx) => (
                <div key={idx} className="nb-card bg-[var(--t-surface)] p-6 flex flex-col justify-between hover:bg-[var(--t-warm-tint-2)] hover:-translate-y-1 hover:shadow-lg hover:border-[var(--t-orange)] transition-all duration-300 cursor-pointer group">
                  <div>
                    <div className="text-sm font-bold text-[var(--t-orange)] mb-2">{post.channel}</div>
                    <h4 className="text-xl font-black mb-4 group-hover:underline">{post.title}</h4>
                  </div>
                  <div className="nb-card bg-white p-3 text-sm font-bold">
                    {post.metrics}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* INTERNAL CHANNELS TAB */}
        {activeTab === 'internal_channels' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
              <h3 className="text-2xl">Internal Communications Performance</h3>
              <div
                className="text-sm font-bold px-4 py-2 border border-[rgba(20,24,33,0.10)]"
                style={{ background: 'rgba(16,185,129,0.10)', color: '#065F46' }}
              >
                68 contents · 34,266 total reach
              </div>
            </div>
            <div className="w-full overflow-x-auto nb-card bg-white">
              <table className="w-full text-left border-collapse min-w-[800px]">
                <thead>
                  <tr className="bg-[#F0F2F7] border-b border-[rgba(20,24,33,0.08)]">
                    <th className="p-4 border-r border-[rgba(20,24,33,0.08)] font-black uppercase tracking-wider">Channel</th>
                    <th className="p-4 border-r border-[rgba(20,24,33,0.08)] font-black uppercase tracking-wider">Contents</th>
                    <th className="p-4 border-r border-[rgba(20,24,33,0.08)] font-black uppercase tracking-wider">Reach / Views</th>
                    <th className="p-4 border-r border-[rgba(20,24,33,0.08)] font-black uppercase tracking-wider w-1/3">Key Highlights</th>
                    <th className="p-4 font-black uppercase tracking-wider">KPI %</th>
                  </tr>
                </thead>
                <tbody>
                  {INTERNAL_CHANNELS.map((row, idx) => (
                    <tr key={idx} className="border-b border-[rgba(20,24,33,0.08)] last:border-b-0 hover:bg-[#F0F2F7] transition-colors">
                      <td className="p-4 border-r border-[rgba(20,24,33,0.08)] font-black text-[var(--t-ink)]">{row.name}</td>
                      <td className="p-4 border-r border-[rgba(20,24,33,0.08)] font-medium">{row.contents}</td>
                      <td className="p-4 border-r border-[rgba(20,24,33,0.08)] font-medium">{row.reach}</td>
                      <td className="p-4 border-r border-[rgba(20,24,33,0.08)] text-sm font-medium leading-relaxed">{row.highlights}</td>
                      <td className="p-4 font-black text-[var(--t-ink-muted)]">{row.kpi}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* INTERNAL POSTS TAB */}
        {activeTab === 'internal_posts' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h3 className="text-2xl mb-6">Top 5 Internal Content Highlights</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {INTERNAL_POSTS.map((post, idx) => (
                <div key={idx} className="nb-card bg-[var(--t-surface)] p-6 flex flex-col justify-between hover:bg-[#F0F2F7] hover:-translate-y-1 hover:shadow-lg hover:border-[var(--t-orange)] transition-all duration-300 cursor-pointer group">
                  <div>
                    <div className="text-sm font-bold text-[var(--t-ink-muted)] mb-2">{post.channel}</div>
                    <h4 className="text-xl font-black mb-4 group-hover:underline">{post.title}</h4>
                  </div>
                  <div className="nb-card bg-white p-3 text-sm font-bold">
                    {post.metrics}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
      </div>
    </section>
  );
}
