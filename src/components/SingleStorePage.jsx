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
import CouponHighlight from "./CouponHighlight";
import { parseStoreDescription } from "@/lib/storeDescription";

export default function SingleStorePage({ store, coupons = [], faqs = [], related = [] }) {
  const sections = parseStoreDescription(store.description || "");
  const couponHighlights = sections.currentCouponHighlights?.listItems || [];
  const moneySavingTips = (sections.moneySavingTips?.listItems || []).map((item, index) => ({
    title: item,
    description: index % 2 === 0 ? "Smart way to save more" : "A simple habit that adds up over time",
    icon: null,
  }));
  const whyShopPoints = (sections.whyShop?.paragraphs || []).filter(Boolean);

  return (
    <div className="min-h-screen bg-[var(--color-mint-bg)]/20 pt-20 pb-20">
       <StoreHero storeName={store.name} logoSrc={store.logo_url} storeUrl={store.affiliate_url || store.website_url} description={store.short_description} treesPlanted={store.trees_planted}/>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        
       

        {/* 3. Main Two-Column Architecture Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* LEFT BLOCK: Coupons & FAQs (8 Columns on Desktop) */}
          <main className="md:col-span-8 space-y-12">
            
            {/* Coupons Section */}
            <div className="space-y-3 md:-mt-20">
              {/* <div className="flex items-center space-x-2">
                <Gift className="w-5 h-5 text-[var(--color-primary-green)]" />
                <h2 className="text-xl font-bold text-[var(--color-deep-green)] tracking-tight">
                  Available Coupons & Deals
                </h2>
              </div> */}

              <Coupon storeName={store.name} coupons={coupons}/>
            </div>
            {/* About page */}
            <AboutStore storeName={store.name} rawHtmlContent={store.description} lastUpdated={store.about_updated_at} sections={sections}/>
            {couponHighlights.length > 0 && (
              <CouponHighlight title="Current Coupon Highlights" items={couponHighlights} />
            )}

          </main>

          {/* ASIDE BLOCK: Related Stores (4 Columns on Desktop) */}
          <aside className="md:col-span-4 md:space-y-4 space-y-3">
            <AboutStrAside storeName={store.name} description={store.short_description} establishedYear={store.established_year} headquarters={store.headquarters} categories={store.categories} acceptedPaymentMethods={store.paymentMethods} sections={sections}/>
            <AsideStoreReview rating={store.rating} reviewCount={store.review_count} couponCount={coupons.length} verificationFrequency={store.verification_frequency} verificationNote={store.verification_note} treesPlanted={store.trees_planted}/>
            <WhyShopAside points={whyShopPoints}/>
            <SavingTipsAside storeName={store.name} tips={moneySavingTips}/>
            
            {/* popular store */}
            <PopularStoresSidebar stores={related}/>
          </aside>

        </div>
        {/* Stunning Accordion FAQs Section */}
        <div className="mt-4">
            <StoreFaqs faqs={faqs}/>
        </div>
        <RelatedStores stores={related}/>
        <MakesImpact treesPlanted={store.trees_planted} storeName={store.name}/>

      </div>
    </div>
  );
}
