"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function HrbpLdTabs() {
  const pathname = usePathname();
  
  return (
    <div className="w-full bg-[#f8f9fa] border-b-4 border-black flex items-end justify-center pt-8 px-6 gap-4 relative z-10">
      <Link 
        href="/hrbp" 
        className={`px-10 py-3 text-xl font-black border-4 border-b-0 rounded-t-2xl transition-all uppercase tracking-widest relative translate-y-[4px] ${
          pathname === '/hrbp' 
            ? 'bg-[#F05A22] text-white border-black z-10 pb-4' 
            : 'bg-white text-black border-black hover:bg-[var(--t-canvas)] z-0'
        }`}
      >
        HRBP
      </Link>
      <Link 
        href="/ld" 
        className={`px-10 py-3 text-xl font-black border-4 border-b-0 rounded-t-2xl transition-all uppercase tracking-widest relative translate-y-[4px] ${
          pathname === '/ld' 
            ? 'bg-[#F05A22] text-white border-black z-10 pb-4' 
            : 'bg-white text-black border-black hover:bg-[var(--t-canvas)] z-0'
        }`}
      >
        L&D
      </Link>
    </div>
  );
}
