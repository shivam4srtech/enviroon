"use client";

import React, { useState } from "react";
import { TreePine, Search, ArrowRight, Layers, HelpCircle } from "lucide-react";
import Link from "next/link";

export default function AllStoresDirectory() {
  // Quick list of alphabet tracks for the navigation ribbon
  const alphabet = ["0-9", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")];

  // Mock database mapping multiple store cards to letters
  const directoryData = {
    "0-9": [
      { name: "1800-Flowers Eco", discount: "15% Off", letters: "18" },
      { name: "3M Sustainable Operations", discount: "10% Off", letters: "3M" },
      { name: "7-Eleven Green Energy", discount: "Free Shipping", letters: "7E" }
    ],
    A: [
      { name: "Amazon Conscious", discount: "Up to 30% Off", letters: "AZ" },
      { name: "Allbirds Footwear", discount: "Exclusive 15% Off", letters: "AB" },
      { name: "Adidas Primegreen", discount: "Buy 1 Get 1", letters: "AD" },
      { name: "Apple Certified Refurbished", discount: "$50 Cashback", letters: "AP" },
      { name: "ASOS Responsible Edit", discount: "20% Off Code", letters: "AS" },
      { name: "Aveda Botanical Haircare", discount: "Free Sample + Deal", letters: "AV" },
      { name: "Anker EcoCharge Line", discount: "12% Off Sitewide", letters: "AK" },
      { name: "Arc'teryx ReBird", discount: "Free Shipping", letters: "AR" },
      { name: "Alternative Apparel", discount: "10% Coupon", letters: "AA" },
      { name: "Anthropologie Eco-Home", discount: "Save 25%", letters: "AN" },
      { name: "Avocado Organic Mattress", discount: "$100 Off Coupon", letters: "AV" }
    ],
    B: [
      { name: "BestBuy EnergyStar", discount: "Save $100", letters: "BB" },
      { name: "Burt's Bees Cosmetics", discount: "20% Off", letters: "BU" },
      { name: "Birkenstock Vegan Line", discount: "Exclusive Deal", letters: "BK" },
      { name: " Patagonia Worn Wear", discount: "Up to 40% Off", letters: "PT" } // Sample transfer inclusion
    ]
    // The rest of your alphabetic sequence arrays maps seamlessly into this structural pipeline...
  };

  // State tracker holding visible threshold counts dynamically per character block
  const [visibleLimits, setVisibleLimits] = useState({});
  const [searchQuery, setSearchQuery] = useState("");

  const handleLoadMore = (letter) => {
    setVisibleLimits((prev) => ({
      ...prev,
      [letter]: (prev[letter] || 8) + 8
    }));
  };

  const handleScrollToSection = (letter) => {
    const targetElement = document.getElementById(`section-${letter}`);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <div className="bg-[var(--color-mint-bg)]/20 min-h-screen pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* 1. Header & Dynamic Functional Filter Panel */}
        <div className="bg-[var(--color-card-bg)] border border-[var(--color-border-soft)] rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5 relative z-10">
            <span className="text-xs font-bold text-[var(--color-primary-green)] bg-[var(--color-mint-bg)] border border-[var(--color-primary-green)]/10 px-2.5 py-1 rounded-md uppercase tracking-wider inline-block">
              Comprehensive Partner Framework
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-[var(--color-deep-green)] tracking-tight">
              Browse Stores Alphabetically
            </h1>
            <p className="text-xs sm:text-sm text-[var(--color-gray-text)] max-w-xl font-medium">
              Can't find a targeted store? Filter down through our real-time database grid. Every completed transaction plants 10 native trees.
            </p>
          </div>

          {/* Inline Live Search Box */}
          <div className="relative w-full md:w-80 flex-shrink-0 z-10">
            <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[var(--color-gray-text)]" />
            <input 
              type="text" 
              placeholder="Search complete index..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[var(--color-white)] text-sm border border-[var(--color-border-soft)] rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:border-[var(--color-primary-green)] text-[var(--color-dark-text)] shadow-sm"
            />
          </div>
          
          <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-[var(--color-primary-green)]/5 rounded-full blur-3xl pointer-events-none" />
        </div>

        {/* 2. Responsive Alphabetical Sticky Anchor Ribbon Navigation */}
        <div className="bg-[var(--color-white)] border border-[var(--color-border-soft)] p-3 rounded shadow-sm overflow-x-auto sticky top-16 z-30 flex items-center space-x-1.5 scrollbar-none backdrop-blur-md bg-white/95">
          <div className="flex items-center space-x-1.5 px-1 border-r border-[var(--color-border-soft)] pr-3 mr-1 flex-shrink-0 text-[var(--color-deep-green)] text-xs font-black uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5 mr-1 text-[var(--color-primary-green)]" /> Jump To:
          </div>
          {alphabet.map((letter) => {
            const hasData = directoryData[letter] && directoryData[letter].length > 0;
            return (
              <button
                key={letter}
                onClick={() => hasData && handleScrollToSection(letter)}
                disabled={!hasData}
                className={`w-8 h-8 rounded-lg font-bold text-xs flex items-center justify-center flex-shrink-0 transition-all ${
                  hasData 
                    ? "text-[var(--color-deep-green)] hover:bg-[var(--color-primary-green)] hover:text-white cursor-pointer" 
                    : "text-[var(--color-gray-text)]/30 cursor-not-allowed"
                }`}
              >
                {letter}
              </button>
            );
          })}
        </div>

        {/* 3. Stream Filter Stack Grid Rows */}
        <div className="space-y-12">
          {alphabet.map((letter) => {
            const items = directoryData[letter] || [];
            
            // Filter elements based on current live search box state if applicable
            const filteredItems = items.filter(store => 
              store.name.toLowerCase().includes(searchQuery.toLowerCase())
            );

            if (filteredItems.length === 0) return null;

            const limit = visibleLimits[letter] || 8;
            const displayedItems = filteredItems.slice(0, limit);
            const hasMore = filteredItems.length > limit;

            return (
              <div 
                key={letter} 
                id={`section-${letter}`}
                className="bg-[var(--color-white)] border border-[var(--color-border-soft)] rounded-3xl p-6 sm:p-8 shadow-sm space-y-6 scroll-mt-20 mb-5"
              >
                {/* Cluster Label Row indicator */}
                <div className="flex items-center space-x-4 border-b border-[var(--color-border-soft)] pb-3">
                  <div className="w-10 h-10 rounded-xl bg-[var(--color-deep-green)] text-[var(--color-white)] text-base font-black flex items-center justify-center shadow-inner">
                    {letter}
                  </div>
                  <div>
                    <h3 className="text-base font-black text-[var(--color-dark-text)]">Brands Categorized Under '{letter}'</h3>
                    <p className="text-xs text-[var(--color-gray-text)]">{filteredItems.length} active matching sources found</p>
                  </div>
                </div>

                {/* Sub-grid listing items mapping blocks */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {displayedItems.map((store, idx) => (
                    <Link 
                     href={"/single-store"}
                      key={idx}
                      className="p-3 rounded-xl border border-[var(--color-border-soft)] hover:border-[var(--color-primary-green)]/30 bg-[var(--color-card-bg)]/40 hover:bg-[var(--color-white)] transition-all flex items-center justify-between group cursor-pointer"
                    >
                      <div className="flex items-center space-x-3 min-w-0">
                        <div className="w-9 h-9 rounded-lg bg-[var(--color-mint-bg)] text-[var(--color-primary-green)] font-bold text-xs flex items-center justify-center flex-shrink-0">
                          {store.letters}
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-xs font-bold text-[var(--color-dark-text)] truncate group-hover:text-[var(--color-primary-green)] transition-colors">
                            {store.name}
                          </h4>
                          <p className="text-[10px] font-bold text-[var(--color-accent-yellow)] bg-[var(--color-soft-cream)] px-1.5 py-0.5 rounded w-fit mt-0.5">
                            {store.discount}
                          </p>
                        </div>
                      </div>

                      <div className="text-right flex items-center space-x-0.5 text-[10px] font-black text-[var(--color-primary-green)] bg-[var(--color-mint-bg)] py-1 px-1.5 rounded-md flex-shrink-0 ml-2">
                        <TreePine className="w-3 h-3" />
                        <span className="font-mono">+10</span>
                      </div>
                    </Link>
                  ))}
                </div>

                {/* Individual Stream Load More Command Trigger */}
                {hasMore && (
                  <div className="pt-2 text-center">
                    <button
                      onClick={() => handleLoadMore(letter)}
                      className="inline-flex items-center space-x-1 text-xs font-black text-[var(--color-primary-green)] bg-[var(--color-mint-bg)] border border-[var(--color-primary-green)]/10 px-5 py-2.5 rounded-xl hover:bg-[var(--color-primary-green)] hover:text-white transition-all shadow-sm"
                    >
                      <span>Load More Brands for Letter '{letter}'</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

              </div>
            );
          })}
        </div>

        {/* Bottom Verification Meta Segment Help Banner */}
        <div className="bg-[var(--color-soft-cream)]/30 border border-[var(--color-accent-yellow)]/20 rounded-2xl p-4 text-center text-xs text-[var(--color-gray-text)] font-semibold flex flex-col sm:flex-row items-center justify-center gap-2">
          <HelpCircle className="w-4 h-4 text-[var(--color-accent-yellow)] flex-shrink-0" />
          <span>Is your favorite eco-conscious store missing from the index pipeline? Reach out to support to configure referral mapping hooks.</span>
        </div>

      </div>
    </div>
  );
}