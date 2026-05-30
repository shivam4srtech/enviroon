"use client";

import React, { useState } from "react";
import { ExternalLink, Gift, ShieldCheck } from "lucide-react";
import CouponModal from "./CouponModal";

export default function CouponCard({ storeName }) {
  const [activeModalCoupon, setActiveModalCoupon] = useState(null);

  // Expanded dummy payload mapping explicit code fields for the modal
  const coupons = [
    {
      id: 1,
      type: "Discount + 10 Trees",
      title: "Get 20% Off Recycled Move-To-Zero Footwear Line",
      expiry: "Valid until June 30, 2026",
      isExclusive: true,
      ctaText: "Activate Deal & Plant",
      code: "NIKEZERO20"
    },
    {
      id: 2,
      type: "Free Shipping + 10 Trees",
      title: "Free Express Shipping on All Sustainable Apparel Orders Over $75",
      expiry: "Limited time offer",
      isExclusive: false,
      ctaText: "Shop Free Shipping",
      code: "ENVSHIPPING"
    },
    {
      id: 3,
      type: "Sitewide Match + 10 Trees",
      title: "10% Sitewide Discount on All Full-Priced Items",
      expiry: "Ongoing promotion",
      isExclusive: false,
      ctaText: "Activate Sitewide Deal",
      code: "ENVIROON10"
    }
  ];

  return (
    <div className="space-y-4">
      
    <div className="space-y-4">
        {coupons.map((coupon) => (
          <div 
            key={coupon.id} 
            className={`bg-[var(--color-card-bg)] border rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative overflow-hidden ${
              coupon.isExclusive ? "border-[var(--color-primary-green)]/40 bg-gradient-to-r from-[var(--color-white)] to-[var(--color-mint-bg)]/10" : "border-[var(--color-border-soft)]"
            }`}
          >
            {coupon.isExclusive && (
              <span className="absolute top-0 right-0 bg-[var(--color-accent-yellow)] text-[var(--color-deep-green)] px-3 py-0.5 rounded-bl-xl text-[10px] font-black uppercase tracking-wider">
                Enviroon Exclusive
              </span>
            )}

            {/* Left Description Data */}
            <div className="space-y-2 flex-1">
              <span className="bg-[var(--color-mint-bg)] text-[var(--color-primary-green)] font-mono text-[10px] font-bold tracking-wider px-2.5 py-1 rounded-md uppercase border border-[var(--color-primary-green)]/10 inline-block">
                {coupon.type}
              </span>
              <h3 className="text-base font-bold text-[var(--color-dark-text)] leading-snug">
                {coupon.title}
              </h3>
              <p className="text-xs text-[var(--color-gray-text)]">{coupon.expiry}</p>
            </div>

            {/* Standardized Rigid Width CTA Layout Area */}
            <div className="w-full sm:w-auto flex-shrink-0">
              <button 
                onClick={() => setActiveModalCoupon(coupon)}
                className="w-full sm:w-[230px] h-12 bg-[var(--color-primary-green)] hover:bg-[var(--color-deep-green)] text-[var(--color-white)] font-bold text-xs px-4 rounded-xl transition-all flex items-center justify-center space-x-1.5 shadow-sm hover:shadow-md text-center group"
              >
                <span className="truncate">{coupon.ctaText}</span>
                <ExternalLink className="w-3.5 h-3.5 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>

          </div>
        ))}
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