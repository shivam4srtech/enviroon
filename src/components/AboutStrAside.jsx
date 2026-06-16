"use client";

import React from "react";

export default function AboutStrAside({ storeName = "IUGA" }) {
  // SVG Payment Logo badges corresponding to image_05f0c7.png
  const paymentMethods = [
    {
      name: "Visa",
      logo: (
        <svg className="h-4 w-auto fill-[#1A1F71]" viewBox="0 0 24 24">
          <path d="M10.2 16.8l2.2-11.4h3.6l-2.2 11.4z M21.9 5.7c-.5-.2-1.3-.4-2.2-.4-2.5 0-4.2 1.3-4.2 3.2 0 1.4 1.2 2.2 2.2 2.7 1 .5 1.4.8 1.4 1.2 0 .6-.7 1-1.4 1-.9 0-1.6-.2-2.5-.6l-.3 1.8c.5.2 1.5.4 2.5.4 2.6 0 4.3-1.3 4.3-3.3 0-1.1-.7-2-2.2-2.7-.9-.5-1.5-.8-1.5-1.3 0-.5.5-.9 1.3-.9.7 0 1.3.1 1.9.4z M7.7 5.4H2.3L2 6c4.1 1 6.8 3.5 7.9 6.6L8.6 5.4z" />
        </svg>
      )
    },
    {
      name: "Mastercard",
      logo: (
        <svg className="h-6 w-auto" viewBox="0 0 24 24">
          <circle cx="9" cy="12" r="7" fill="#EB001B" opacity="0.85" />
          <circle cx="15" cy="12" r="7" fill="#F79E1B" opacity="0.85" />
        </svg>
      )
    },
    {
      name: "Amex",
      logo: (
        <span className="text-[10px] font-black tracking-tighter text-[#016FD0] font-sans">
          AMEX
        </span>
      )
    },
    {
      name: "PayPal",
      logo: (
        <svg className="h-4 w-auto fill-[#003087]" viewBox="0 0 24 24">
          <path d="M7 21h3c.5 0 .9-.3 1-.8l2.1-13.4c0-.3-.3-.6-.6-.6H8.3c-.5 0-.9.3-1 .8L5.2 20.4c0 .3.3.6.6.6z M11.5 5.2h3.5c2.5 0 4.3 1 4.3 3.8 0 2.8-1.8 4.3-4.3 4.3h-1.7l-1.3 8.1c0 .3-.3.6-.6.6H8.8c-.3 0-.5-.3-.4-.6l2.5-15.6c0-.3.3-.6.6-.6z" />
        </svg>
      )
    }
  ];

  return (
    <div className="bg-white border border-stone-200/80 rounded-2xl p-5 sm:p-6 shadow-sm w-full max-w-sm text-left">
      
      {/* ================= 1. CORE BRAND SUMMARY ================= */}
      <div className="space-y-3 pb-5 border-b border-stone-100">
        <h3 className="text-lg font-black text-stone-900 tracking-tight">
          About {storeName}
        </h3>
        <p className="text-xs sm:text-sm text-stone-600 font-medium leading-relaxed">
          {storeName} creates high-quality activewear that blends fashion, comfort and performance. Designed for every move you make.
        </p>
      </div>

      {/* ================= 2. STRUCTURAL META DETAILS STACK ================= */}
      <div className="pt-5 space-y-4">
        
        {/* Entry Row A: Established Date */}
        <div className="space-y-1">
          <h4 className="text-xs font-black text-stone-900 tracking-tight">
            Established
          </h4>
          <p className="text-xs sm:text-sm text-stone-500 font-semibold">
            2015
          </p>
        </div>

        {/* Entry Row B: Corporate Headquarter Location */}
        <div className="space-y-1">
          <h4 className="text-xs font-black text-stone-900 tracking-tight">
            Headquarters
          </h4>
          <p className="text-xs sm:text-sm text-stone-500 font-semibold">
            California, United States
          </p>
        </div>

        {/* Entry Row C: Category Flag */}
        <div className="space-y-1">
          <h4 className="text-xs font-black text-stone-900 tracking-tight">
            Categories
          </h4>
          <p className="text-xs sm:text-sm text-[var(--color-primary-green)] font-bold hover:underline cursor-pointer inline-block">
            Women's Activewear
          </p>
        </div>

        {/* Entry Row D: Accepted Payment Methods Grid */}
        <div className="space-y-2 pt-1">
          <h4 className="text-xs font-black text-stone-900 tracking-tight">
            Payment Methods
          </h4>
          
          <div className="grid grid-cols-4 gap-2">
            {paymentMethods.map((method, index) => (
              <div 
                key={index}
                className="h-9 border border-stone-200/70 rounded-lg bg-white flex items-center justify-center p-1 shadow-2xs hover:border-stone-300 transition-colors"
                title={method.name}
              >
                {method.logo}
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}