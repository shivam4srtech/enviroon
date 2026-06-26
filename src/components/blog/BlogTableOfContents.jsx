'use client';

import React, { useEffect, useState } from 'react';

export default function BlogTableOfContents({ toc }) {
  const [activeId, setActiveId] = useState('');
  const [readingProgress, setReadingProgress] = useState(0);

  useEffect(() => {
    // Scroll Progress Tracker
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const currentProgress = (window.scrollY / totalScroll) * 100;
        setReadingProgress(currentProgress);
      }
    };

    // Intersection Observer for Active Header Tracking
    const observers = [];
    const handleIntersect = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.1) {
          setActiveId(entry.target.id);
        }
      });
    };

    const observerOptions = {
      root: null,
      rootMargin: '-15% 0px -60% 0px',
      threshold: [0.1, 0.3]
    };

    if (toc && Array.isArray(toc)) {
      toc.forEach((item) => {
        const el = document.getElementById(item.id);
        if (el) {
          const obs = new IntersectionObserver(handleIntersect, observerOptions);
          obs.observe(el);
          observers.push({ obs, el });
        }
      });
    }

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      observers.forEach(({ obs, el }) => obs.unobserve(el));
    };
  }, [toc]);

  const handleSmoothScroll = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      const yOffset = -120; // Layout spacing buffer below headers
      const y = target.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  if (!toc || !Array.isArray(toc)) return null;

  return (
    <section className="w-full bg-[#FFFFFF] border border-[#D8EBDD] rounded-3xl p-6 sm:p-8 my-8 shadow-xs relative overflow-hidden text-left group">
      {/* Decorative Background Glow */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-[#EAF7EF] rounded-full blur-3xl opacity-60 pointer-events-none -mr-12 -mt-12 transition-transform duration-500 group-hover:scale-110" />
      
      {/* Header Info Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-3 pb-2 border-b border-[#D8EBDD]/60 relative z-10">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1F7A4D] animate-pulse" />
            <h3 className="text-xs font-black uppercase tracking-widest text-[#0B3D2E]">
              Table of Contents
            </h3>
          </div>
         
        </div>
        
        {/* Progress Tracker Percentage */}
        <div className="flex items-center gap-3 bg-[#EAF7EF] px-3 py-1.5 rounded-xl border border-[#D8EBDD]/60 self-start sm:self-auto">
          <span className="text-[10px] font-black uppercase text-[#1F7A4D] tracking-wider">Read Status</span>
          <div className="w-16 h-1.5 bg-[#D8EBDD] rounded-full overflow-hidden">
            <div 
              className="h-full bg-[#1F7A4D] transition-all duration-150 ease-out rounded-full"
              style={{ width: `${readingProgress}%` }}
            />
          </div>
          <span className="text-xs font-black text-[#0B3D2E] min-w-[28px] text-right">
            {Math.round(readingProgress)}%
          </span>
        </div>
      </div>

      {/* ================= SINGLE COLUMN PROGRESS TIMELINE ================= */}
      <nav aria-label="Single column layout progress tracker" className="relative z-10">
        <div className="relative border-l-2 border-[#D8EBDD] ml-4 pl-6 space-y-6">
          {toc.map((item, index) => {
            const isActive = activeId === item.id;
            const stepNumber = String(index + 1).padStart(2, '0');
            
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleSmoothScroll(e, item.id)}
                className="group/item relative block text-left cursor-pointer"
              >
                {/* Timeline Connected Node Bullet */}
                <div className={`absolute -left-[35px] top-0.5 w-6 h-6 rounded-lg font-mono text-[10px] font-black flex items-center justify-center transition-all duration-300 border ${
                  isActive 
                    ? 'bg-[#1F7A4D] text-[#FFFFFF] border-[#1F7A4D] shadow-xs rotate-6 scale-110' 
                    : 'bg-[#FFFFFF] text-[#5F6B63]/60 border-[#D8EBDD] group-hover/item:text-[#1F7A4D] group-hover/item:border-[#1F7A4D]/50'
                }`}>
                  {stepNumber}
                </div>

                {/* Meta Content Frame */}
                <div className="space-y-1">
                  <h4 className={`text-sm  font-semibold leading-snug tracking-tight transition-colors ${
                    isActive ? 'text-[#1F7A4D]' : 'text-[#1A1A1A] group-hover/item:text-[#0B3D2E]'
                  }`}>
                    {item.title}
                  </h4>
                 
                </div>
              </a>
            );
          })}
        </div>
      </nav>
    </section>
  );
}