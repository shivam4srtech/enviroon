"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, ExternalLink } from "lucide-react";
import { mainSitePath } from "@/lib/mainSiteUrls";

export default function StoreHero({ storeName = "IUGA", logoSrc, storeUrl = "https://www.iuga.com", description, treesPlanted = 0, categories = [] }) {
  const primaryCategory = categories.find((category) => category?.slug && category?.name);
  return (
    <section className="relative w-full overflow-hidden bg-stone-50 pb-6 pt-4 sm:pb-8">
      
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

      <div className="max-w-7xl mx-auto px-5 relative z-10 space-y-4 sm:space-y-6">
        
        {/* ================= 2. BREADCRUMB INDICATOR ROW ================= */}
        <nav className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] sm:text-[11px] font-semibold text-stone-500 uppercase tracking-wider">
          <Link href={mainSitePath("/")} className="hover:text-[var(--color-primary-green,#0B3D2E)] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3 h-3 text-stone-400 flex-shrink-0" />
          <Link href={mainSitePath("/stores")} className="hover:text-[var(--color-primary-green,#0B3D2E)] transition-colors">
            Brands
          </Link>
          {primaryCategory ? (
            <>
              <ChevronRight className="w-3 h-3 text-stone-400 flex-shrink-0" />
              <Link
                href={mainSitePath(`/category/${primaryCategory.slug}`)}
                className="hover:text-[var(--color-primary-green,#0B3D2E)] transition-colors"
              >
                {primaryCategory.name}
              </Link>
            </>
          ) : null}
          <ChevronRight className="w-3 h-3 text-stone-400 flex-shrink-0" />
          <span className="text-stone-800 font-bold">{storeName}</span>
        </nav>

        {/* ================= 3. HERO CONTENT GRID SPLIT ================= */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-start">
          
          {/* LEFT WRAPPER: Logo Shield + Core Store Text Metadata (Columns 1 to 8) */}
          <div className="md:col-span-8 flex flex-col sm:flex-row gap-3 sm:gap-4 items-center sm:items-start text-center sm:text-left">
            
            {/* Standardized Rigid Square Merchant Logo Plinth */}
            <div className="w-20 h-20 sm:w-28 sm:h-20 lg:w-40 lg:h-40 bg-white rounded-2xl border border-stone-200/70 shadow-xs p-4 flex items-center justify-center flex-shrink-0 relative group">
              {logoSrc ? (
                <img
                  src={logoSrc}
                  alt={`${storeName} official storefront network token`}
                  className="object-contain max-h-[85%] max-w-[85%]"
                />
              ) : (
                <span className="text-xl sm:text-2xl font-bold text-stone-800 tracking-tight font-mono">
                  {storeName}
                </span>
              )}
            </div>

            {/* Core Typography & Performance Metrics Data Deck */}
            <div className="space-y-3 sm:space-y-4 flex-1 w-full">
              
              {/* Heading Token Title Block */}
              <div className="flex flex-col sm:flex-row flex-wrap items-center gap-2 sm:gap-3">
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-stone-900 tracking-tight leading-tight">
                  {storeName} Coupons & Promo Codes
                </h1>
                {/* <span className="inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#EAF7EF] text-[var(--color-primary-green,#0B3D2E)] border border-emerald-600/10 whitespace-nowrap">
                  <span className="w-1.5 h-1.5 bg-[var(--color-primary-green,#0B3D2E)] rounded-full animate-pulse" />
                  Verified Store
                </span> */}
              </div>

              {/* Dynamic Subtext Paragraph */}
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed max-w-2xl font-medium px-1 sm:px-0">
                {description || `Save at ${storeName} and plant trees with every order. Every purchase helps restore forests and support a greener planet.`}
              </p>

              {/* Bottom Action Row Matrix */}
              <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center sm:justify-start gap-3 sm:gap-4 pt-1 sm:pt-2">
                <a 
                  href={storeUrl}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center space-x-1.5 bg-[#0B3D2E] hover:bg-[#1F7A4D] text-white font-bold text-xs px-5 py-3 rounded-xl shadow-xs hover:shadow-md transition-all group whitespace-nowrap"
                >
                  <span>Visit {storeName} Official Store</span>
                  <ExternalLink className="w-3.5 h-3.5 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
                </a>

              
              </div>

            </div>
          </div>

          {/* RIGHT WRAPPER: Isolated Platform Reforestation Progress Card (Columns 9 to 12) */}

          <div className="md:col-span-4 w-full md:max-w-sm lg:ml-auto hidden md:block">

            <div className="bg-white border border-stone-200/80 rounded-2xl shadow-sm p-5 relative overflow-hidden flex justify-between gap-4 h-full min-h-[175px]">

              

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

          </div>

        </div>

      </div>
    </section>
  );
}
