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
import StoreHero from "./StoreHero";
import AboutStrAside from "./AboutStrAside";
import WhyShopAside from "./WhyShopAside";
import SavingTipsAside from "./SavindTipsAside";
import RelatedStores from "./RelatedStores";
import MakesImpact from "./MakesImpact";
import AsideStoreReview from "./AsideStoreReview";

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
       <StoreHero/>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        
       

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
            
            

          </main>

          {/* ASIDE BLOCK: Related Stores (4 Columns on Desktop) */}
          <aside className="lg:col-span-4 space-y-6">
            <AboutStrAside/>
            <AsideStoreReview/>
            <WhyShopAside/>
            <SavingTipsAside/>
            
            {/* popular store */}
            <PopularStoresSidebar/>
          </aside>

        </div>
        {/* Stunning Accordion FAQs Section */}
        <div className="mt-4">
            <StoreFaqs/>
        </div>
        <RelatedStores/>
        <MakesImpact/>

      </div>
    </div>
  );
}