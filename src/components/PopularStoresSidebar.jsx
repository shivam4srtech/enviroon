"use client";

import React from "react";
import { Flame, TreePine, ArrowRight, Star } from "lucide-react";

export default function PopularStoresSidebar() {
  // Mock Data for the most popular stores on the platform
  const popularStores = [
    {
      name: "Amazon Eco",
      discount: "Up to 30% Off",
      rating: "4.9",
      initials: "AZ",
      bgGradient: "from-amber-500 to-orange-600",
      totalPlanted: "124K",
    },
    {
      name: "Patagonia",
      discount: "Exclusive 20% Off",
      rating: "5.0",
      initials: "PT",
      bgGradient: "from-emerald-600 to-[var(--color-deep-green)]",
      totalPlanted: "98K",
    },
    {
      name: "BestBuy Green",
      discount: "Save $50 on Eco-Tech",
      rating: "4.8",
      initials: "BB",
      bgGradient: "from-blue-600 to-indigo-700",
      totalPlanted: "82K",
    },
    {
      name: "Target Clean",
      discount: "15% Sitewide Match",
      rating: "4.7",
      initials: "TG",
      bgGradient: "from-rose-500 to-red-700",
      totalPlanted: "64K",
    },
    {
      name: "Allbirds",
      discount: "Free Shipping + Deal",
      rating: "4.9",
      initials: "AB",
      bgGradient: "from-stone-600 to-stone-900",
      totalPlanted: "55K",
    },
  ];

  return (
    <div className="bg-[var(--color-card-bg)] border border-[var(--color-border-soft)] rounded-3xl p-5 shadow-sm space-y-5 relative overflow-hidden">
      {/* Decorative subtle element */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--color-accent-yellow)]/5 rounded-full blur-xl pointer-events-none" />

      {/* Header Row */}
      <div className="border-b border-[var(--color-border-soft)] pb-3 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="p-1.5 bg-amber-50 rounded-lg border border-amber-200">
            <Flame className="w-4 h-4 text-[var(--color-accent-yellow)] animate-pulse fill-[var(--color-accent-yellow)]" />
          </div>
          <div>
            <h3 className="text-sm font-black text-[var(--color-deep-green)] uppercase tracking-wider">
              Trending Stores
            </h3>
            <p className="text-[11px] text-[var(--color-gray-text)]">Most visited this week</p>
          </div>
        </div>
        
        <span className="text-[10px] font-bold text-[var(--color-primary-green)] bg-[var(--color-mint-bg)] px-2 py-0.5 rounded-full border border-[var(--color-primary-green)]/10">
          Live Tracker
        </span>
      </div>

      {/* Compressed Compact Stack List */}
      <div className="space-y-3">
        {popularStores.map((store, idx) => (
          <div
            key={idx}
            className="p-3 rounded-xl border border-[var(--color-border-soft)] hover:border-[var(--color-primary-green)]/30 bg-[var(--color-white)] hover:bg-[var(--color-mint-bg)]/10 transition-all duration-200 flex items-center justify-between group cursor-pointer"
          >
            {/* Left: Logo & Identity info */}
            <div className="flex items-center space-x-3 min-w-0">
              {/* Dynamic Compact Logo Avatar */}
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${store.bgGradient} text-white font-black text-xs flex items-center justify-center flex-shrink-0 shadow-sm shadow-black/5`}>
                {store.initials}
              </div>
              
              <div className="min-w-0">
                <h4 className="text-xs font-bold text-[var(--color-dark-text)] group-hover:text-[var(--color-primary-green)] transition-colors truncate">
                  {store.name}
                </h4>
                
                {/* Secondary data metrics block */}
                <div className="flex items-center space-x-2 mt-0.5 text-[10px] font-semibold text-[var(--color-gray-text)]">
                  <span className="text-[var(--color-primary-green)] bg-[var(--color-mint-bg)] px-1 rounded font-bold">
                    {store.discount}
                  </span>
                  <span className="flex items-center">
                    <Star className="w-2.5 h-2.5 text-[var(--color-accent-yellow)] fill-[var(--color-accent-yellow)] mr-0.5" />
                    {store.rating}
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Micro Environmental Metric Output */}
            <div className="text-right flex flex-col items-end justify-center flex-shrink-0 ml-2">
              <div className="text-[10px] font-black text-[var(--color-deep-green)] flex items-center space-x-0.5 bg-[var(--color-soft-cream)] px-2 py-1 rounded-lg border border-[var(--color-accent-yellow)]/20">
                <TreePine className="w-3 h-3 text-[var(--color-primary-green)]" />
                <span>{store.totalPlanted}</span>
              </div>
              <p className="text-[9px] text-[var(--color-gray-text)] mt-0.5 font-medium group-hover:text-[var(--color-primary-green)] transition-colors flex items-center">
                Shop <ArrowRight className="w-2.5 h-2.5 ml-0.5 transform group-hover:translate-x-0.5 transition-transform" />
              </p>
            </div>

          </div>
        ))}
      </div>

      {/* Sidebar Footer Call To Action element */}
      <button className="w-full bg-[var(--color-mint-bg)] hover:bg-[var(--color-primary-green)] text-[var(--color-primary-green)] hover:text-white border border-[var(--color-primary-green)]/10 font-bold text-xs py-3 rounded-xl transition-all text-center block">
        View All 500+ Partner Brands
      </button>
    </div>
  );
}