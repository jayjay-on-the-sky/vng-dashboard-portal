'use client';

import React, { useState } from 'react';

// Design Token Interfaces for VNG Team Archetypes
interface TeamTab {
  id: string;
  name: string;
  description: string;
  // Soft, milky background used for the active state of this specific tab
  activeBg: string; 
  // Crisp accent border/text color to match product identity
  accentColor: string; 
}

export const DashboardHeader: React.FC = () => {
  // Mock data representing your 9 team reports mapped to VNG ecosystem styling
  const teams: TeamTab[] = [
    { id: 'zalo', name: 'Zalo Core', description: 'Communication metrics, user retention, and platform performance analytics.', activeBg: 'bg-[#F0F5FF]', accentColor: 'text-[#0068FF] border-[#0068FF]' },
    { id: 'cloud', name: 'VNG Cloud', description: 'Infrastructure health, server allocation, and enterprise client distributions.', activeBg: 'bg-[#F2F4F9]', accentColor: 'text-[#374EA2] border-[#374EA2]' },
    { id: 'games', name: 'VNG Games', description: 'Player lifetime value, title performance matrix, and global publishing reach.', activeBg: 'bg-[#FFFDF2]', accentColor: 'text-[#E6B800] border-[#E6B800]' },
    { id: 'zalopay', name: 'ZaloPay', description: 'Transaction volume tracking, merchant integrations, and financial compliance metrics.', activeBg: 'bg-[#F0FBF6]', accentColor: 'text-[#03CA77] border-[#03CA77]' },
    { id: 'bie', name: 'BIE Team', description: 'Business Intelligence and ecosystem data aggregation workflows.', activeBg: 'bg-[#FDFBF9]', accentColor: 'text-[#F05A22] border-[#F05A22]' },
    { id: 'gssea', name: 'GSSEA', description: 'Global Studio Southeast Asia regional operations and local market performance.', activeBg: 'bg-[#F4F5F7]', accentColor: 'text-[#1A1F2C] border-[#1A1F2C]' },
    { id: 'campus', name: 'Campus Ops', description: 'VNG Campus workspace efficiency, physical assets, and internal hub logistics.', activeBg: 'bg-[#F2F4F9]', accentColor: 'text-[#374EA2] border-[#374EA2]' },
    { id: 'brand', name: 'Brand Comms', description: 'Corporate messaging performance, media tracking, and campaign ROI analyses.', activeBg: 'bg-[#FFFDF2]', accentColor: 'text-[#E6B800] border-[#E6B800]' },
    { id: 'talent', name: 'Talent Acquisition', description: 'Recruitment pipelines, VNG Career Tour milestones, and organizational growth.', activeBg: 'bg-[#F0FBF6]', accentColor: 'text-[#03CA77] border-[#03CA77]' },
  ];

  const [activeTab, setActiveTab] = useState<string>('bie'); // Defaulting to bie for current context
  const currentTeam = teams.find(t => t.id === activeTab) || teams[0];

  return (
    <div className="w-full bg-[#FCFAF7] font-sans antialiased selection:bg-[#F05A22]/10 selection:text-[#F05A22]">
      
      {/* 1. ARCHITECTURAL NAVIGATION TABS (Folder Look) */}
      <div className="flex flex-wrap items-end border-b border-[#E2E4E9] px-6 pt-4 gap-x-1 bg-[#F4F5F7]">
        {teams.map((team) => {
          const isActive = activeTab === team.id;
          return (
            <button
              key={team.id}
              onClick={() => setActiveTab(team.id)}
              className={`
                relative px-5 py-2.5 text-xs font-semibold tracking-wider uppercase transition-all duration-300 rounded-t-lg border-t border-x -mb-[1px]
                ${isActive 
                  ? `${team.activeBg} text-[#1A1F2C] border-[#E2E4E9] font-bold shadow-sm` 
                  : 'bg-transparent text-[#64748B] border-transparent hover:text-[#1A1F2C] hover:bg-[#E2E4E9]/40'
                }
              `}
              style={{ fontSize: '11px' }}
            >
              {team.name}
              
              {/* Micro-dosed VNG Orange accent line for the active tab */}
              {isActive && (
                <span className="absolute top-0 left-0 right-0 h-[2.5px] bg-[#F05A22] rounded-t-lg animate-fade-in" />
              )}
            </button>
          );
        })}
      </div>

      {/* 2. STANDALONE EDITORIAL HEADER SECTION */}
      <div className={`transition-all duration-500 ease-in-out border-b border-[#E2E4E9] p-8 md:p-12 ${currentTeam.activeBg}`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-baseline md:justify-between gap-4">
          
          {/* Typography Hierarchy: Massive Title vs Fine-Line Label */}
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-3">
              <span className={`text-[10px] uppercase tracking-[0.2em] font-bold px-2 py-0.5 rounded border ${currentTeam.accentColor}`}>
                Report Unit
              </span>
              <span className="text-[11px] text-[#64748B] tracking-wider font-medium">
                VNG Corporate Dashboard Suite
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[var(--t-orange)]">
              {currentTeam.name}
            </h1>
            
            <p className="text-sm md:text-base text-[#475569] font-normal leading-relaxed pt-1">
              {currentTeam.description}
            </p>
          </div>

          {/* Clean Secondary Metric Box inside Header */}
          <div className="border border-[#E2E4E9] bg-white p-4 rounded min-w-[200px] shadow-sm self-start md:self-auto">
            <p className="text-[10px] uppercase tracking-wider text-[#64748B] font-medium">Data Status</p>
            <div className="flex items-center gap-2 mt-1">
              <span className="h-2 w-2 rounded-full bg-[#03CA77] animate-pulse" />
              <span className="text-sm font-bold text-[#1A1F2C]">Live & Synchronized</span>
            </div>
            <p className="text-[11px] text-[#94A3B8] mt-1">Updated just now</p>
          </div>

        </div>
      </div>

    </div>
  );
};

export default DashboardHeader;
