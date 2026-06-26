"use client";

import React, { useRef } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import Link from "next/link";
import { storeSubdomainUrl } from "@/lib/storeUrls";
import { mainSitePath } from "@/lib/mainSiteUrls";

export default function TopBrand({ brands = [] }) {
  const sliderRef = useRef(null);

  // High-fidelity asset layout mapping the brand targets in image_093182.png exactly
  const scrollSlider = (direction) => {
    if (sliderRef.current) {
      const { scrollLeft, clientWidth } = sliderRef.current;
      const scrollAmount = clientWidth * 0.6; // Multi-slide stepping
      sliderRef.current.scrollTo({
        left: direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="w-full bg-white md:py-10 pb-10 border-b border-[var(--color-border-soft)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ================= HEADER SUB-DECK MODULE ================= */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-stone-900 tracking-tight">
            Shop Top Brands & Plant Trees
          </h2>
          
          <Link href={mainSitePath("/stores")} className="inline-flex items-center space-x-1.5 text-xs font-bold text-[var(--color-primary-green)] hover:text-[var(--color-deep-green)] transition-colors group">
            <span>View All Brands</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        {/* ================= CAROUSEL CONTROLLER SURFACE ================= */}
        <div className="relative group/slider flex items-center">
          
          {/* Navigation Trigger: Left Arrow */}
          <button 
            onClick={() => scrollSlider("left")}
            className="absolute left-0 z-20 w-10 h-10 rounded-full border border-stone-200 bg-white text-stone-600 shadow-sm flex items-center justify-center hover:bg-stone-50 hover:text-[var(--color-primary-green)] transition-all -translate-x-2 sm:-translate-x-4 opacity-100 lg:opacity-0 lg:group-hover/slider:opacity-100"
            aria-label="Scroll Left"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Smooth Scroll Render Window */}
          <div 
            ref={sliderRef}
            className="w-full overflow-x-auto scrollbar-none flex items-center space-x-4 sm:space-x-6 py-2 px-1 scroll-smooth snap-x snap-mandatory"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {brands.map((brand) => (
              <Link href={storeSubdomainUrl(brand.slug)}
                key={brand.id}
                className="flex-shrink-0 snap-start snap-always"
              >
                {/* Standardized Circular Brand Identity Shield */}
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border border-stone-200/80 bg-white shadow-sm flex items-center justify-center p-5 hover:border-[var(--color-primary-green)]/40 hover:shadow-md transition-all duration-300 transform hover:scale-105 cursor-pointer relative group">
                  <div className="relative w-full h-full flex items-center justify-center">
                    {brand.logo_url ? <img
                      src={brand.logo_url}
                      alt={`${brand.name} official partner network logo`}
                      width={70}
                      height={40}
                      className="object-contain max-h-[35px] sm:max-h-[42px] filter grayscale hover:grayscale-0 transition-all duration-300"
                    /> : <span className="text-sm font-bold text-stone-500">{brand.name.slice(0,3).toUpperCase()}</span>}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Navigation Trigger: Right Arrow */}
          <button 
            onClick={() => scrollSlider("right")}
            className="absolute right-0 z-20 w-10 h-10 rounded-full border border-stone-200 bg-white text-stone-600 shadow-sm flex items-center justify-center hover:bg-stone-50 hover:text-[var(--color-primary-green)] transition-all translate-x-2 sm:translate-x-4 opacity-100 lg:opacity-0 lg:group-hover/slider:opacity-100"
            aria-label="Scroll Right"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

        </div>

      </div>
    </section>
  );
}
