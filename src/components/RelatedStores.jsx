"use client";

import React from "react";
import { ChevronRight } from "lucide-react";

export default function RelatedStores() {
  // Provided local static asset array values 
  const brands = [
    { id: 1, name: "Amazon", logo: "/images/amazon_logo.svg" },
    { id: 2, name: "Walmart", logo: "/images/walmart_logo.png" },
    { id: 3, name: "Target", logo: "/images/target_logo.svg" },
    { id: 4, name: "Best Buy", logo: "/images/best_buy_logo.svg" },
    { id: 5, name: "Expedia", logo: "/images/expedia.svg" },
    { id: 7, name: "Nike", logo: "/images/neke_logo.svg" },
  ];

  // Article side-feed structured values corresponding to image_fb9a08.png
  const helpfulReads = [
    {
      id: 1,
      title: "Best Yoga Brands in 2026",
      subtitle: "Top picks for quality & comfort",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=150&auto=format&fit=crop&q=60"
    },
    {
      id: 2,
      title: "IUGA vs Lululemon – Which is Better?",
      subtitle: "Full comparison of quality, price & fit",
      image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=150&auto=format&fit=crop&q=60"
    },
    {
      id: 3,
      title: "Best Activewear Brands for Every Budget",
      subtitle: "Find the perfect fit for your lifestyle",
      image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=150&auto=format&fit=crop&q=60"
    }
  ];

  return (
    <div className="w-full bg-white border border-stone-200/80 rounded-2xl p-6 shadow-2xs mt-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 divide-y lg:divide-y-0 lg:divide-x divide-stone-100">
        
        {/* ================= LEFT COLUMN: RELATED STORES PANEL ================= */}
        <div className="lg:col-span-7 space-y-5 text-left pb-6 lg:pb-0">
          <h3 className="text-base font-black text-stone-900 tracking-tight">
            Related Stores You'll Love
          </h3>
          
          {/* Brand Bubble Wrap Row */}
          <div className="flex flex-wrap items-start gap-x-5 gap-y-6">
            {brands.map((brand) => (
              <div 
                key={brand.id} 
                className="flex flex-col items-center space-y-2 group cursor-pointer w-[76px] sm:w-[84px]"
              >
                {/* Circular Logo Outer Shield Ring */}
                <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full border border-stone-200/70 bg-white flex items-center justify-center p-3 transition-all duration-300 shadow-3xs group-hover:border-[var(--color-primary-green)] group-hover:shadow-xs">
                  <img
                    src={brand.logo}
                    alt={`${brand.name} logo`}
                    className="max-w-full max-h-full object-contain filter group-hover:scale-105 transition-transform duration-200"
                    onError={(e) => {
                      // Fallback typography badge when local file is missing
                      e.target.style.display = 'none';
                      e.target.parentNode.innerHTML = `<span class="text-xs font-black text-stone-400 tracking-tight">${brand.name.substring(0,3).toUpperCase()}</span>`;
                    }}
                  />
                </div>
                
                {/* Clean Label String */}
                <span className="text-[11px] sm:text-xs font-bold text-stone-600 tracking-tight text-center truncate w-full group-hover:text-stone-900">
                  {brand.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ================= RIGHT COLUMN: HELPFUL READS LIST ================= */}
        <div className="lg:col-span-5 space-y-4 text-left pt-6 lg:pt-0 lg:pl-8">
          <h3 className="text-base font-black text-stone-900 tracking-tight">
            Helpful Reads
          </h3>
          
          {/* Vertical Separated List */}
          <div className="divide-y divide-stone-100 space-y-3.5">
            {helpfulReads.map((read, idx) => (
              <button
                key={read.id}
                className={`w-full flex items-center justify-between group text-left transition-colors ${idx === 0 ? "pt-0" : "pt-3.5"}`}
              >
                <div className="flex items-center space-x-3.5 pr-2">
                  {/* Thumbnail Clip Frame */}
                  <div className="w-14 h-9 rounded-lg overflow-hidden bg-stone-100 flex-shrink-0 border border-stone-200/40 shadow-3xs">
                    <img 
                      src={read.image} 
                      alt={read.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  {/* Headline Stack */}
                  <div className="space-y-0.5">
                    <h4 className="text-xs font-black text-stone-900 tracking-tight leading-snug group-hover:text-[var(--color-primary-green)] transition-colors line-clamp-1">
                      {read.title}
                    </h4>
                    <p className="text-[11px] text-stone-400 font-semibold leading-none">
                      {read.subtitle}
                    </p>
                  </div>
                </div>

                {/* Arrow Navigation Gate Indicator */}
                <ChevronRight className="w-3.5 h-3.5 text-stone-400 flex-shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-stone-700" />
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}