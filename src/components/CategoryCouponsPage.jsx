"use client";
import Link from "next/link";

import React, { useState } from "react";
import { TreePine, ShieldCheck, Heart, Share2, Sparkles, Flame, Clock, Filter } from "lucide-react";

export default function CategoryCouponsPage({ categoryData }) {
  // Safe Fallback Data structure mimicking a rich "Eco-Tech & Gadgets" Category from your database
  const currentCategory = categoryData || {
    name: "Eco-Tech & Electronics",
    description: "Discover high-performance gadgets, Energy Star certified hardware, and circular tech devices from brands dedicated to eliminating electronic waste and neutralizing manufacturing footprints.",
    totalCoupons: 14,
    treesPlantedThisMonth: "24,890",
    icon: "⚡"
  };

  // Mock list of coupon cards structured to gracefully fill a 3-column grid
  const initialCoupons = [
    { id: 1, store: "Anker Solar", discount: "20% Off", title: "20% Off Energy-Efficient Solar Chargers & Power Banks", code: "SOLAR20", usersToday: 342, tag: "Trending" },
    { id: 2, store: "Apple Refurbished", discount: "$50 Off", title: "Save $50 on Certified Refurbished MacBooks & iPhones", code: "ECOTECH50", usersToday: 819, tag: "Verified" },
    { id: 3, store: "BackMarket", discount: "15% Deal", title: "Exclusive 15% Student Discount Across Verified Renewed Devices", code: "RENEW15", usersToday: 194, tag: "Exclusive" },
    { id: 4, store: "Samsung Eco", discount: "10% Off", title: "10% Off Galaxy Series with Sustainable Trade-In Trade-Up Program", code: "SAMSUNGECO", usersToday: 512, tag: "Verified" },
    { id: 5, store: "Nimble Tech", discount: "30% Off", title: "30% Off PCR Recycled Plastics Charging Hubs & Cables", code: "NIMBLE30", usersToday: 98, tag: "High Discount" },
    { id: 6, store: "Logitech G", discount: "Free S&H", title: "Free Express Shipping on Carbon-Neutral Certified Gaming Peripherals", code: "NEUTRALSHIP", usersToday: 231, tag: "Verified" },
  ];

  const [favorites, setFavorites] = useState({});
  const [activeTab, setActiveTab] = useState("all"); // "all", "codes", "deals"

  const toggleFavorite = (id) => {
    setFavorites(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="bg-[var(--color-mint-bg)]/10 min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* ================= 1. STUNNING CATEGORY HERO HEADER ================= */}
        <div className="bg-[var(--color-card-bg)] border border-[var(--color-border-soft)] rounded-[2.5rem] p-6 sm:p-10 shadow-xl relative overflow-hidden flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          
          {/* Ambient Decorative Graphic Orbs */}
          <div className="absolute -top-12 -left-12 w-48 h-48 bg-[var(--color-primary-green)]/10 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-[var(--color-accent-yellow)]/5 rounded-full blur-3xl pointer-events-none" />

          {/* Left Block: Icon & Informational Content */}
          <div className="flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-6 relative z-10 max-w-3xl">
            {/* Dynamic Large Category Emblem Ring */}
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-[var(--color-mint-bg)] to-[var(--color-white)] border border-[var(--color-primary-green)]/20 shadow-md flex items-center justify-center text-3xl sm:text-4xl flex-shrink-0 select-none">
              {currentCategory.icon}
            </div>

            <div className="space-y-2">
              <div className="inline-flex items-center space-x-1.5 text-[var(--color-primary-green)] bg-[var(--color-mint-bg)] border border-[var(--color-primary-green)]/10 px-2.5 py-0.5 rounded-md text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" /> Curated Collection
              </div>
              <h1 className="text-2xl sm:text-4xl font-black text-[var(--color-deep-green)] tracking-tight">
                {currentCategory.name} Coupons
              </h1>
              <p className="text-xs sm:text-sm text-[var(--color-gray-text)] leading-relaxed">
                {currentCategory.description}
              </p>
            </div>
          </div>

          {/* Right Block: Dynamic Eco-Tracker Scoreboard Badge */}
          <div className="bg-gradient-to-br from-[var(--color-deep-green)] to-[#0B251A] text-white p-5 rounded-2xl shadow-inner flex flex-row lg:flex-col items-center justify-between lg:justify-center gap-4 lg:text-center min-w-[240px] border border-[var(--color-primary-green)]/20 relative z-10 flex-shrink-0">
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-[var(--color-primary-green)]">Eco System Contribution</p>
              <h4 className="text-xl font-black text-[var(--color-white)] tracking-tight mt-0.5 font-mono">
                {currentCategory.treesPlantedThisMonth} Trees
              </h4>
              <p className="text-[11px] text-[var(--color-gray-text)]/80 mt-0.5">Planted by users in this category this month</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-[var(--color-primary-green)]/20 border border-[var(--color-primary-green)]/30 flex items-center justify-center text-[var(--color-primary-green)] flex-shrink-0">
              <TreePine className="w-5 h-5 animate-bounce" />
            </div>
          </div>

        </div>

        {/* ================= 2. SUB-BAR FILTERS & METRICS ================= */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[var(--color-white)] p-4 rounded-2xl border border-[var(--color-border-soft)] shadow-sm">
          <div className="flex items-center space-x-2 text-xs font-black text-[var(--color-deep-green)] uppercase tracking-wide">
            <Filter className="w-4 h-4 text-[var(--color-primary-green)]" />
            <span>Filter Framework:</span>
          </div>

          <div className="flex space-x-1.5 w-full sm:w-auto">
            {["all", "codes", "deals"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 sm:flex-initial text-xs font-bold px-4 py-2 rounded-xl border transition-all capitalize ${
                  activeTab === tab
                    ? "bg-[var(--color-primary-green)] text-white border-transparent shadow-sm"
                    : "bg-[var(--color-white)] border-[var(--color-border-soft)] hover:bg-[var(--color-mint-bg)]/20 text-[var(--color-gray-text)]"
                }`}
              >
                {tab === "all" ? "All Offers" : tab === "codes" ? "Promo Codes Only" : "Active Deals"}
              </button>
            ))}
          </div>
        </div>

        {/* ================= 3. STUNNING 3-COLUMN COUPON GRID ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {initialCoupons.map((coupon) => (
            <div 
              key={coupon.id}
              className="bg-[var(--color-card-bg)] border border-[var(--color-border-soft)] hover:border-[var(--color-primary-green)]/30 rounded-3xl p-5 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group relative overflow-hidden bg-white"
            >
              
              {/* Card Top Utility Row */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center space-x-2">
                  {/* Brand Profile Placeholder */}
                  <div className="w-7 h-7 rounded-lg bg-[var(--color-mint-bg)] text-[var(--color-primary-green)] text-2xl font-black flex items-center justify-center flex-shrink-0 border border-[var(--color-primary-green)]/10 shadow-sm">
                    <span className="text-[11px] uppercase tracking-tighter">{coupon.store.slice(0,2)}</span>
                  </div>
                  <span className="text-xs font-black text-[var(--color-deep-green)] tracking-tight">
                    {coupon.store}
                  </span>
                </div>

                {/* Status Badging Tags */}
                <span className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                  coupon.tag === "Exclusive" 
                    ? "bg-[var(--color-deep-green)] text-white"
                    : coupon.tag === "Trending"
                    ? "bg-amber-50 border border-amber-200 text-amber-600"
                    : "bg-[var(--color-mint-bg)] text-[var(--color-primary-green)]"
                }`}>
                  {coupon.tag}
                </span>
              </div>

              {/* Main Content Info Block */}
              <div className="space-y-2 flex-1">
                <div className="flex items-baseline space-x-2">
                  <span className="text-xl font-black text-[var(--color-primary-green)] tracking-tight">
                    {coupon.discount}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-[var(--color-dark-text)] leading-snug group-hover:text-[var(--color-primary-green)] transition-colors line-clamp-2">
                  {coupon.title}
                </h3>
              </div>

              {/* Eco Action Metric Callout Bar */}
              <div className="mt-4 bg-[var(--color-mint-bg)]/40 rounded-xl p-2.5 flex items-center justify-between border border-dashed border-[var(--color-primary-green)]/20">
                <div className="flex items-center space-x-1.5 text-[11px] font-bold text-[var(--color-deep-green)]">
                  <TreePine className="w-3.5 h-3.5 text-[var(--color-primary-green)]" />
                  <span>Guaranteed Action:</span>
                </div>
                <span className="text-[10px] font-extrabold font-mono text-[var(--color-white)] bg-[var(--color-primary-green)] px-2 py-0.5 rounded-md shadow-sm">
                  +10 Trees
                </span>
              </div>

              {/* Card Footer Interaction Row */}
              <div className="mt-4 pt-3 border-t border-[var(--color-border-soft)] flex items-center justify-between gap-3">
                
                {/* Meta Verification Tracking Text */}
                <div className="flex items-center space-x-1 text-[10px] text-[var(--color-gray-text)] font-semibold">
                  <Flame className="w-3 h-3 text-amber-500 fill-amber-500" />
                  <span>{coupon.usersToday} claims today</span>
                </div>

                {/* Interaction Action Blocks */}
                <div className="flex items-center space-x-1.5 flex-shrink-0">
                  <button 
                    onClick={() => toggleFavorite(coupon.id)}
                    className={`p-2 rounded-xl border transition-colors ${
                      favorites[coupon.id]
                        ? "bg-rose-50 border-rose-200 text-rose-500"
                        : "bg-[var(--color-white)] border-[var(--color-border-soft)] text-[var(--color-gray-text)] hover:text-rose-500"
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${favorites[coupon.id] ? "fill-rose-500" : ""}`} />
                  </button>
                  
                  {/* Primary Trigger Button Action */}
                  <Link
                    href={"/single-store"}
                    className="bg-[var(--color-deep-green)] hover:bg-[var(--color-primary-green)] text-white text-[11px] font-black tracking-wide uppercase px-3 py-2 rounded-xl shadow-md transition-all flex items-center space-x-1">
                    <span>Get Code</span>
                  </Link>
                </div>

              </div>

            </div>
          ))}
        </div>

        {/* ================= 4. BOTTOM VALUE GUARANTEE ASSURANCE ================= */}
        <div className="bg-[var(--color-soft-cream)]/40 border border-[var(--color-accent-yellow)]/20 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-[var(--color-gray-text)]">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-[var(--color-primary-green)] flex-shrink-0" />
            <span>All codes mapped above are actively verified against merchant affiliate frameworks down to real-time sync windows.</span>
          </div>
          <div className="flex items-center space-x-1 text-[10px] font-black text-[var(--color-deep-green)] uppercase bg-white border px-2.5 py-1 rounded-md shadow-sm">
            <Clock className="w-3.5 h-3.5 text-[var(--color-primary-green)]" />
            <span>Next Refresh Cycle: 10 Mins</span>
          </div>
        </div>

      </div>
    </div>
  );
}