"use client";

import React, { useState } from "react";
import { 
  Laptop, Bike, Shirt, ShoppingBag, HeartPulse, Plane, 
  Home, Sparkles, Search, TreePine, ArrowUpRight, TrendingUp 
} from "lucide-react";
import Link from "next/link";
export default function AllCategoriesGrid() {
  const [searchQuery, setSearchQuery] = useState("");

  // Comprehensive static database configuration for categories mapping customized icons
  const categoriesData = [
    { name: "Electronics & Tech", description: "Energy Star hardware, certified renewed smartphones, and eco-peripherals.", count: 42, planted: "24K", icon: Laptop, color: "from-blue-500 to-indigo-600" },
    { name: "Sports & Outdoors", description: "Recycled performance activewear, sustainable camping gear, and circular bicycles.", count: 28, planted: "18K", icon: Bike, color: "from-emerald-500 to-teal-600" },
    { name: "Fashion & Apparel", description: "Organic cotton textiles, fair-trade garments, and ethical footwear choices.", count: 56, planted: "31K", icon: Shirt, color: "from-rose-500 to-pink-600" },
    { name: "Eco Ecommerce", description: "Zero-waste marketplaces, plastic-free essentials, and green shipping partners.", count: 35, planted: "19K", icon: ShoppingBag, color: "from-amber-500 to-orange-600" },
    { name: "Health & Beauty", description: "Cruelty-free cosmetics, biodegradable packaging, and organic supplements.", count: 22, planted: "12K", icon: HeartPulse, color: "from-purple-500 to-violet-600" },
    { name: "Travel & Leisure", description: "Carbon-offset hotel bookings, eco-resorts, and sustainable luggage solutions.", count: 19, planted: "9K", icon: Plane, color: "from-sky-500 to-blue-600" },
    { name: "Home & Living", description: "Sustainably sourced furniture, solar appliances, and non-toxic cleaning formulas.", count: 31, planted: "15K", icon: Home, color: "from-lime-600 to-green-700" },
    { name: "Gifts & Novelties", description: "Upcycled artisanal goods, tree-planting certificates, and circular wrap supplies.", count: 14, planted: "6K", icon: Sparkles, color: "from-fuchsia-500 to-purple-600" }
  ];

  // Live client-side filtering matrix
  const filteredCategories = categoriesData.filter((cat) =>
    cat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-[var(--color-mint-bg)]/10 min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* ================= 1. SECTION HEADER WITH SEARCH ACTIVATION ================= */}
        <div className="bg-[var(--color-card-bg)] border border-[var(--color-border-soft)] rounded-[2rem] p-6 sm:p-8 shadow-xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1 relative z-10">
            <div className="inline-flex items-center gap-2 text-[var(--color-primary-green)] bg-[var(--color-mint-bg)] border border-[var(--color-primary-green)]/10 px-2.5 py-0.5 rounded-md text-xs font-bold uppercase tracking-wider">
              <TrendingUp className="w-3.5 h-3.5" /> High Impact Deals
            </div>
            <h1 className="text-2xl sm:text-4xl font-bold text-[var(--color-deep-green)] tracking-tight">
              Explore Coupon Categories
            </h1>
            <p className="text-xs sm:text-sm text-[var(--color-gray-text)] font-medium">
              Browse through curated global sectors. Shop vouchers to fund native forests effortlessly.
            </p>
          </div>

          {/* Quick Search Filtering Box */}
          <div className="relative w-full md:w-72 flex-shrink-0 z-10">
            <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[var(--color-gray-text)]" />
            <input
              type="text"
              placeholder="Search active sectors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[var(--color-white)] text-xs font-medium border border-[var(--color-border-soft)] rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:border-[var(--color-primary-green)] text-[var(--color-dark-text)] shadow-sm"
            />
          </div>

          <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-[var(--color-primary-green)]/5 rounded-full blur-3xl pointer-events-none" />
        </div>

        {/* ================= 2. STUNNING DYNAMIC RESPONSIVE GRID ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCategories.map((category, index) => {
            const IconComponent = category.icon;

            return (
              <Link
                href={"category/single"}
                key={index}
                className="bg-[var(--color-card-bg)] border border-[var(--color-border-soft)] hover:border-[var(--color-primary-green)]/30 rounded-2xl p-5 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group cursor-pointer relative overflow-hidden bg-white"
              >
                {/* Decorative Internal Glow Patch */}
                <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl ${category.color} opacity-[0.02] group-hover:opacity-[0.07] transition-opacity rounded-bl-[5rem] pointer-events-none`} />

                {/* Card Main Profile Data Frame */}
                <div className="space-y-4">
                  
                  {/* Top Row: Category Emblem Box & Dynamic Counts */}
                  <div className="flex items-start justify-between gap-4">
                    {/* Premium Styled Gradient Icon Shell */}
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} text-white shadow-md flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                      <IconComponent className="w-5 h-5 stroke-[2.25]" />
                    </div>

                    {/* Offer Count Bubble */}
                    <span className="text-[11px] font-extrabold text-[var(--color-primary-green)] bg-[var(--color-mint-bg)] border border-[var(--color-primary-green)]/10 px-2.5 py-1 rounded-lg">
                      {category.count} Active Offers
                    </span>
                  </div>

                  {/* Core Content Titles */}
                  <div className="space-y-1.5">
                    <h3 className="text-base font-black text-[var(--color-dark-text)] group-hover:text-[var(--color-primary-green)] transition-colors tracking-tight flex items-center gap-1">
                      <span>{category.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-[var(--color-primary-green)]" />
                    </h3>
                    <p className="text-xs text-[var(--color-gray-text)] leading-relaxed line-clamp-3 font-medium">
                      {category.description}
                    </p>
                  </div>
                </div>

                {/* Card Bottom Meta Footer Row: Verified Eco Impact */}
                <div className="mt-5 pt-3.5 border-t border-[var(--color-border-soft)] flex items-center justify-between text-[11px]">
                  <span className="text-[var(--color-gray-text)] font-semibold">Community Impact:</span>
                  
                  <div className="flex items-center space-x-1 font-black text-[var(--color-deep-green)] bg-[var(--color-soft-cream)] px-2 py-1 rounded-md border border-[var(--color-accent-yellow)]/20 shadow-sm">
                    <TreePine className="w-3.5 h-3.5 text-[var(--color-primary-green)]" />
                    <span className="font-mono">{category.planted} Trees</span>
                  </div>
                </div>

              </Link>
            );
          })}
        </div>

        {/* Empty Search Fallback State */}
        {filteredCategories.length === 0 && (
          <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-[var(--color-border-soft)] max-w-md mx-auto">
            <p className="text-xs font-bold text-[var(--color-gray-text)]">No categories found matching your query details.</p>
          </div>
        )}

      </div>
    </div>
  );
}