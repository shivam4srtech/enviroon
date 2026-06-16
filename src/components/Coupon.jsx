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
            className="bg-white border border-stone-200/80 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 relative overflow-hidden"
          >
            {/* ================= CARD MAIN STRUCTURAL GRID ================= */}
            <div className="p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              
              {/* Left-most Segment: Square Percentage Badge Plinth */}
              <div className="w-24 h-24 bg-[var(--color-mint-bg)]/30 border border-[var(--color-primary-green)]/5 rounded-xl flex flex-col items-center justify-center flex-shrink-0 text-center">
                <span className="text-2xl font-black text-[#0B3D2E] leading-none">
                  {coupon.badgeValue}
                </span>
                <span className="text-[11px] font-black uppercase text-[#0B3D2E] tracking-wider mt-1">
                  OFF
                </span>
              </div>

              {/* Middle Segment: Core Description Texts */}
              <div className="space-y-2 flex-1 text-left">
                {coupon.type && (
                  <div>
                    <span className="bg-[#EAF7EF] text-[var(--color-primary-green)] text-[9px] font-black tracking-wider px-2 py-0.5 rounded uppercase border border-[var(--color-primary-green)]/10 inline-block">
                      {coupon.type}
                    </span>
                  </div>
                )}
                
                <h3 className="text-lg font-black text-stone-900 tracking-tight leading-snug">
                  {coupon.title}
                </h3>
                
                <p className="text-xs text-stone-500 font-medium leading-relaxed">
                  {coupon.description}
                </p>
                
                {/* Meta Verification indicators */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-400 font-medium pt-1">
                  <span className="text-[var(--color-primary-green)] font-bold flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4 fill-[#EAF7EF]" /> Verified Today
                  </span>
                  <span className="text-stone-300 hidden sm:inline">|</span>
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-stone-400" /> {coupon.usedToday}
                  </span>
                </div>
              </div>

              {/* Right Segment: Code Block & Action Gate Area */}
              <div className="w-full md:w-auto flex flex-col items-end gap-3 flex-shrink-0 self-stretch md:self-center justify-between md:justify-center">
                
                {/* Code Voucher Panel Split Frame */}
                <div className="flex items-center w-full md:w-auto">
                  {/* Pseudo-dashed hidden code preview container */}
                  <div className="border border-dashed border-stone-300 bg-stone-50/50 text-stone-700 font-mono text-xs font-bold px-4 h-11 flex items-center justify-center rounded-l-xl border-r-0 min-w-[110px] select-none tracking-wide">
                    {coupon.code}
                  </div>
                  
                  {/* Primary Trigger Button */}
                  <button 
                    onClick={() => setActiveModalCoupon(coupon)}
                    className="h-11 bg-[#0B3D2E] hover:bg-[#1F7A4D] text-white font-bold text-xs px-5 rounded-r-xl transition-all shadow-sm flex items-center gap-1.5"
                  >
                    <span>{coupon.ctaText}</span>
                  </button>
                </div>

                {/* Main Accordion Dropdown Trigger Link */}
                <button 
                  onClick={() => toggleMainDetails(coupon.id)}
                  className="inline-flex items-center space-x-1 text-xs font-bold text-stone-500 hover:text-[var(--color-primary-green)] transition-colors group self-end md:self-auto"
                >
                  <span>See Details</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isDetailsOpen ? "rotate-180 text-[var(--color-primary-green)]" : "text-stone-400"}`} />
                </button>

              </div>

            </div>

            {/* ================= ACCORDION MANAGEMENT INTERACTION CONTAINER ================= */}
            {isDetailsOpen && (
              <div className="border-t border-stone-100 bg-stone-50/40 animate-fade-in w-full">
                
                {/* Tab Header Selectors Bar */}
                <div className="px-5 sm:px-6 pt-3 flex flex-wrap items-center gap-x-4 border-b border-stone-100/60 text-xs">
                  <button 
                    onClick={() => setActiveSubSection("history")}
                    className={`pb-2.5 font-bold transition-all flex items-center space-x-1.5 border-b-2 -mb-px ${activeSubSection === "history" ? "border-[var(--color-primary-green)] text-[var(--color-primary-green)]" : "border-transparent text-stone-500 hover:text-stone-800"}`}
                  >
                    <History className="w-3.5 h-3.5" />
                    <span>Coupon History</span>
                  </button>

                  <button 
                    onClick={() => setActiveSubSection("screenshot")}
                    className={`pb-2.5 font-bold transition-all flex items-center space-x-1.5 border-b-2 -mb-px ${activeSubSection === "screenshot" ? "border-[var(--color-primary-green)] text-[var(--color-primary-green)]" : "border-transparent text-stone-500 hover:text-stone-800"}`}
                  >
                    <Tag className="w-3.5 h-3.5" />
                    <span>Coupon Screenshot History</span>
                  </button>

                  <button 
                    onClick={() => setActiveSubSection("terms")}
                    className={`pb-2.5 font-bold transition-all flex items-center space-x-1.5 border-b-2 -mb-px ${activeSubSection === "terms" ? "border-[var(--color-primary-green)] text-[var(--color-primary-green)]" : "border-transparent text-stone-500 hover:text-stone-800"}`}
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Terms & Conditions</span>
                  </button>
                </div>

                {/* Sub Tab Active Screen Output Panel */}
                <div className="p-5 sm:p-6 text-xs text-stone-600 text-left">
                  
                  {activeSubSection === "history" && (
                    <div className="flex items-start space-x-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary-green)] mt-1.5 flex-shrink-0" />
                      <div className="space-y-1">
                        <p className="font-semibold text-stone-800 leading-relaxed">{coupon.historyText}</p>
                        <p className="text-[11px] text-stone-400 font-medium">
                          Verified Sourced Pillar – <span className="text-[var(--color-primary-green)] font-semibold">{coupon.addedBy}</span>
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