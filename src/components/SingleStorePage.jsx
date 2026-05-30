"use client";

import React, { useState } from "react";
import { 
  ChevronRight, 
  Home, 
  Gift, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  Building2, 
  ShieldCheck, 
  ArrowRight,
  TrendingUp
} from "lucide-react";
import Coupon from "./Coupon";
import StoreFaqs from "./StoreFaqs";
import AboutStore from "./AboutStore";
import CouponSummary from "./CouponSummary";
import PopularStoresSidebar from "./PopularStoresSidebar";

export default function SingleStorePage() {

  // Mock Data for the selected brand
  const store = {
    name: "Nike Sustainable",
    logoLetters: "NK",
    category: "Eco-Fashion & Footwear",
    rating: "4.9 (1,240 votes)",
    description: "Nike Sustainable offers high-performance athletic gear crafted with at least 20% recycled content by weight. Shop their classic silhouettes redesigned with carbon-conscious engineering choices that perfectly match the Enviroon mission.",
    totalTreesPlanted: "45,210 Trees Planted through Enviroon"
  };



  

  // Mock Data for Sidebar (Related Stores)
  const relatedStores = [
    { name: "Patagonia Eco", discount: "Up to 40% Off", trees: "+10 Trees", letters: "PT" },
    { name: "Allbirds Footwear", discount: "Exclusive 15% Off", trees: "+10 Trees", letters: "AB" },
    { name: "Tentree Apparel", discount: "Buy 1 Get 1 Deal", trees: "+10 Trees", letters: "TT" }
  ];

  return (
    <div className="min-h-screen bg-[var(--color-mint-bg)]/20 pt-20 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 1. Breadcrumb Navigation */}
        <nav className="flex items-center space-x-2 text-xs font-semibold text-[var(--color-gray-text)] mb-6 bg-[var(--color-white)] py-3 px-5 rounded-full border border-[var(--color-border-soft)] w-fit shadow-sm">
          <a href="#" className="flex items-center hover:text-[var(--color-primary-green)] transition-colors">
            <Home className="w-3.5 h-3.5 mr-1" /> Home
          </a>
          <ChevronRight className="w-3 h-3 text-[var(--color-border-soft)]" />
          <a href="#" className="hover:text-[var(--color-primary-green)] transition-colors">Stores</a>
          <ChevronRight className="w-3 h-3 text-[var(--color-border-soft)]" />
          <span className="text-[var(--color-deep-green)] font-bold">{store.name}</span>
        </nav>

        {/* 2. Store Premium Header Card */}
        <div className="bg-[var(--color-card-bg)] rounded-xl border border-[var(--color-border-soft)] p-4 shadow-xl mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-primary-green)]/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8 relative z-10">
            {/* Brand Logo Placeholder Box */}
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-[var(--color-deep-green)] text-[var(--color-white)] flex items-center justify-center font-black text-3xl sm:text-4xl shadow-md flex-shrink-0 border-4 border-[var(--color-mint-bg)]">
              {store.logoLetters}
            </div>

            {/* Brand Core Identity Text */}
            <div className="text-center md:text-left space-y-3 flex-1">
              <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 justify-center md:justify-start">
                <h1 className="text-2xl sm:text-3xl font-black text-[var(--color-deep-green)] tracking-tight">{store.name}</h1>
                <span className="bg-[var(--color-mint-bg)] text-[var(--color-primary-green)] border border-[var(--color-primary-green)]/10 text-xs font-bold px-3 py-1 rounded-full flex items-center">
                  <ShieldCheck className="w-3.5 h-3.5 mr-1" /> 10 Trees Guaranteed
                </span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-[var(--color-primary-green)] uppercase tracking-wider">{store.category}</p>
              <p className="text-sm text-[var(--color-gray-text)] leading-relaxed max-w-3xl">{store.description}</p>
              
              {/* Micro Performance Data Line */}
              <div className="pt-2 flex flex-wrap justify-center md:justify-start gap-4 text-xs font-bold text-[var(--color-dark-text)]">
                <span className="flex items-center text-[var(--color-primary-green)] bg-[var(--color-mint-bg)]/50 px-3 py-1.5 rounded-xl border border-[var(--color-border-soft)]">
                  <TrendingUp className="w-4 h-4 mr-1.5" /> {store.totalTreesPlanted}
                </span>
                <span className="text-[var(--color-gray-text)] self-center">★ {store.rating}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Main Two-Column Architecture Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT BLOCK: Coupons & FAQs (8 Columns on Desktop) */}
          <main className="lg:col-span-8 space-y-12">
            
            {/* Coupons Section */}
            <div className="space-y-6">
              <div className="flex items-center space-x-2">
                <Gift className="w-5 h-5 text-[var(--color-primary-green)]" />
                <h2 className="text-xl font-extrabold text-[var(--color-deep-green)] tracking-tight">
                  Available Coupons & Planting Activators
                </h2>
              </div>

               <Coupon/>
            </div>
            {/* About page */}
            <AboutStore/>
            {/* Stunning Accordion FAQs Section */}
            <StoreFaqs/>
            <CouponSummary/>

          </main>

          {/* ASIDE BLOCK: Related Stores (4 Columns on Desktop) */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-[var(--color-white)] border border-[var(--color-border-soft)] rounded-3xl p-6 shadow-sm space-y-5">
              
              <div className="border-b border-[var(--color-border-soft)] pb-3">
                <h3 className="text-sm font-black text-[var(--color-deep-green)] uppercase tracking-wider flex items-center">
                  <Building2 className="w-4 h-4 mr-2 text-[var(--color-accent-yellow)]" /> Related Eco Brands
                </h3>
                <p className="text-xs text-[var(--color-gray-text)] mt-0.5">Alternative options that plant 10 trees</p>
              </div>

              {/* Related Stores Stack */}
              <div className="space-y-3">
                {relatedStores.map((item, idx) => (
                  <div 
                    key={idx} 
                    className="p-3 rounded-xl border border-[var(--color-border-soft)] hover:border-[var(--color-primary-green)]/30 transition-all bg-[var(--color-white)] flex items-center justify-between group cursor-pointer"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-lg bg-[var(--color-mint-bg)] text-[var(--color-primary-green)] font-bold text-xs flex items-center justify-center flex-shrink-0">
                        {item.letters}
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-[var(--color-dark-text)] group-hover:text-[var(--color-primary-green)] transition-colors">
                          {item.name}
                        </h4>
                        <p className="text-[11px] font-semibold text-[var(--color-accent-yellow)] bg-[var(--color-soft-cream)] px-1.5 py-0.5 rounded w-fit mt-0.5">
                          {item.discount}
                        </p>
                      </div>
                    </div>

                    <div className="text-right flex items-center space-x-1 text-[10px] font-black text-[var(--color-primary-green)] bg-[var(--color-mint-bg)] py-1.5 px-2.5 rounded-lg border border-[var(--color-primary-green)]/10">
                      <span>{item.trees}</span>
                      <ArrowRight className="w-3 h-3 transform group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                ))}
              </div>

              {/* Small Context Banner Inside Sidebar */}
              <div className="bg-[var(--color-deep-green)] text-[var(--color-white)] p-4 rounded-2xl text-center space-y-2 relative overflow-hidden">
                <div className="absolute inset-0 bg-[var(--color-primary-green)]/10 pointer-events-none" />
                <p className="text-xs font-bold text-[var(--color-soft-cream)]">Missing a brand?</p>
                <p className="text-[11px] text-[var(--color-mint-bg)]/70">Let us know which company you want integrated next into our 10-tree framework!</p>
                <button className="text-[10px] font-bold text-[var(--color-accent-yellow)] underline hover:text-[var(--color-white)] transition-colors block mx-auto">
                  Suggest a Partner Brand
                </button>
              </div>

            </div>
            {/* popular store */}
            <PopularStoresSidebar/>
          </aside>

        </div>

      </div>
    </div>
  );
}