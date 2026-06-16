"use client";

import React from "react";
import Image from "next/image";
import { ChevronRight, Star, Tag, ShieldCheck, TreePine, ExternalLink } from "lucide-react";

export default function StoreHero({ storeName = "IUGA", logoSrc, storeUrl = "www.iuga.com" }) {
  return (
    <section className="relative w-full overflow-hidden bg-stone-50 pb-5">
      
      {/* ================= 1. SECTION BACKGROUND IMAGE LAYER ================= */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/store_bg.webp"
          alt="Store environment backdrop canvas texture"
          fill
          priority
          className="object-cover object-center pointer-events-none select-none opacity-40"
          sizes="100vw"
        />
        {/* Soft layout bleed protection overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-transparent to-white/95" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
        
        {/* ================= 2. BREADCRUMB INDICATOR ROW ================= */}
        <nav className="flex items-center space-x-2 text-[11px] font-semibold text-stone-500 uppercase tracking-wider">
          <span className="hover:text-[var(--color-primary-green)] cursor-pointer transition-colors">Home</span>
          <ChevronRight className="w-3 h-3 text-stone-400 flex-shrink-0" />
          <span className="hover:text-[var(--color-primary-green)] cursor-pointer transition-colors">Brands</span>
          <ChevronRight className="w-3 h-3 text-stone-400 flex-shrink-0" />
          <span className="text-stone-800 font-bold">{storeName}</span>
        </nav>

        {/* ================= 3. HERO CONTENT GRID SPLIT ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT WRAPPER: Logo Shield + Core Store Text Metadata (Columns 1 to 8) */}
          <div className="lg:col-span-8 flex flex-col md:flex-row gap-6 items-start">
            
            {/* Standardized Rigid Square Merchant Logo Plinth */}
            <div className="w-32 h-32 sm:w-40 sm:h-40 bg-white rounded-2xl border border-stone-200/70 shadow-sm p-4 flex items-center justify-center flex-shrink-0 relative group bg-[var(--color-white)]">
              {logoSrc ? (
                <Image
                  src={logoSrc}
                  alt={`${storeName} official storefront network token`}
                  width={110}
                  height={110}
                  className="object-contain max-h-[85%] max-w-[85%]"
                />
              ) : (
                <span className="text-2xl font-black text-stone-800 tracking-tight font-mono">
                  {storeName}
                </span>
              )}
            </div>

            {/* Core Typography & Performance Metrics Data Deck */}
            <div className="space-y-4 flex-1 text-left">
              
              {/* Heading Token Title Block */}
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">
                  {storeName} Coupons & Promo Codes
                </h1>
                <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#EAF7EF] text-[var(--color-primary-green)] border border-[var(--color-primary-green)]/10">
                  <span className="w-1.5 h-1.5 bg-[var(--color-primary-green)] rounded-full animate-pulse" />
                  Verified Store
                </span>
              </div>

              {/* Dynamic Subtext Paragraph */}
              <p className="text-sm text-stone-600 leading-relaxed max-w-2xl font-medium">
                Save on premium activewear from {storeName} and plant trees with every order. Every purchase helps restore forests and support a greener planet.
              </p>

              {/* Four-Column Horizontal Meta Feature Ledger Row */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-2 border-y border-dashed border-stone-200/80 my-2">
                
                {/* Metric Unit 1: Rating */}
                <div className="flex items-center space-x-2.5">
                  <Star className="w-5 h-5 text-amber-400 fill-amber-400 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-black text-stone-900 leading-none">4.8</p>
                    <p className="text-[10px] text-stone-500 font-medium mt-1">(421 reviews)</p>
                  </div>
                </div>

                {/* Metric Unit 2: Coupon Count */}
                <div className="flex items-center space-x-2.5">
                  <div className="w-8 h-8 rounded-lg bg-stone-100 text-stone-600 flex items-center justify-center flex-shrink-0">
                    <Tag className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-black text-stone-900 leading-none">12</p>
                    <p className="text-[10px] text-stone-500 font-medium mt-1">Active Coupons</p>
                  </div>
                </div>

                {/* Metric Unit 3: Verification Lock */}
                <div className="flex items-center space-x-2.5">
                  <div className="w-8 h-8 rounded-lg bg-stone-100 text-[var(--color-primary-green)] flex items-center justify-center flex-shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-black text-stone-900 leading-none">Verified Daily</p>
                    <p className="text-[10px] text-stone-500 font-medium mt-1">Hand-checked</p>
                  </div>
                </div>

                {/* Metric Unit 4: Individual Tree Counter */}
                <div className="flex items-center space-x-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#EAF7EF] text-[var(--color-primary-green)] flex items-center justify-center flex-shrink-0">
                    <TreePine className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-black text-stone-900 leading-none">8,420</p>
                    <p className="text-[10px] text-stone-500 font-medium mt-1">Trees Planted</p>
                  </div>
                </div>

              </div>

              {/* Bottom Action Row Matrix */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a 
                  href={`https://${storeUrl}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 bg-[#0B3D2E] hover:bg-[#1F7A4D] text-white font-bold text-xs px-5 py-3 rounded-xl shadow-sm hover:shadow-md transition-all group"
                >
                  <span>Visit {storeName} Official Store</span>
                  <ExternalLink className="w-3.5 h-3.5 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
                </a>

                <a 
                  href={`https://${storeUrl}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-stone-500 hover:text-[var(--color-primary-green)] transition-colors inline-flex items-center gap-1 underline decoration-stone-300 underline-offset-4"
                >
                  <span>{storeUrl}</span>
                  <ExternalLink className="w-3 h-3 text-stone-400" />
                </a>
              </div>

            </div>
          </div>

          {/* RIGHT WRAPPER: Isolated Platform Reforestation Progress Card (Columns 9 to 12) */}
          <div className="lg:col-span-4 w-full max-w-sm lg:ml-auto">
            <div className="bg-white border border-stone-200/80 rounded-2xl shadow-sm p-5 relative overflow-hidden flex justify-between gap-4 h-full min-h-[175px]">
              
              {/* Text Layout Stack */}
              <div className="flex flex-col justify-between space-y-3 z-10 text-left flex-1">
                <div>
                  <h3 className="text-xl font-bold text-stone-900 tracking-tight leading-snug">
                    Your Purchases<br />Plant Trees
                  </h3>
                </div>
                
                <div className="space-y-1">
                  <p className="text-2xl font-black text-[var(--color-primary-green)] leading-none">
                    8,420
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
          </div>

        </div>

      </div>
    </section>
  );
}