"use client";

import React, { useState } from "react";
import { History, Image as ImageIcon, ShieldCheck, FileText, ChevronDown, Users, Tag } from "lucide-react";
import CouponModal from "./CouponModal";

export default function CouponCard({ storeName = "IUGA" }) {
  const [activeModalCoupon, setActiveModalCoupon] = useState(null);
  
  // Tracks independent expanded states per coupon block
  const [expandedCardId, setExpandedCardId] = useState(null);
  const [activeSubSection, setActiveSubSection] = useState(null);

  const coupons = [
    {
      id: 1,
      badgeValue: "15%",
      type: "BEST OFFER",
      title: "15% Off Sitewide",
      description: "Get 15% off on your entire order sitewide.",
      usedToday: "214 used today",
      ctaText: "Get Code",
      code: "IUGA15",
      historyText: "'IUGA15' promo code was used by shoppers 2 days ago and it worked perfectly.",
      addedBy: "Enviroon Reforest Team"
    },
    {
      id: 2,
      badgeValue: "20%",
      type: "",
      title: "20% Off Orders $100+",
      description: "Save 20% on all orders over $100.",
      usedToday: "138 used today",
      ctaText: "Get Code",
      code: "SAVE20",
      historyText: "'SAVE20' promo code was used by shoppers 5 days ago and verified active.",
      addedBy: "Coupon Experts"
    },
    {
      id: 3,
      badgeValue: "10%",
      type: "",
      title: "10% Off New Arrivals",
      description: "Enjoy 10% off on all new arrivals.",
      usedToday: "94 used today",
      ctaText: "Get Code",
      code: "NEW10",
      historyText: "'NEW10' promo code was verified active by our automation engines today.",
      addedBy: "System Core Analytics"
    }
  ];

  const toggleMainDetails = (couponId) => {
    if (expandedCardId === couponId) {
      setExpandedCardId(null);
      setActiveSubSection(null);
    } else {
      setExpandedCardId(couponId);
      setActiveSubSection("history"); // Default to history tab on click
    }
  };

  return (
    <div className="space-y-4 w-full">
      {coupons.map((coupon) => {
        const isDetailsOpen = expandedCardId === coupon.id;

        return (
          <div 
            key={coupon.id}
            className="bg-white border border-stone-200/80 rounded-2xl shadow-xs hover:shadow-md transition-all duration-300 relative overflow-hidden w-full"
          >
            {/* ================= CARD MAIN STRUCTURAL LAYOUT ================= */}
            <div className="p-3 flex flex-col sm:flex-row items-center sm:items-center justify-between gap-4 sm:gap-6 w-full">
              
              {/* Left-most Segment: Percentage Badge (Scales down on mobile screens) */}
              <div className="w-full sm:w-24 h-16 sm:h-24 bg-[#EAF7EF]/30 border border-emerald-800/5 rounded-xl flex sm:flex-col flex-row items-center justify-center gap-2 sm:gap-0 flex-shrink-0 text-center hidden md:block">
                <span className="text-xl sm:text-2xl font-black text-[#0B3D2E] leading-none">
                  {coupon.badgeValue}
                </span>
                <span className="text-[10px] sm:text-[11px] font-black uppercase text-[#0B3D2E] tracking-wider sm:mt-1">
                  OFF
                </span>
              </div>

              {/* Middle Segment: Description Copy Core */}
              <div className="space-y-1.5 flex-1 text-left w-full">
                {coupon.type && (
                  <div className="flex justify-start">
                    <span className="bg-[#EAF7EF] text-[var(--color-primary-green,#1F7A4D)] text-[9px] font-black tracking-wider px-2 py-0.5 rounded uppercase border border-emerald-600/10 inline-block">
                      {coupon.type}
                    </span>
                  </div>
                )}
                
                <h3 className="text-base sm:text-lg font-black text-stone-900 tracking-tight leading-snug">
                  {coupon.title}
                </h3>
                
                <p className="text-xs text-stone-500 font-medium leading-relaxed max-w-xl">
                  {coupon.description}
                </p>
                
                {/* Meta Validation Indicators */}
                <div className="flex flex-wrap items-center justify-start gap-x-3 gap-y-1 text-xs text-stone-400 font-medium pt-0.5">
                  <span className="text-[var(--color-primary-green,#1F7A4D)] font-bold flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4 fill-[#EAF7EF]" /> Verified Today
                  </span>
                  <span className="text-stone-200 hidden sm:inline">|</span>
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-stone-400" /> {coupon.usedToday}
                  </span>
                  {/* Dropdown Toggle Link */}
                  <button 
                    onClick={() => toggleMainDetails(coupon.id)}
                    className="sm:hidden inline-flex items-center space-x-1 text-xs font-bold text-stone-500 hover:text-stone-800 transition-colors group py-1  "
                  >
                    <span>See Details</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isDetailsOpen ? "rotate-180 text-emerald-700" : "text-stone-400"}`} />
                  </button>
                </div>
              </div>

              {/* Right Segment: Responsive CTA Code Trigger Box */}
              <div className="w-full sm:w-auto flex flex-col items-center sm:items-end gap-3 flex-shrink-0">
                
                {/* Code Wrapper Frame */}
                <div className="flex items-center w-full justify-center sm:justify-end">
                  <div className="border border-dashed border-stone-300 bg-stone-50/50 text-stone-700 font-mono text-xs font-bold px-3 sm:px-4 h-10 sm:h-11 flex items-center justify-center rounded-l-xl border-r-0 flex-1 sm:flex-initial min-w-[90px] sm:min-w-[110px] select-none tracking-wide">
                    {coupon.code}
                  </div>
                  
                  <button 
                    onClick={() => setActiveModalCoupon(coupon)}
                    className="h-10 sm:h-11 bg-[#0B3D2E] hover:bg-[#1F7A4D] text-white font-bold text-xs px-4 sm:px-5 rounded-r-xl transition-all shadow-xs flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <span>{coupon.ctaText}</span>
                  </button>
                </div>

                {/* Dropdown Toggle Link */}
                <button 
                  onClick={() => toggleMainDetails(coupon.id)}
                  className="sm:inline-flex items-center space-x-1 text-xs font-bold text-stone-500 hover:text-stone-800 transition-colors group py-1 hidden "
                >
                  <span>See Details</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isDetailsOpen ? "rotate-180 text-emerald-700" : "text-stone-400"}`} />
                </button>

              </div>

            </div>

            {/* ================= ACCORDION EXTENSION PANEL ================= */}
            {isDetailsOpen && (
              <div className="border-t border-stone-100 bg-stone-50/40 w-full">
                
                {/* Tab Header Selector Controls */}
                <div className="px-4 sm:px-6 pt-2 flex flex-row overflow-x-auto scrollbar-none items-center gap-x-4 border-b border-stone-100/60 text-xs whitespace-nowrap">
                  <button 
                    onClick={() => setActiveSubSection("history")}
                    className={`pb-2.5 font-bold transition-all flex items-center space-x-1.5 border-b-2 -mb-px ${activeSubSection === "history" ? "border-emerald-700 text-emerald-800" : "border-transparent text-stone-500 hover:text-stone-800"}`}
                  >
                    <History className="w-3.5 h-3.5" />
                    <span className="text-[.6rem] md:text-[.7rem]">Coupon History</span>
                  </button>

                  <button 
                    onClick={() => setActiveSubSection("screenshot")}
                    className={`pb-2.5 font-bold transition-all flex items-center space-x-1.5 border-b-2 -mb-px ${activeSubSection === "screenshot" ? "border-emerald-700 text-emerald-800" : "border-transparent text-stone-500 hover:text-stone-800"}`}
                  >
                    <Tag className="w-3.5 h-3.5" />
                    <span className="text-[.6rem] md:text-[.7rem]">Screenshot History</span>
                  </button>

                  <button 
                    onClick={() => setActiveSubSection("terms")}
                    className={`pb-2.5 font-bold transition-all flex items-center space-x-1.5 border-b-2 -mb-px ${activeSubSection === "terms" ? "border-emerald-700 text-emerald-800" : "border-transparent text-stone-500 hover:text-stone-800"}`}
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span className="text-[.6rem] md:text-[.7rem]">Terms & Conditions</span>
                  </button>
                </div>

                {/* Panel Viewports */}
                <div className="p-4 sm:p-6 text-xs text-stone-600 text-left">
                  
                  {activeSubSection === "history" && (
                    <div className="flex items-start space-x-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-700 mt-1.5 flex-shrink-0" />
                      <div className="space-y-1">
                        <p className="font-semibold text-stone-800 leading-relaxed">{coupon.historyText}</p>
                        <p className="text-[11px] text-stone-400 font-medium">
                          Verified Sourced Pillar – <span className="text-emerald-700 font-semibold">{coupon.addedBy}</span>
                        </p>
                      </div>
                    </div>
                  )}

                  {activeSubSection === "screenshot" && (
                    <div className="space-y-2 max-w-md">
                      <p className="font-bold text-stone-500 uppercase tracking-wider text-[10px]">Verified Checkout Snapshot Log:</p>
                      <div className="border border-dashed border-stone-200 rounded-xl p-4 bg-white flex items-center space-x-3 text-stone-400">
                        <ImageIcon className="w-5 h-5 text-stone-300 flex-shrink-0" />
                        <p className="text-[11px] font-medium leading-normal">
                          Live validation screen capture safe for coupon entry key <span className="font-mono font-bold text-stone-700 bg-stone-50 px-1.5 py-0.5 rounded border border-stone-100">{coupon.code}</span> has logged flawlessly.
                        </p>
                      </div>
                    </div>
                  )}

                  {activeSubSection === "terms" && (
                    <div className="space-y-2 max-w-2xl leading-relaxed text-stone-600">
                      <p className="font-bold text-stone-800">Terms & Conditions of Digital Redemption:</p>
                      <ul className="list-disc pl-4 space-y-1 text-[11px] font-medium text-stone-500">
                        <li>Valid exclusively across active official transaction registers belonging to {storeName}.</li>
                        <li>Cannot be bundled together with alternative secondary promotional codes or referral credit matching parameters.</li>
                        <li>Automated tree-planting tokens route matching parameters immediately upon secure code redemption.</li>
                      </ul>
                    </div>
                  )}

                </div>
              </div>
            )}

          </div>
        );
      })}

      {/* Global Instance of the Active State Modal container */}
      <CouponModal 
        isOpen={activeModalCoupon !== null}
        onClose={() => setActiveModalCoupon(null)}
        coupon={activeModalCoupon}
        storeName={storeName}
      />
    </div>
  );
}