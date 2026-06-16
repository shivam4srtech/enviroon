"use client";

import React from "react";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

export default function CategoryHero({ categoryTitle = "Coupons & Deals" }) {
  return (
    <section className="relative w-full overflow-hidden bg-[#f6f9f2] py-12 lg:py-16 border-b border-stone-100 mt-16">
      
      {/* ================= NATIVE SECTION BACKGROUND IMAGE LAYER ================= */}
      {/* Absolute image overlay mapped inside the section container to replicate image_fa2e3f.jpg */}
      <Image
        src="/images/category_banner.webp"
        alt="Eco-friendly shopping bag background banner"
        fill
        priority
        className="z-0 object-contain object-right-bottom select-none pointer-events-none hidden sm:block"
        sizes="100vw"
      />

      {/* Main Structural Content Box */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-5">
        
        {/* ================= BREADCRUMB INDICATOR ROW ================= */}
        <nav className="flex items-center space-x-2 text-[11px] font-bold text-stone-400 uppercase tracking-wider text-left">
          <span className="hover:text-[var(--color-primary-green)] cursor-pointer transition-colors">Home</span>
          <ChevronRight className="w-3 h-3 text-stone-300 flex-shrink-0" />
          <span className="text-stone-600 font-extrabold">category/e-commerce</span>
        </nav>

        {/* ================= TYPOGRAPHY MARKETING STACK ================= */}
        <div className="space-y-3 text-left max-w-xl md:max-w-2xl">
          <h1 className="text-3xl sm:text-4xl md:text-[42px] font-black text-stone-950 tracking-tight leading-none">
            {categoryTitle}
          </h1>
          
          <div className="space-y-1 pt-1">
            <p className="text-xs sm:text-sm md:text-base text-stone-600 font-semibold leading-relaxed">
              Shop your favorite brands and plant trees with every purchase.
            </p>
            <p className="text-xs sm:text-sm md:text-base text-stone-600 font-semibold leading-relaxed">
              Every coupon you use helps restore forests.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}