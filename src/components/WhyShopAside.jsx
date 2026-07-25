"use client";

import React from "react";
import { Check } from "lucide-react";

export default function WhyShopAside({ points = [] }) {
  const benefits = Array.isArray(points) && points.length ? points : [
    "Verified & tested coupons",
    "No extra cost to you",
    "You plant trees with every order",
    "Secure & trusted shopping"
  ];

  return (
    <div className="bg-white border border-stone-200/80 rounded-2xl p-5 sm:p-6 shadow-sm w-full  text-left hidden md:block">
      
      {/* Component Title */}
      <h3 className="text-lg font-bold text-stone-900 tracking-tight mb-5">
        Why Shop Through Enviroon?
      </h3>

      {/* Value Proposition List */}
      <ul className="space-y-4">
        {benefits.map((text, index) => (
          <li key={index} className="flex items-center space-x-3 group">
            
            {/* Custom Green-Tinted Circular Check Badge */}
            <div className="w-6 h-6 rounded-full bg-[#EAF7EF] border border-[var(--color-primary-green)]/20 flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-105">
              <Check className="w-3.5 h-3.5 text-[var(--color-primary-green)] stroke-[3]" />
            </div>

            {/* Benefit Label Text */}
            <span className="text-xs sm:text-sm text-stone-700 font-semibold tracking-tight">
              {text}
            </span>

          </li>
        ))}
      </ul>

    </div>
  );
}