"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence, PanInfo } from 'framer-motion';

import { BIE_ARTWORKS } from '@/lib/data/bieArtworks';

const SCATTERED_ARTWORKS = [
  { id: 's1', src: '/images/bie/Business Development Fresher 2026.png', className: 'w-24 h-32 -top-10 -left-10 -rotate-[25deg]' },
  { id: 's2', src: '/images/bie/GreenNode Internship Program 2026.jpg', className: 'w-20 h-28 bottom-4 -left-16 rotate-[15deg]' },
  { id: 's3', src: '/images/bie/Sự kiện tiếp xúc cử tri của anh MinhLH.jpg', className: 'w-32 h-20 -right-20 top-12 rotate-[35deg]' },
  { id: 's4', src: '/images/bie/Dự án Đồng đào tạo VNG x UIT 2025.jpg', className: 'w-28 h-28 -right-12 bottom-10 -rotate-[10deg]' },
];

const SWIPE_THRESHOLD = 100;

export default function BieHero() {
  const [cards, setCards] = useState(BIE_ARTWORKS);

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo, index: number) => {
    // We only render a subset of cards for performance, but we manage the full state.
    // The rendered index is based on the visible subset.
    // We know the top card is always the last rendered element.
    const isTopCard = index === Math.min(cards.length, 7) - 1;
    if (!isTopCard) return;

    if (Math.abs(info.offset.x) > SWIPE_THRESHOLD || Math.abs(info.offset.y) > SWIPE_THRESHOLD) {
      setCards((prev) => {
        const newCards = [...prev];
        const topCard = newCards.pop();
        if (topCard) {
          newCards.unshift(topCard);
        }
        return newCards;
      });
    }
  };

  // Only render up to 7 cards to maintain smooth 60fps animations
  const visibleCards = cards.slice(Math.max(cards.length - 7, 0));

  return (
    <section className="nb-section fill-canvas border-b-2 border-border overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">

          {/* Left Column: Title and Description */}
          <div className="flex flex-col justify-center space-y-6 relative z-50">
            <div className="space-y-4">
              <span className="nb-badge nb-badge-orange mb-2">Team Overview</span>
              <h1 className="text-[var(--t-orange)] text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight">
                Brand Identity <br />&amp; Event
              </h1>
              <p className="text-[var(--t-ink-muted)] md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed max-w-[600px] font-medium leading-relaxed">
                This May has been a very productive month. VNG Ironman Vietnam 140.6 has been successfully delivered with great feedback from participants and stakeholders. In addition, we have well prepared for many canons such as AGM, OneVoice AI Challenge, and VNG Family Day.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button className="nb-btn nb-btn-orange">
                View Reports
              </button>
              <button className="nb-btn nb-btn-black">
                Team Roster
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Artwork Stack */}
          <div className="relative mx-auto w-full max-w-[500px] h-[500px] flex items-center justify-center">

            {/* Scattered Small Images */}
            {SCATTERED_ARTWORKS.map((item, i) => (
              <motion.div
                key={item.id}
                className={`absolute rounded-lg overflow-hidden shadow-md opacity-40 blur-[2px] z-0 pointer-events-none ${item.className}`}
                animate={{
                  y: [0, -10, 0],
                  rotate: [null, parseFloat(item.className.match(/-?rotate-\[(\d+)deg\]/)?.[1] || '0') + 5, null]
                }}
                transition={{
                  duration: 4 + i,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <img src={item.src} alt="" className="w-full h-full object-contain drop-shadow-lg" />
              </motion.div>
            ))}

            {/* Main Interactive Stack */}
            <div className="relative w-[400px] h-[500px] perspective-1000 grid place-items-center">
              <AnimatePresence>
                {visibleCards.map((card, index) => {
                  // Calculate position in stack (0 is top, increasing numbers are further back)
                  const stackIndex = visibleCards.length - 1 - index;
                  const isTop = stackIndex === 0;

                  // Define styling based on stack depth
                  const scale = Math.max(1 - stackIndex * 0.05, 0.7);
                  const yOffset = stackIndex * -25;
                  const xOffset = stackIndex * 35;
                  const rotate = stackIndex * 4;
                  const opacity = Math.max(1 - stackIndex * 0.2, 0);
                  const blur = stackIndex > 0 ? `${stackIndex * 2}px` : '0px';

                  return (
                    <motion.div
                      key={card.id}
                      className={`col-start-1 row-start-1 relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.3)] origin-center
                        ${isTop ? 'cursor-grab active:cursor-grabbing border-[6px] border-white bg-white' : 'pointer-events-none border-2 border-white/20 bg-white/10'}`}
                      style={{
                        zIndex: index,
                        filter: `blur(${blur})`
                      }}
                      initial={{ scale: 0.8, opacity: 0, y: 50 }}
                      animate={{
                        scale,
                        y: yOffset,
                        x: xOffset,
                        rotate: rotate,
                        opacity
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 25
                      }}
                      drag={isTop ? true : false}
                      dragConstraints={{ top: 0, bottom: 0, left: 0, right: 0 }}
                      dragElastic={0.8}
                      onDragEnd={(e, info) => handleDragEnd(e, info, index)}
                      whileDrag={{ scale: 1.05, zIndex: 100, rotate: 0 }}
                      whileHover={isTop ? { scale: 1.02 } : {}}
                    >
                      <img
                        src={card.src}
                        alt={card.title}
                        className="w-auto h-auto max-w-[320px] max-h-[420px] object-cover select-none pointer-events-none block"
                      />

                      {isTop && (
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white pointer-events-none">
                          <span className="text-[10px] font-black tracking-widest text-[#F05A22] uppercase mb-1 block">Featured Work</span>
                          <h3 className="text-lg font-bold">{card.title}</h3>
                        </div>
                      )}

                      {isTop && (
                        <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1.5 rounded-full pointer-events-none">
                          Drag me
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
