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
import CategorySidebar from "./CategorySidebar";
import YouMayAlsoLikeSidebar from "./YouMayAlsoLikeSidebar";
import StoreHero from "./StoreHero";
import AboutStrAside from "./AboutStrAside";
import WhyShopAside from "./WhyShopAside";
import SavingTipsAside from "./SavindTipsAside";
import RelatedStores from "./RelatedStores";
import MakesImpact from "./MakesImpact";
import AsideStoreReview from "./AsideStoreReview";
import CouponHighlight from "./CouponHighlight";
import { parseStoreDescription, resolveMoneySavingTips } from "@/lib/storeDescription";

export default function SingleStorePage({
  store,
  coupons = [],
  faqs = [],
  related = [],
  popularStores = [],
  nearbyCategories = [],
  latestStores = [],
}) {
  const sections = parseStoreDescription(store.description || "");
  const couponHighlights = sections.currentCouponHighlights?.listItems || [];
  const moneySavingTips = resolveMoneySavingTips(sections.moneySavingTips);
  const whyShopPoints = (sections.whyShop?.paragraphs || []).filter(Boolean);
  const aboutFallback = store.short_description || "";
  const incrementAmount = Number(store.trees_per_order) > 0 ? Number(store.trees_per_order) : 10;
  const [treesPlanted, setTreesPlanted] = useState(Number(store.trees_planted) || 0);

  async function handleGetCode() {
    setTreesPlanted((current) => current + incrementAmount);

    try {
      const response = await fetch(`/api/stores/${encodeURIComponent(store.slug)}/trees`, {
        method: "POST",
      });
      if (!response.ok) return;
      const payload = await response.json();
      const nextCount = Number(payload?.data?.trees_planted);
      if (Number.isFinite(nextCount)) setTreesPlanted(nextCount);
    } catch {
      // Keep the optimistic count if the increment request fails.
    }
  }

  return (
    <div className="min-h-screen bg-[var(--color-mint-bg)]/20 pt-20 pb-20">
       <StoreHero storeName={store.name} logoSrc={store.logo_url} storeUrl={store.affiliate_url || store.website_url} description={store.short_description} treesPlanted={treesPlanted} categories={store.categories}/>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        
       

        {/* 3. Main Two-Column Architecture Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* LEFT BLOCK: Coupons & FAQs (8 Columns on Desktop) */}
          <main className="md:col-span-8 space-y-12">
            
            {/* Coupons Section */}
            <div className="space-y-3 md:-mt-20">
              <Coupon storeName={store.name} coupons={coupons} onGetCode={handleGetCode}/>
            </div>
            {/* About page */}
            <AboutStore storeName={store.name} rawHtmlContent={store.description} lastUpdated={store.about_updated_at} sections={sections}/>
            {couponHighlights.length > 0 && (
              <CouponHighlight title="Current Coupon Highlights" items={couponHighlights} />
            )}

          </main>

          {/* ASIDE BLOCK: Related Stores (4 Columns on Desktop) */}
          <aside className="md:col-span-4 md:space-y-4 space-y-3">
            <AboutStrAside
              storeName={store.name}
              description={aboutFallback}
              establishedYear={store.established_year}
              headquarters={store.headquarters}
              categories={store.categories}
              acceptedPaymentMethods={store.paymentMethods}
              sections={sections}
              contact={sections.contact?.text || sections.contact?.paragraphs?.[0] || ""}
            />
            <AsideStoreReview rating={store.rating} reviewCount={store.review_count} couponCount={coupons.length} verificationFrequency={store.verification_frequency} verificationNote={store.verification_note} treesPlanted={treesPlanted}/>
            <WhyShopAside points={whyShopPoints}/>
            <SavingTipsAside storeName={store.name} tips={moneySavingTips}/>
            
            <PopularStoresSidebar stores={popularStores.length ? popularStores : related}/>
            <CategorySidebar categories={nearbyCategories}/>
            <YouMayAlsoLikeSidebar stores={latestStores}/>
          </aside>

        </div>
        {/* Stunning Accordion FAQs Section */}
        <div className="mt-4">
            <StoreFaqs faqs={faqs}/>
        </div>
        <RelatedStores stores={related}/>
        <MakesImpact treesPlanted={treesPlanted} storeName={store.name}/>

      </div>
    </div>
  );
}
