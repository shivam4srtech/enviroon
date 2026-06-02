"use client";

import React from "react";
import { ListFilter, TreePine, ArrowUpRight, ShieldCheck, HelpCircle } from "lucide-react";

export default function CouponSummary({ storeName }) {
  const currentStore = storeName || "ClearVin";

  // Mock data mapping the structure from your uploaded image
  const summaries = [
    { badge: "15% Off", title: "ClearVin Coupon Code - Get 15% Off on Vehicle History Reports", type: "Code" },
    { badge: "10% Off", title: "10% Off on Vehicle History Report at ClearVin - Claim Your Discount", type: "Deal" },
    { badge: "20% Off", title: "ClearVin Offer - Up to 20% Off on Window Sticker Lookup", type: "Exclusive" },
    { badge: "10% Off", title: "New Customer Discount - Get 10% Off at ClearVin", type: "Code" },
    { badge: "15% Off", title: "15% Off on ClearVin Lookup Tools - Grab the offer now", type: "Deal" },
    { badge: "10% Off", title: "Special Offer - 10% Off on ClearVin Free License Plate Lookup", type: "Code" },
    { badge: "15% Off", title: "15% Off on ClearVin Sales History Reports - Save Big Today", type: "Deal" },
    { badge: "30% Off", title: "30% Off on Annual Subscription Plan - Save More at ClearVin", type: "Exclusive" },
    { badge: "10% Off", title: "10% Off on ClearVin Monthly Plan - Unlock Your Deal", type: "Code" }
  ];

  return (
    <div className="bg-[var(--color-card-bg)] border border-[var(--color-border-soft)] rounded-[2rem] shadow-xl overflow-hidden">
      
      {/* 1. Header Section */}
      <div className="p-6 sm:p-8 bg-gradient-to-r from-[var(--color-white)] via-[var(--color-mint-bg)]/20 to-[var(--color-white)] border-b border-[var(--color-border-soft)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-1.5 text-[var(--color-primary-green)] bg-[var(--color-mint-bg)] border border-[var(--color-primary-green)]/10 px-2.5 py-0.5 rounded-md text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3..5 h-3.5" /> Instant Activation
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[var(--color-deep-green)] tracking-tight">
            Coupon Summary for {currentStore}
          </h2>
        </div>

        {/* Dynamic Micro Info Indicator */}
        <div className="flex items-center space-x-2 text-xs font-bold text-[var(--color-gray-text)] bg-[var(--color-white)] border border-[var(--color-border-soft)] px-4 py-2 rounded-full shadow-sm w-fit">
          <TreePine className="w-4 h-4 text-[var(--color-primary-green)] animate-pulse" />
          <span>Each action plants 10 trees</span>
        </div>
      </div>

      {/* 2. Responsive Structured Layout Grid */}
      <div className="divide-y divide-[var(--color-border-soft)]">
        
        {/* Table/Grid Header Column Indicators - Hidden on mobile screens */}
        <div className="hidden md:grid grid-cols-12 gap-4 px-8 py-4 bg-[var(--color-mint-bg)]/30 text-xs font-black text-[var(--color-deep-green)] uppercase tracking-wider">
          <div className="col-span-3 flex items-center"><ListFilter className="w-3.5 h-3.5 mr-2" /> Discount Value</div>
          <div className="col-span-7">Offer Specifications & Target Link</div>
          <div className="col-span-2 text-right">Impact Value</div>
        </div>

        {/* Items Rows */}
        {summaries.map((item, index) => (
          <div 
            key={index}
            className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 px-3  py-2 items-center hover:bg-[var(--color-mint-bg)]/10 transition-colors group cursor-pointer"
          >
            
            {/* Column 1: Custom Styled Badges */}
            <div className="col-span-1 md:col-span-2 flex items-center">
              <span className={`inline-flex items-center justify-center px-2 py-1 rounded text-[.75rem] font-bold tracking-tight shadow-sm min-w-[90px] text-center text-[var(--color-white)] transition-transform group-hover:scale-105 duration-200 ${
                item.type === "Exclusive" 
                  ? "bg-[var(--color-deep-green)] border border-[var(--color-primary-green)]/20" 
                  : item.badge === "30% Off" || item.badge === "20% Off"
                  ? "bg-[var(--color-primary-green)]"
                  : "bg-[var(--color-accent-yellow)] text-[var(--color-deep-green)]"
              }`}>
                {item.badge}
              </span>
              
              {/* Type tag indicator shown on mobile devices explicitly */}
              <span className="md:hidden ml-3 text-[10px] uppercase font-black tracking-widest text-[var(--color-gray-text)] bg-[var(--color-mint-bg)] px-2 py-0.5 rounded border border-[var(--color-border-soft)]">
                {item.type}
              </span>
            </div>

            {/* Column 2: Coupon Title Description */}
            <div className="col-span-1 md:col-span-7">
              <h3 className="text-[.8rem] font-bold text-[var(--color-dark-text)] group-hover:text-[var(--color-primary-green)] transition-colors leading-snug">
                {item.title}
              </h3>
            </div>

            {/* Column 3: The Enviroon Footprint (10 Trees Callout Button area) */}
            <div className="col-span-1 md:col-span-2 text-left md:text-right flex items-center md:justify-end justify-between pt-2 md:pt-0 border-t border-dashed border-[var(--color-border-soft)] md:border-t-0">
              <span className="md:hidden text-xs font-bold text-[var(--color-gray-text)]">Guaranteed Action:</span>
              <div className="inline-flex items-center space-x-1 text-xs font-extrabold text-[var(--color-primary-green)] bg-[var(--color-mint-bg)] group-hover:bg-[var(--color-primary-green)] group-hover:text-[var(--color-white)] px-3 py-2 rounded-xl border border-[var(--color-primary-green)]/10 transition-all">
                <TreePine className="w-3.5 h-3.5" />
                <span className="font-mono whitespace-nowrap">+10 Trees</span>
                <ArrowUpRight className="w-3 h-3 opacity-60" />
              </div>
            </div>

          </div>
        ))}

      </div>

      {/* 3. Bottom Verification Footnote banner */}
      <div className="bg-[var(--color-mint-bg)]/40 p-4 px-6 text-center border-t border-[var(--color-border-soft)] flex flex-col sm:flex-row items-center justify-center gap-2 text-xs text-[var(--color-gray-text)] font-semibold">
        <HelpCircle className="w-4 h-4 text-[var(--color-primary-green)] flex-shrink-0" />
        <span>Don't see a working configuration? Click any row listing to run automated verification sequences instantly.</span>
      </div>

    </div>
  );
}