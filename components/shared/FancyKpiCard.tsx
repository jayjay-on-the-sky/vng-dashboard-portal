import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface Props {
  title: string;
  value: string;
  delta: string;
  deltaLabel: string;
  // This helps blend the cutout with whatever background it sits on
  containerBg?: string; 
}

export const FancyKpiCard: React.FC<Props> = ({
  title = "Total Profit",
  value = "$14,813.10",
  delta = "+ 1.5%",
  deltaLabel = "vs last month $12,534.00",
  containerBg = "#F4F4F0"
}) => {
  return (
    <div className="relative w-[300px] h-[160px] text-white isolate">
      {/* Background shape with cutout using SVG */}
      <svg 
        className="absolute inset-0 w-full h-full -z-10 drop-shadow-sm" 
        preserveAspectRatio="none" 
        viewBox="0 0 300 160" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <path 
          d="M0 24C0 10.7452 10.7452 0 24 0H236C249.255 0 260 10.7452 260 24V28C260 41.2548 270.745 52 284 52H288C294.627 52 300 57.3726 300 64V136C300 149.255 289.255 160 276 160H24C10.7452 160 0 149.255 0 136V24Z" 
          fill="#1E5EFA" 
        />
        {/* Subtle decorative circle overlay */}
        <circle cx="200" cy="160" r="120" fill="url(#paint0_radial)" opacity="0.4" />
        <defs>
          <radialGradient id="paint0_radial" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(200 160) rotate(90) scale(120)">
            <stop stopColor="#60A5FA" />
            <stop offset="1" stopColor="#1E5EFA" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>

      {/* Floating Action Button in the cutout */}
      <button className="absolute top-1 right-2 w-10 h-10 fill-orange rounded-full flex items-center justify-center hover:brightness-110 transition-colors shadow-sm">
        <ArrowUpRight className="w-5 h-5 text-white" />
      </button>

      {/* Content */}
      <div className="p-6 flex flex-col h-full justify-between">
        <div className="text-[13px] font-medium text-white/80 tracking-wide">
          {title}
        </div>
        
        <div className="flex flex-col gap-1.5 mt-2">
          <div className="flex items-center gap-3">
            <span className="text-3xl font-bold tracking-tight">
              {value}
            </span>
            <div className="px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <span className="text-xs font-semibold text-white">
                {delta}
              </span>
            </div>
          </div>
          
          <div className="text-[11px] text-white/60 font-medium tracking-wide">
            {deltaLabel}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FancyKpiCard;
