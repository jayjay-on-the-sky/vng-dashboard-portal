"use client";

import React, { useRef, useEffect } from 'react';

const INNOVATION_PROJECTS = [
  {
    name: 'VNG Orientation',
    description: 'Building a slide deck platform of orientation presentation information online with interactions.',
    tags: ['Platform', 'Interactive', 'Deck'],
    image: '/images/bie/orientation.png'
  },
  {
    name: 'Press & Media Listening Tool',
    description: 'Tool Crawling articles for PR to create Report and monitor brand health on Media Channels.',
    tags: ['Crawler', 'PR', 'Analytics'],
    image: '/images/bie/social-listening.png'
  },
  {
    name: 'Master Dashboard',
    description: 'The master portal for 8 functional team with consistent design.',
    tags: ['Portal', 'UI/UX', 'System'],
    image: '/images/bie/master-dashboard.png'
  },
  {
    name: 'VNG Merchandise',
    description: 'A landing page for better presentation of the stock merchandise.',
    tags: ['Landing Page', 'E-commerce'],
    image: '/images/bie/merchandise.png'
  },
  {
    name: 'Raw Moderator',
    description: 'An optimized RAW viewer for bulk image sorting on average hardware. Features fast browsing, status tracking (Filtered/Viewed/Unviewed), flexible renaming, and pre-edit notes synced to post-production.',
    tags: ['Optimization', 'Workflow', 'Images'],
    image: '/images/bie/rm.jpg'
  }
];

export default function BieAiInnovation() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -350, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 350, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      // If the scroll is mostly vertical, translate it to horizontal
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  return (
    <section className="nb-section fill-canvas border-t-2 border-border overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">

        {/* Header with Navigation Controls */}
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <h2 className="text-5xl md:text-6xl lg:text-[4.5rem] font-black uppercase tracking-tight border-none mb-4 flex items-center gap-3 text-[var(--t-orange)]">
              <svg className="w-10 h-10 text-[var(--t-orange)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
              </svg>
              AI & INNOVATION
            </h2>
            <p className="text-[var(--t-ink-muted)] text-base font-bold uppercase tracking-wider">Spotlight on innovative approaches & AI solutions</p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={scrollLeft}
              className="w-12 h-12 flex items-center justify-center border-2 border-border rounded-full bg-white hover:bg-[var(--t-orange)] hover:border-[var(--t-orange)] hover:text-white transition-all elev-1"
              aria-label="Scroll left"
            >
               <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
            </button>
            <button
              onClick={scrollRight}
              className="w-12 h-12 flex items-center justify-center border-2 border-border rounded-full bg-white hover:bg-[var(--t-orange)] hover:border-[var(--t-orange)] hover:text-white transition-all elev-1"
              aria-label="Scroll right"
            >
               <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div
          ref={scrollRef}
          className="flex overflow-x-auto gap-8 pb-6 pt-4 px-2 -mx-2 snap-x snap-mandatory"
        >
          {INNOVATION_PROJECTS.map((project, idx) => (
            <div
              key={idx}
              className="shrink-0 w-[300px] md:w-[350px] snap-center nb-card flex flex-col h-[440px] overflow-hidden group hover:-translate-y-2 transition-all duration-300"
            >
              {/* Image Area */}
              <div className="h-52 w-full border-b-2 border-border relative overflow-hidden bg-[var(--t-canvas)] shrink-0">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                {/* Floating highlight or icon can go here */}
              </div>

              {/* Content Area */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-black mb-3 text-[#1A1F3A] leading-tight group-hover:text-[var(--t-orange)] transition-colors line-clamp-2">
                  {project.name}
                </h3>

                <p className="text-[15px] font-medium text-[var(--t-ink-muted)] leading-relaxed line-clamp-3 mb-6">
                  {project.description}
                </p>

                {/* Tags Area at the bottom */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="nb-badge nb-badge-orange text-[10px] uppercase tracking-wider py-1.5 px-3"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
