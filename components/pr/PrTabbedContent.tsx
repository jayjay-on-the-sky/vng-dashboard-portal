"use client";

import React, { useState } from 'react';
import PrOperationalMetrics from './PrOperationalMetrics';
import PrKeyAchievement from './PrKeyAchievement';
import PrKeyHighlights from './PrKeyHighlights';
import PrAppendix from './PrAppendix';
import PrPerformance from './PrPerformance';

export default function PrTabbedContent() {
  const [activeTab, setActiveTab] = useState<'overview' | 'performance'>('overview');

  return (
    <div className="flex flex-col w-full">
      {/* Tab Navigation */}
      <div className="w-full bg-[var(--t-canvas)] border-t border-b border-[rgba(20,24,33,0.08)]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex gap-1 h-12 items-end">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-8 py-3 text-xs font-bold uppercase tracking-widest transition-colors border border-b-0 rounded-t-lg
                ${activeTab === 'overview'
                  ? 'bg-[var(--t-canvas)] text-[var(--t-orange)] border-[rgba(20,24,33,0.10)] translate-y-[2px]'
                  : 'bg-[var(--t-canvas)] text-[var(--t-ink-muted)] border-transparent hover:text-[var(--t-ink)]'
                }
              `}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('performance')}
              className={`px-8 py-3 text-xs font-bold uppercase tracking-widest transition-colors border border-b-0 rounded-t-lg
                ${activeTab === 'performance'
                  ? 'bg-[var(--t-canvas)] text-[var(--t-orange)] border-[rgba(20,24,33,0.10)] translate-y-[2px]'
                  : 'bg-[var(--t-canvas)] text-[var(--t-ink-muted)] border-transparent hover:text-[var(--t-ink)]'
                }
              `}
            >
              PR Performance
            </button>
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="w-full bg-[var(--t-canvas)] relative z-30">
        {activeTab === 'overview' && (
          <div className="flex flex-col animate-in fade-in duration-500">
            <PrOperationalMetrics />
            <PrKeyAchievement />
            <PrKeyHighlights />
            <PrAppendix />
          </div>
        )}

        {activeTab === 'performance' && (
          <div className="flex flex-col animate-in fade-in duration-500">
            <PrPerformance />
          </div>
        )}
      </div>
    </div>
  );
}
