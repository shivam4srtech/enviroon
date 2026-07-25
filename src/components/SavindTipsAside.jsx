"use client";

import React from "react";
import { Mail, Tag, Truck, Clock, ChevronRight } from "lucide-react";

export default function SavingTipsAside({ storeName = "IUGA", tips = [] }) {
  const fallbackTips = [
    {
      icon: <Mail className="w-4 h-4 text-[var(--color-primary-green)]" />,
      title: "Sign up for the newsletter",
      description: "Get exclusive offers & early access to sales."
    },
    {
      icon: <Tag className="w-4 h-4 text-[var(--color-primary-green)]" />,
      title: "Shop the sale section",
      description: "Find up to 30% off on selected items."
    },
    {
      icon: <Truck className="w-4 h-4 text-[var(--color-primary-green)]" />,
      title: "Free shipping over $75",
      description: "Save on shipping by spending $75 or more."
    },
    {
      icon: <Clock className="w-4 h-4 text-[var(--color-primary-green)]" />,
      title: "Check back often",
      description: "New coupons added every week."
    }
  ];

  const displayTips = Array.isArray(tips) && tips.length ? tips : fallbackTips;

  return (
    <div className="bg-white border border-stone-200/80 rounded-2xl p-5 sm:p-6 shadow-sm w-full  text-left">
      
      {/* Header Title */}
      <h3 className="text-lg font-bold text-stone-900 tracking-tight mb-3">
        {storeName} Savings Tips
      </h3>

      {/* Structured Rows List Layout */}
      <div className="divide-y divide-stone-100/80">
        {displayTips.map((tip, index) => (
          <button
            key={`${tip.title}-${index}`}
            onClick={() => console.log(`Navigating to details for: ${tip.title}`)}
            className="w-full flex items-center justify-between py-4 first:pt-0 pb-0  group text-left transition-colors"
          >
            {/* Left Content Side */}
            <div className="flex items-start space-x-3.5 pr-2">
              
              {/* Light Mint Circular Icon Shield */}
              <div className="w-9 h-9 rounded-full bg-[#EAF7EF]/60 border border-[var(--color-primary-green)]/5 flex items-center justify-center flex-shrink-0 transition-all duration-200 group-hover:bg-[#EAF7EF]">
                {tip.icon || <Mail className="w-4 h-4 text-[var(--color-primary-green)]" />}
              </div>

              {/* Text Matrix Block */}
              <div className="space-y-0.5">
                <h4 className="text-xs sm:text-sm font-bold text-stone-900 tracking-tight leading-snug group-hover:text-[var(--color-primary-green)] transition-colors">
                  {tip.title}
                </h4>
                <p className="text-xs text-stone-500 font-medium leading-relaxed">
                  {tip.description}
                </p>
              </div>

            </div>

            {/* Right Side Indicator Action Arrow */}
            <ChevronRight className="w-4 h-4 text-stone-400 flex-shrink-0 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-stone-700" />

          </button>
        ))}
      </div>

    </div>
  );
}