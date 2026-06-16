"use client";

import React, { useState, useMemo } from "react";
import { 
  History, 
  Image as ImageIcon, 
  ShieldCheck, 
  FileText, 
  ChevronDown, 
  Users, 
  Tag, 
  Sparkles, 
  TrendingDown, 
  Truck, 
  Store, 
  Layers 
} from "lucide-react";
import CouponModal from "./CouponModal";
import TopStoresWidget from "./TopStoresWidget";
import AboutCouponsWidget from "./AboutCouponsWidget";
import ImpactPromise from "./ImpactPromise";
import MakesImpact from "./MakesImpact";
import Pagination from "./Pagination";


export default function CategoryCoupon() {
  // Navigation categories sourced to match image_f9bc89.jpg
  const filterCategories = [
    { id: "all", name: "All Offers", icon: Layers },
    { id: "featured", name: "Featured Deals", icon: Sparkles },
    { id: "discounts", name: "Top Discounts", icon: TrendingDown },
    { id: "shipping", name: "Free Shipping", icon: Truck },
    { id: "instore", name: "In-Store Deals", icon: Store }
  ];

  // Core structured database matching image_f9bc89.jpg layout requirements
  const initialCoupons = [
    {
      id: 1,
      storeName: "Amazon",
      logo: "/images/amazon_logo.svg",
      category: "featured",
      isFeatured: true,
      title: "10% Off Your Order",
      description: "Save 10% on eligible items sitewide.",
      usedToday: "1.2k used today",
      ctaText: "Get Code",
      code: "SAVE10",
      historyText: "'SAVE10' promo code was used by shoppers 2 hours ago and worked perfectly.",
      addedBy: "Enviroon Reforest Team"
    },
    {
      id: 2,
      storeName: "Walmart",
      logo: "/images/walmart_logo.png",
      category: "discounts",
      isFeatured: false,
      title: "15% Off Orders $50+",
      description: "Get 15% off when you spend $50 or more.",
      usedToday: "892 used today",
      ctaText: "Get Code",
      code: "SAVE15",
      historyText: "'SAVE15' was verified active by our team checkout scanners this morning.",
      addedBy: "Coupon Experts"
    },
    {
      id: 3,
      storeName: "Target",
      logo: "/images/target_logo.svg",
      category: "featured",
      isFeatured: false,
      title: "20% Off Select Home Items",
      description: "Save 20% on select home essentials.",
      usedToday: "654 used today",
      ctaText: "Get Code",
      code: "HOME20",
      historyText: "'HOME20' code triggered a successful markdown test today.",
      addedBy: "System Core Analytics"
    },
    {
      id: 4,
      storeName: "Best Buy",
      logo: "/images/best_buy_logo.svg",
      category: "discounts",
      isFeatured: false,
      title: "$20 Off $200+",
      description: "Take $20 off when you spend $200 or more.",
      usedToday: "521 used today",
      ctaText: "Get Code",
      code: "SAVE20",
      historyText: "'SAVE20' validated instantly on electronics and peripheral hardware groups.",
      addedBy: "Enviroon Core Dev"
    },
    {
      id: 5,
      storeName: "Nike",
      logo: "/images/neke_logo.svg",
      category: "shipping",
      isFeatured: false,
      title: "Free Shipping on Orders $75+",
      description: "Get free shipping on all orders over $75.",
      usedToday: "376 used today",
      ctaText: "View Deal",
      code: "FREESHIP",
      historyText: "Automatic shipping credit applies smoothly when target order threshold is attained.",
      addedBy: "Logistics Sync Team"
    }
  ];

  const [activeCategory, setActiveCategory] = useState("all");
  const [activeModalCoupon, setActiveModalCoupon] = useState(null);
  
  // Independent expanded state management tracking sets
  const [expandedCardId, setExpandedCardId] = useState(null);
  const [activeSubSection, setActiveSubSection] = useState({});

  // Dynamic filter compute stage
  const filteredCoupons = useMemo(() => {
    if (activeCategory === "all") return initialCoupons;
    return initialCoupons.filter(item => item.category === activeCategory);
  }, [activeCategory]);

  const toggleMainDetails = (couponId) => {
    if (expandedCardId === couponId) {
      setExpandedCardId(null);
    } else {
      setExpandedCardId(couponId);
      // Initialize tab fallback to history section instantly if empty
      if (!activeSubSection[couponId]) {
        setActiveSubSection(prev => ({ ...prev, [couponId]: "history" }));
      }
    }
  };

  const setSubTab = (couponId, tabKey) => {
    setActiveSubSection(prev => ({ ...prev, [couponId]: tabKey }));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* ================= LEFT ASIDE PANEL: CATEGORY SELECTOR LAYER ================= */}
        <aside className="lg:col-span-3 space-y-6 w-full">
          <div className="bg-white border border-stone-200/80 rounded-2xl p-4 shadow-3xs text-left">
            <h3 className="text-xs font-black text-stone-400 uppercase tracking-wider mb-3 px-2">
              Categories
            </h3>
            <nav className="space-y-1">
              {filterCategories.map((cat) => {
                const IconComponent = cat.icon;
                const isSelected = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setActiveCategory(cat.id);
                      setExpandedCardId(null); // Close active grids upon shift
                    }}
                    className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all ${
                      isSelected 
                        ? "bg-[#EAF7EF] text-[var(--color-primary-green)] shadow-3xs" 
                        : "text-stone-600 hover:bg-stone-50 hover:text-stone-900"
                    }`}
                  >
                    <IconComponent className={`w-4 h-4 ${isSelected ? "text-[var(--color-primary-green)]" : "text-stone-400"}`} />
                    <span>{cat.name}</span>
                  </button>
                );
              })}
            </nav>
          </div>
          <TopStoresWidget/>
          <AboutCouponsWidget/>
         
        </aside>

        {/* ================= RIGHT MAIN REGION: RESPONSIVE COUPON FEED ================= */}
        <main className="lg:col-span-9 space-y-4 w-full">
          
          {/* Diagnostic Feed Stats Indicator Frame matching image_f9bc89.jpg */}
          <div className="flex items-center justify-between text-xs text-stone-500 font-bold px-1">
            <span>Showing 1-{filteredCoupons.length} of {filteredCoupons.length} offers</span>
            <div className="flex items-center space-x-1.5 text-stone-400 font-semibold">
              <span>Sort by:</span>
              <span className="text-stone-700 font-bold bg-white px-2 py-1 rounded-md border border-stone-200/60 shadow-3xs cursor-pointer flex items-center gap-1">
                Most Popular <ChevronDown className="w-3 h-3" />
              </span>
            </div>
          </div>

          {filteredCoupons.length === 0 ? (
            <div className="border border-stone-200/60 rounded-2xl p-12 bg-white text-center">
              <p className="text-sm font-bold text-stone-400">No active coupons found under this classification filter.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredCoupons.map((coupon) => {
                const isDetailsOpen = expandedCardId === coupon.id;
                const currentTab = activeSubSection[coupon.id] || "history";

                return (
                  <div 
                    key={coupon.id}
                    className="bg-white border border-stone-200/80 rounded-2xl shadow-3xs hover:shadow-xs transition-all duration-300 relative overflow-hidden"
                  >
                    {/* Core Responsive Segment Grid Row */}
                    <div className="p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                      
                      {/* Left: Brand Identity Box */}
                      <div className="w-28 h-14 bg-white flex items-center justify-center p-2 rounded-xl border border-stone-100 flex-shrink-0">
                        <img 
                          src={coupon.logo} 
                          alt={`${coupon.storeName} Brand Logo`}
                          className="max-w-full max-h-full object-contain filter"
                          onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.parentNode.innerHTML = `<span class="text-xs font-black text-stone-400 tracking-tighter">${coupon.storeName}</span>`;
                          }}
                        />
                      </div>

                      {/* Center: Core Text Block */}
                      <div className="space-y-1.5 flex-1 text-left w-full">
                        <div className="flex flex-wrap items-center gap-2">
                          {coupon.isFeatured && (
                            <span className="bg-[#EAF7EF] text-[var(--color-primary-green)] text-[9px] font-black tracking-wider px-2 py-0.5 rounded-sm uppercase border border-emerald-100 inline-block">
                              FEATURED
                            </span>
                          )}
                        </div>
                        
                        <h3 className="text-base sm:text-lg font-black text-stone-900 tracking-tight leading-tight">
                          {coupon.title}
                        </h3>
                        <p className="text-xs text-stone-500 font-semibold leading-relaxed">
                          {coupon.description}
                        </p>
                        
                        <div className="flex items-center space-x-3 text-[11px] text-stone-400 font-bold pt-0.5">
                          <span className="text-[var(--color-primary-green)] flex items-center gap-1">
                            <ShieldCheck className="w-3.5 h-3.5 fill-[#EAF7EF]" /> Verified
                          </span>
                          <span className="text-stone-200">•</span>
                          <span className="flex items-center gap-1">
                            <Users className="w-3.5 h-3.5 text-stone-400" /> {coupon.usedToday}
                          </span>
                        </div>
                      </div>

                      {/* Right Side: Interactive Voucher Code Anchor elements */}
                      <div className="w-full sm:w-auto flex flex-col items-end gap-2.5 flex-shrink-0 justify-center">
                        <div className="flex items-center w-full sm:w-auto relative group">
                          {/* Pseudo hidden layout field */}
                          <div className="border border-dashed border-stone-300 bg-stone-50/50 text-stone-700 font-mono text-xs font-bold px-4 h-11 flex items-center justify-center rounded-l-xl border-r-0 min-w-[100px] select-none tracking-wide">
                            {coupon.code}
                          </div>
                          
                          <button 
                            onClick={() => setActiveModalCoupon(coupon)}
                            className="h-11 bg-[#0B3D2E] hover:bg-[#155A44] text-white font-bold text-xs px-5 rounded-r-xl transition-all shadow-3xs flex items-center whitespace-nowrap"
                          >
                            <span>{coupon.ctaText}</span>
                          </button>
                        </div>

                        <button 
                          onClick={() => toggleMainDetails(coupon.id)}
                          className="inline-flex items-center space-x-1 text-xs font-bold text-stone-400 hover:text-stone-700 transition-colors self-end sm:self-auto pr-1"
                        >
                          <span>See details</span>
                          <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isDetailsOpen ? "rotate-180 text-stone-600" : ""}`} />
                        </button>
                      </div>

                    </div>

                    {/* ================= EXTENDED TABS ACCORDION PANEL ================= */}
                    {isDetailsOpen && (
                      <div className="border-t border-stone-100 bg-stone-50/40 w-full">
                        {/* Interactive Segment Controls */}
                        <div className="px-5 sm:px-6 pt-3 flex flex-wrap items-center gap-x-5 border-b border-stone-100/60 text-xs">
                          <button 
                            onClick={() => setSubTab(coupon.id, "history")}
                            className={`pb-2 font-bold transition-all flex items-center space-x-1.5 border-b-2 -mb-px ${currentTab === "history" ? "border-[var(--color-primary-green)] text-[var(--color-primary-green)]" : "border-transparent text-stone-500 hover:text-stone-800"}`}
                          >
                            <History className="w-3.5 h-3.5" />
                            <span>Coupon History</span>
                          </button>

                          <button 
                            onClick={() => setSubTab(coupon.id, "screenshot")}
                            className={`pb-2 font-bold transition-all flex items-center space-x-1.5 border-b-2 -mb-px ${currentTab === "screenshot" ? "border-[var(--color-primary-green)] text-[var(--color-primary-green)]" : "border-transparent text-stone-500 hover:text-stone-800"}`}
                          >
                            <ImageIcon className="w-3.5 h-3.5" />
                            <span>Coupon Screenshot History</span>
                          </button>

                          <button 
                            onClick={() => setSubTab(coupon.id, "terms")}
                            className={`pb-2 font-bold transition-all flex items-center space-x-1.5 border-b-2 -mb-px ${currentTab === "terms" ? "border-[var(--color-primary-green)] text-[var(--color-primary-green)]" : "border-transparent text-stone-500 hover:text-stone-800"}`}
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>Terms & Conditions</span>
                          </button>
                        </div>

                        {/* Detail Tab Copy Panels */}
                        <div className="p-5 sm:p-6 text-xs text-stone-600 text-left">
                          {currentTab === "history" && (
                            <div className="space-y-1">
                              <p className="font-semibold text-stone-800 leading-relaxed">{coupon.historyText}</p>
                              <p className="text-[11px] text-stone-400 font-medium">
                                Verified Upload Identity – <span className="text-[var(--color-primary-green)] font-semibold">{coupon.addedBy}</span>
                              </p>
                            </div>
                          )}

                          {currentTab === "screenshot" && (
                            <div className="space-y-2">
                              <p className="font-bold text-stone-500 uppercase tracking-wider text-[10px]">Verified Snapshot Ledger Logs:</p>
                              <div className="border border-dashed border-stone-200 rounded-xl p-4 bg-white flex items-center space-x-3 text-stone-400 max-w-xl">
                                <Tag className="w-4 h-4 text-stone-300 flex-shrink-0" />
                                <p className="text-[11px] font-medium leading-normal">
                                  Checkout frame snapshot captured perfectly for validation tracking target key <span className="font-mono font-bold text-stone-700 bg-stone-50 px-1 rounded border border-stone-100">{coupon.code}</span>.
                                </p>
                              </div>
                            </div>
                          )}

                          {currentTab === "terms" && (
                            <div className="space-y-2 max-w-2xl text-stone-500 leading-relaxed">
                              <p className="font-bold text-stone-800">Redemption Policy Criteria:</p>
                              <ul className="list-disc pl-4 space-y-1 text-[11px] font-medium">
                                <li>Valid across authorized store registers representing {coupon.storeName}.</li>
                                <li>Void if combined with concurrent promotional codes or external stacking codes.</li>
                                <li>Reforestation planting points distribute instantly upon validation matching.</li>
                              </ul>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                  </div>
                );
              })}
            </div>
          )}
          <Pagination/>

        </main>

      </div>
      <MakesImpact/>

      {/* Global Instance Modal Core Context */}
      <CouponModal 
        isOpen={activeModalCoupon !== null}
        onClose={() => setActiveModalCoupon(null)}
        coupon={activeModalCoupon}
        storeName={activeModalCoupon?.storeName || "Merchant"}
      />
    </div>
  );
}