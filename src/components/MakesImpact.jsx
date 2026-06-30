"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function MakesImpact({treesPlanted = 0, storeName = "IUGA",}) {
  return (
    <>
      <div className="w-full bg-[#F4F9F5] border border-emerald-100 rounded-2xl p-3 shadow-2xs relative overflow-hidden mt-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 md:gap-8">
          
          {/* ================= LEFT SIDE: ILLUSTRATION & TEXT INFO ================= */}
          <div className="flex items-center space-x-4 sm:space-x-5 text-left w-full md:w-auto">
            
            {/* Next.js Optimized Image Frame */}
            <div className="relative w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0 select-none">
              <Image
                src="/images/green-tree.png"
                alt="Hands holding a growing green seedling plant"
                fill
                sizes="(max-w-768px) 64px, 80px"
                priority
                className="object-contain object-left-bottom"
              />
            </div>

            {/* Marketing Copy Block */}
            <div className="space-y-1">
              <h3 className="text-sm sm:text-base font-bold text-stone-900 tracking-tight">
                Every purchase makes an impact.
              </h3>
              <p className="text-xs sm:text-sm text-stone-500 font-semibold leading-relaxed max-w-xl">
                A portion of every order helps fund reforestation and ecosystem restoration projects worldwide.
              </p>
            </div>
            
          </div>

          {/* ================= RIGHT SIDE: ACTION CTA BUTTON ================= */}
          <button
            onClick={() => console.log("Navigating to project ecosystem impact page...")}
            className="w-full md:w-auto flex items-center justify-center space-x-2 bg-[var(--color-primary-green)] hover:bg-[var(--color-primary-green)]/90 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-xs hover:shadow-sm transition-all whitespace-nowrap group"
          >
            <span>Learn More About Our Projects</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>

        </div>
      </div>
      <div className="bg-white border border-stone-200/80 rounded-2xl shadow-sm p-5 relative overflow-hidden md:hidden flex justify-between gap-4 h-full min-h-[175px]">
      
                    
      
                    {/* Text Layout Stack */}
      
                    <div className="flex flex-col justify-between space-y-3 z-10 text-left flex-1">
      
                      <div>
      
                        <h3 className="text-xl font-bold text-stone-900 tracking-tight leading-snug">
      
                          Your Purchases<br />Plant Trees
      
                        </h3>
      
                      </div>
      
                      
      
                      <div className="space-y-1">
      
                        <p className="text-2xl font-bold text-[var(--color-primary-green)] leading-none">
      
                          {Number(treesPlanted).toLocaleString()}
      
                        </p>
      
                        <p className="text-[10px] text-stone-500 font-semibold leading-relaxed">
      
                          Trees planted so far from {storeName} shoppers using our coupons
      
                        </p>
      
                      </div>
      
                    </div>
      
      
      
                    {/* Absolute Corner Tree Graphics Deck matching image_06e42d.jpg */}
      
                    <div className="relative w-32 h-full flex-shrink-0 self-end -mr-2 -mb-2">
      
                      <Image
      
                        src="/images/tree-on-hand.webp"
      
                        alt="Reforestation match progress counter asset visual"
      
                        width={140}
      
                        height={140}
      
                        priority
      
                        className="object-contain object-bottom select-none pointer-events-none"
      
                      />
      
                    </div>
      
      
      
      </div>
    </>            
  );
}