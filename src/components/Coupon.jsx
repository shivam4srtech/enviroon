"use client";

import React, { useState } from "react";
import { ExternalLink, History, Image, ShieldCheck, FileText, ChevronDown } from "lucide-react";
import CouponModal from "./CouponModal";

export default function CouponCard({ storeName }) {
  const [activeModalCoupon, setActiveModalCoupon] = useState(null);
  
  // Track independent expanded accordions using an object map indexed by coupon ID
  // Value can be: null, 'history', 'screenshot', or 'terms'
  const [expandedSections, setExpandedSections] = useState({});

  const coupons = [
    {
      id: 1,
      type: "Discount + 10 Trees",
      title: "Get 20% Off Recycled Move-To-Zero Footwear Line",
      expiry: "Valid until June 30, 2026",
      isExclusive: true,
      ctaText: "Activate Deal & Plant",
      code: "NIKEZERO20",
      historyText: "'NIKEZERO20' promo code was used by shoppers 2 days ago and it worked perfectly.",
      addedBy: "Enviroon Reforest Team"
    },
    {
      id: 2,
      type: "Free Shipping + 10 Trees",
      title: "Free Express Shipping on All Sustainable Apparel Orders Over $75",
      expiry: "Limited time offer",
      isExclusive: false,
      ctaText: "Shop Free Shipping",
      code: "ENVSHIPPING",
      historyText: "'ENVSHIPPING' promo code was used by shoppers 7 days ago and it didn't work.",
      addedBy: "Coupon Experts"
    },
    {
      id: 3,
      type: "Sitewide Match + 10 Trees",
      title: "10% Sitewide Discount on All Full-Priced Items",
      expiry: "Ongoing promotion",
      isExclusive: false,
      ctaText: "Activate Sitewide Deal",
      code: "ENVIROON10",
      historyText: "'ENVIROON10' promo code was verified active by our automation engines today.",
      addedBy: "System Core Analytics"
    }
  ];

  const toggleSection = (couponId, section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [couponId]: prev[couponId] === section ? null : section,
    }));
  };

  return (
    <div className="space-y-4">
      <div className="space-y-4">
        {coupons.map((coupon) => {
          const currentSection = expandedSections[coupon.id] || null;

          return (
            <div 
              key={coupon.id}
              className={`bg-[var(--color-card-bg)] border rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 relative overflow-hidden bg-white ${
                coupon.isExclusive ? "border-[var(--color-primary-green)]/40 bg-gradient-to-r from-[var(--color-white)] to-[var(--color-mint-bg)]/10" : "border-[var(--color-border-soft)]"
              }`}
            >
              {coupon.isExclusive && (
                <span className="absolute top-0 right-0 bg-[var(--color-accent-yellow)] text-[var(--color-deep-green)] px-3 py-0.5 rounded-bl-xl text-[10px] font-black uppercase tracking-wider z-10">
                  Enviroon Exclusive
                </span>
              )}

              {/* ================= CARD MAIN CONTENT FRAME ================= */}
              <div className="p-5 sm:p-6 flex flex-col justify-between gap-6">
                
                {/* Top Row Layout: Split between Text Details and the Action Button */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  
                  {/* Left Content Column */}
                  <div className="space-y-3 flex-1">
                    <div>
                      <span className="bg-[var(--color-mint-bg)] text-[var(--color-primary-green)] font-mono text-[10px] font-bold tracking-wider px-2.5 py-1 rounded-md uppercase border border-[var(--color-primary-green)]/10 inline-block">
                        {coupon.type}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-stone-900 tracking-tight leading-snug">
                      {coupon.title}
                    </h3>
                    
                    <div className="flex items-center space-x-2 text-xs text-[var(--color-gray-text)]">
                      <span>{coupon.expiry}</span>
                      <span>•</span>
                      <span className="text-[var(--color-primary-green)] font-semibold flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5" /> Verified Today
                      </span>
                    </div>
                  </div>

                  {/* Right Fixed-Width CTA Column */}
                  <div className="w-full sm:w-auto flex-shrink-0 self-start sm:self-center">
                    <button 
                      onClick={() => setActiveModalCoupon(coupon)}
                      className="w-full sm:w-[230px] h-12 bg-[#1F7A4D] hover:bg-[#0B3D2E] text-white font-bold text-xs px-4 rounded-xl transition-all flex items-center justify-center space-x-1.5 shadow-sm hover:shadow-md text-center group"
                    >
                      <span className="truncate">{coupon.ctaText}</span>
                      <ExternalLink className="w-3.5 h-3.5 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>

                {/* ================= BOTTOM ROW ACTION BUTTON MATRIX ================= */}
                {/* Extracted cleanly out of the description block to occupy full independent horizontal rows */}
                <div className="pt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs border-t border-dashed border-[var(--color-border-soft)] w-full">
                  <button 
                    onClick={() => toggleSection(coupon.id, "history")}
                    className={`font-medium flex items-center space-x-1 transition-colors ${currentSection === "history" ? "text-[#1F7A4D] underline" : "text-stone-500 hover:text-[#1F7A4D]"}`}
                  >
                    <History className="w-3.5 h-3.5" />
                    <span>Coupon History</span>
                    <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${currentSection === "history" ? "rotate-180" : ""}`} />
                  </button>

                  <button 
                    onClick={() => toggleSection(coupon.id, "screenshot")}
                    className={`font-medium flex items-center space-x-1 transition-colors ${currentSection === "screenshot" ? "text-[#1F7A4D] underline" : "text-stone-500 hover:text-[#1F7A4D]"}`}
                  >
                    <Image className="w-3.5 h-3.5" />
                    <span>Coupon Screenshot History</span>
                    <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${currentSection === "screenshot" ? "rotate-180" : ""}`} />
                  </button>

                  <button 
                    onClick={() => toggleSection(coupon.id, "terms")}
                    className={`font-medium flex items-center space-x-1 transition-colors ${currentSection === "terms" ? "text-[#1F7A4D] underline" : "text-stone-500 hover:text-[#1F7A4D]"}`}
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Terms & Conditions</span>
                    <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${currentSection === "terms" ? "rotate-180" : ""}`} />
                  </button>
                </div>

              </div>

              {/* ================= INDEPENDENT ACCORDION PANEL SLIDES ================= */}
              {currentSection && (
                <div className="bg-stone-50/80 border-t border-[var(--color-border-soft)] px-5 py-4 text-xs text-stone-700 space-y-2 animate-fade-in">
                  
                  {/* Option A: Coupon History Timeline Box */}
                  {currentSection === "history" && (
                    <div className="flex items-start space-x-3">
                      <div className="flex flex-col items-center mt-1">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#1F7A4D]" />
                        <div className="w-0.5 h-8 bg-stone-300" />
                        <div className="w-2.5 h-2.5 rounded-full bg-stone-400" />
                      </div>
                      <div className="space-y-1">
                        <p className="font-medium text-stone-800">{coupon.historyText}</p>
                        <p className="text-[11px] text-stone-500 font-semibold">
                          Added by – <span className="text-[#1F7A4D] hover:underline cursor-pointer font-bold">{coupon.addedBy}</span>
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Option B: Screenshot Verification Canvas Holder */}
                  {currentSection === "screenshot" && (
                    <div className="space-y-2">
                      <p className="font-semibold text-stone-500 uppercase tracking-wider text-[10px]">Recent Check-Out Capture Ledger:</p>
                      <div className="border border-dashed border-stone-300 rounded-xl p-4 bg-white flex items-center justify-center text-center text-stone-400">
                        <div className="space-y-1">
                          <Image className="w-6 h-6 mx-auto text-stone-300" />
                          <p className="text-[11px]">System screenshot validation frame loaded securely for store token <span className="font-mono font-bold text-stone-600">{coupon.code}</span>.</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Option C: Regulatory Usage Terms & Rules */}
                  {currentSection === "terms" && (
                    <div className="space-y-1.5 leading-relaxed text-stone-600">
                      <p className="font-bold text-stone-800">Terms & Conditions of Use:</p>
                      <ul className="list-disc pl-4 space-y-0.5 text-[11px]">
                        <li>Applicable exclusively across verified digital storefront portals for {storeName || "Partner Brand"}.</li>
                        <li>Cannot be merged with alternative active promotional codes or secondary gift vouchers.</li>
                        <li>Reforestation ledger matching executes automatically upon authorized referral verification.</li>
                      </ul>
                    </div>
                  )}

                </div>
              )}

            </div>
          );
        })}
      </div>

      {/* Global Instance of the Active State Modal container */}
      <CouponModal 
        isOpen={activeModalCoupon !== null}
        onClose={() => setActiveModalCoupon(null)}
        coupon={activeModalCoupon}
        storeName={storeName || "Partner Brand"}
      />
    </div>
  );
}