"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Play, TreePine, Users, Globe } from "lucide-react";
import { GiThreeLeaves } from "react-icons/gi";

export default function HomeHero() {
  return (
    <section className="relative w-full min-h-[400px] sm:min-h-[400px] flex items-center pt-24 pb-16 overflow-hidden bg-[#F7F9F6] mt-16">
      
      {/* ================= 1. FULL-BLEED BACKGROUND IMAGE LAYER ================= */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/banner.webp"
          alt="Enviroon Ecosystem Hand-holding seedling illustration background"
          fill
          priority
          className="object-cover object-center lg:object-right select-none pointer-events-none"
          sizes="100vw"
        />
        
        {/* Responsive Content Readability Masks */}
        {/* Left-to-Right Solid Fade for Desktops (Ensures text contrast) */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#F7F9F6] via-[#F7F9F6]/90 to-transparent hidden lg:block w-3/5" />
        
        {/* Radial/Overlay Fade for Mobile & Tablets (Wraps the entire card text safely) */}
        <div className="absolute inset-0 bg-[#F7F9F6]/85 lg:hidden" />
      </div>

      {/* ================= 2. FOREGROUND INTERACTIVE CONTENT GRID ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="max-w-2xl space-y-6 sm:space-y-8 text-left">
          
          {/* Main Hero Typography Header Block */}
          <div className="space-y-3 mb-2">
            <h1 className="text-4xl sm:text-6xl font-black text-stone-900 tracking-tight leading-[1.1] mb-0">
              You Shop.<br />
              <span className="text-[#1F7A4D] inline-flex items-center gap-2">
                We Plant.
               <GiThreeLeaves />
              </span>
            </h1>
            
            <p className="text-sm sm:text-base text-stone-700 font-medium max-w-lg leading-relaxed pt-2">
              Every purchase you make through our coupons helps restore forests and fight climate change. Together, we can make every click count.
            </p>
          </div>

          {/* Direct Platform Interactive Action Triggers */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <button className="bg-[#0B3D2E] hover:bg-[#1F7A4D] text-white px-6 py-3.5 rounded-xl text-sm font-bold shadow-md hover:shadow-xl transition-all duration-200">
              Shop & Plant Trees
            </button>
            
            <Link href={'#howItWork'} className="inline-flex items-center space-x-2 text-xs sm:text-sm font-bold text-[#1F7A4D] hover:text-[#0B3D2E] group transition-colors">
              <span className="w-7 h-7 rounded-full border border-[#1F7A4D]/30 flex items-center justify-center bg-white group-hover:bg-[#1F7A4D]/10 group-hover:scale-105 transition-all shadow-sm">
                <Play className="w-3 h-3 text-[#1F7A4D] fill-[#1F7A4D]" />
              </span>
              <span>How It Works</span>
            </Link>
          </div>

          {/* ================= LIVE PLATFORM IMPACT LEDGER CARD ================= */}
          <div className="bg-white/95 backdrop-blur-md border border-stone-200/60 shadow-xl rounded-[10px] p-4 sm:p-5 grid grid-cols-3 gap-2 sm:gap-4 divide-x divide-stone-100 max-w-2xl">
            
            {/* Metric Unit A: Trees Planted */}
            <div className="flex items-center space-x-2.5 pl-1 sm:pl-2">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#EAF7EF] text-[#1F7A4D] flex items-center justify-center flex-shrink-0">
                <TreePine className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <p className="text-sm sm:text-base font-black text-stone-800 leading-none">4,189,240</p>
                <p className="text-[10px] sm:text-xs text-stone-500 font-medium mt-1">Trees Planted</p>
              </div>
            </div>

            {/* Metric Unit B: Shoppers */}
            <div className="flex items-center space-x-2.5 pl-3 sm:pl-4">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#EAF7EF] text-[#1F7A4D] flex items-center justify-center flex-shrink-0">
                <Users className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <p className="text-sm sm:text-base font-black text-stone-800 leading-none">93,838</p>
                <p className="text-[10px] sm:text-xs text-stone-500 font-medium mt-1">Happy Shoppers</p>
              </div>
            </div>

            {/* Metric Unit C: Work Days */}
            <div className="flex items-center space-x-2.5 pl-3 sm:pl-4">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#EAF7EF] text-[#1F7A4D] flex items-center justify-center flex-shrink-0">
                <Globe className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <p className="text-sm sm:text-base font-black text-stone-800 leading-none">14,200+</p>
                <p className="text-[10px] sm:text-xs text-stone-500 font-medium mt-1">Work Days Created</p>
              </div>
            </div>

          </div>

        </div>
      </div>

    </section>
  );
}