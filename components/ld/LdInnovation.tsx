import React from 'react';
import { Sparkles, Bot, Code } from 'lucide-react';

export default function LdInnovation() {
  return (
    <section className="nb-section fill-canvas">
      <div className="container mx-auto px-4 md:px-6">

        <div className="mb-10 flex flex-col gap-2">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#B45309]">D · Innovation &amp; AI</p>
          <h2 className="text-5xl md:text-6xl lg:text-[4.5rem] font-black uppercase tracking-tight border-none mb-4 text-[var(--t-orange)]">
            Research &amp; Prototypes
          </h2>
        </div>

        <div className="fill-navy p-8 md:p-12 text-white relative overflow-hidden elev-navy">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-white/5 rounded-full blur-[80px] translate-y-1/3 -translate-x-1/4"></div>

          <div className="relative z-10 flex flex-col items-center text-center max-w-2xl mx-auto">
            <div className="w-20 h-20 bg-white/10 backdrop-blur-md r-md flex items-center justify-center mb-6 border border-white/20 shadow-inner">
              <Sparkles className="w-10 h-10 text-white/70" />
            </div>

            <h2 className="text-5xl md:text-6xl lg:text-[4.5rem] font-black uppercase tracking-tight border-none mb-4 text-[var(--t-orange)]">AI & Innovation Hub</h2>
            <p className="text-white/70 text-lg mb-8 font-medium leading-relaxed">
              We are currently researching and prototyping new AI-driven learning tools to accelerate employee onboarding and personalized skill development.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 r-md p-5 flex items-start gap-4 text-left hover:bg-white/10 transition-colors cursor-pointer">
                <Bot className="w-6 h-6 text-white/70 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-white mb-1">AI Coaching Assistant</h4>
                  <p className="text-sm text-white/50 font-medium">Coming Q3 2026</p>
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-sm border border-white/10 r-md p-5 flex items-start gap-4 text-left hover:bg-white/10 transition-colors cursor-pointer">
                <Code className="w-6 h-6 text-white/70 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-white mb-1">Automated Content Gen</h4>
                  <p className="text-sm text-white/50 font-medium">In Beta Testing</p>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
