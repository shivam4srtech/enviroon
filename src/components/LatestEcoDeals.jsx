"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { TreePine, Clock, ArrowRight, Sparkles, Heart, Share2, ShieldCheck } from "lucide-react";

export default function EcoDealsGrid() {
  const [favorites, setFavorites] = useState({});
  const [timeLeft, setTimeLeft] = useState("04:18:42");

  // Live countdown loop for high-conversion urgency
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const hours = 23 - now.getHours();
      const minutes = 59 - now.getMinutes();
      const seconds = 59 - now.getSeconds();
      setTimeLeft(
        `${hours.toString().padStart(2, "0")}:${minutes
          .toString()
          .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`
      );
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // 8-item dataset perfectly balanced to fill exactly two 4-column desktop rows cleanly
  const latestDeals = [
    { id: 1, store: "Patagonia", discount: "30% OFF", title: "Recycled Down Jackets & Parkas", code: "RECYCLE30", category: "Apparel", trees: 12 },
    { id: 2, store: "Anker Eco", discount: "25% OFF", title: "Bio-Based USB-C Charging Cables", code: "BIOANKER", category: "Tech", trees: 8 },
    { id: 3, store: "Allbirds", discount: "$20 OFF", title: "Sugarcane-Based SweetFoam Slides", code: "SWEETFOOT", category: "Shoes", trees: 10 },
    { id: 4, store: "Pela Case", discount: "BOGO", title: "100% Compostable Phone Cases", code: "PELAFREE", category: "Gadgets", trees: 15 },
    { id: 5, store: "SodaStream", discount: "15% OFF", title: "Terra Sparkling Water Makers", code: "BUBBLING", category: "Kitchen", trees: 9 },
    { id: 6, store: "Lush Eco", discount: "Free Gift", title: "Packaging-Free Shampoo Bars", code: "NAKEDHAIR", category: "Beauty", trees: 6 },
    { id: 7, store: "Hydro Flask", discount: "20% OFF", title: "TempShield Insulated Bottles", code: "REUSE20", category: "Gear", trees: 10 },
    { id: 8, store: "Refurbed", discount: "$50 OFF", title: "Certified Renewed Tablets & Laptops", code: "GREENGRID", category: "Tech", trees: 20 },
  ];

  const toggleFavorite = (id) => {
    setFavorites(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="ecoDeals" className="bg-[var(--color-mint-bg)]/10 min-h-screen py-10 pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* ================= 1. SECTION HEADER ================= */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--color-border-soft)] pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-1.5 text-xs font-black uppercase tracking-wider text-[var(--color-primary-green)] bg-[var(--color-mint-bg)] border border-[var(--color-primary-green)]/10 px-2.5 py-1 rounded-md">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <span>Trending Flash Offers</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[var(--color-deep-green)] tracking-tight">
              Latest Premium Eco Deals
            </h2>
          </div>

          {/* Global Flash Timer */}
          <div className="flex items-center space-x-2 bg-stone-900 text-white px-4 py-2 rounded-xl text-xs font-bold font-mono shadow-md w-fit">
            <Clock className="w-4 h-4 text-amber-400 animate-pulse" />
            <span className="text-stone-400 uppercase tracking-wider text-[10px]">Ends In:</span>
            <span className="text-amber-400 tracking-widest">{timeLeft}</span>
          </div>
        </div>

        {/* ================= 2. AUTHENTIC 4-COLUMN RESPONSIVE GRID ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {latestDeals.map((deal) => (
            <div 
              key={deal.id}
              className="bg-white border border-[var(--color-border-soft)] hover:border-[var(--color-primary-green)]/30 rounded-2xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
            >
              
              {/* Card Top Badging Row */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-extrabold text-[var(--color-primary-green)] bg-[var(--color-mint-bg)] border border-[var(--color-primary-green)]/10 px-2 py-0.5 rounded-md uppercase">
                    {deal.category}
                  </span>
                  
                  <div className="flex items-center space-x-1">
                    <button 
                      onClick={() => toggleFavorite(deal.id)}
                      className={`p-1.5 rounded-lg border transition-colors ${
                        favorites[deal.id]
                          ? "bg-rose-50 border-rose-200 text-rose-500"
                          : "bg-white border-[var(--color-border-soft)] text-stone-400 hover:text-rose-500"
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${favorites[deal.id] ? "fill-rose-500" : ""}`} />
                    </button>
                  </div>
                </div>

                {/* Main Offer Metadata */}
                <div className="space-y-1">
                  <p className="text-xs font-black text-stone-400 uppercase tracking-tight">{deal.store}</p>
                  <h3 className="text-lg font-black text-[var(--color-primary-green)] tracking-tight leading-none">
                    {deal.discount}
                  </h3>
                  <h4 className="text-xs font-bold text-stone-800 leading-snug tracking-tight group-hover:text-[var(--color-deep-green)] transition-colors line-clamp-2 pt-1">
                    {deal.title}
                  </h4>
                </div>
              </div>

              {/* Bottom Interactive Area */}
              <div className="mt-4 pt-3 border-t border-dashed border-[var(--color-border-soft)] space-y-3">
                
                {/* Micro Tree Offset Counter */}
                <div className="flex items-center justify-between bg-[var(--color-mint-bg)]/40 px-2.5 py-1.5 rounded-xl border border-[var(--color-primary-green)]/5">
                  <div className="flex items-center space-x-1.5 text-[10px] font-bold text-[var(--color-deep-green)]">
                    <TreePine className="w-3.5 h-3.5 text-[var(--color-primary-green)]" />
                    <span>Impact Wallet:</span>
                  </div>
                  <span className="text-[10px] font-black text-white bg-[var(--color-primary-green)] px-1.5 py-0.5 rounded-md font-mono">
                    +{deal.trees} Trees
                  </span>
                </div>

                {/* High-Conversion Claim Trigger Button */}
                <Link
                  href={"/single-store"}
                  className="w-full bg-[var(--color-deep-green)] hover:bg-[var(--color-primary-green)] group-hover:bg-[var(--color-primary-green)] text-white text-[11px] font-black uppercase tracking-wide py-2.5 rounded-xl shadow-sm transition-all flex items-center justify-center space-x-1.5">
                  <span>Get Coupon</span>
                  <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>

            </div>
          ))}
        </div>

        {/* ================= 3. CONFIDENCE FLAG FOOTER BAR ================= */}
        <div className="bg-white border border-[var(--color-border-soft)] rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-bold text-stone-500">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-[var(--color-primary-green)] flex-shrink-0" />
            <span>Every voucher code claimed is processed automatically over secure affiliate channels to seed active reforestation quadrants.</span>
          </div>
        </div>

      </div>
    </section>
  );
}