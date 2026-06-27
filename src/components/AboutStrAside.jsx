"use client";

import React from "react";

export default function AboutStrAside({ storeName = "IUGA", description, establishedYear, headquarters, categories = [], acceptedPaymentMethods = [] }) {
  return (
    <div className="bg-white border border-stone-200/80 rounded-2xl p-5 sm:p-6 shadow-sm w-full  text-left">
      
      {/* ================= 1. CORE BRAND SUMMARY ================= */}
      <div className="space-y-2">
        <h3 className="text-lg font-bold text-stone-900 tracking-tight">
          About {storeName}
        </h3>
        <p className="text-xs sm:text-sm text-stone-600 font-medium leading-relaxed">
          {description || `${storeName} offers verified savings through Enviroon.`}
        </p>
      </div>

      {/* ================= 2. STRUCTURAL META DETAILS STACK ================= */}
      <div className="pt-5 space-y-4">
        
        {/* Entry Row A: Established Date */}
        {/* <div className="space-y-1">
          <h4 className="text-xs font-bold text-stone-900 tracking-tight">
            Established
          </h4>
          <p className="text-xs sm:text-sm text-stone-500 font-semibold">
            {establishedYear || "—"}
          </p>
        </div> */}

        {/* Entry Row B: Corporate Headquarter Location */}
        {/* <div className="space-y-1">
          <h4 className="text-xs font-bold text-stone-900 tracking-tight">
            Headquarters
          </h4>
          <p className="text-xs sm:text-sm text-stone-500 font-semibold">
            {headquarters || "—"}
          </p>
        </div> */}

        {/* Entry Row C: Category Flag */}
        <div className="space-y-1">
          <h4 className="text-xs font-bold text-stone-900 tracking-tight">
            Categories
          </h4>
          <p className="text-xs sm:text-sm text-[var(--color-primary-green)] font-bold hover:underline cursor-pointer inline-block">
            {categories.map((category) => category.name).join(", ") || "Uncategorized"}
          </p>
        </div>

        {/* Entry Row D: Accepted Payment Methods Grid */}
        <div className="space-y-2 pt-1">
          <h4 className="text-xs font-bold text-stone-900 tracking-tight">
            Payment Methods
          </h4>
          
          <div className="grid grid-cols-4 gap-2">
            {acceptedPaymentMethods.map((methodName, index) => {
              return (
              <div 
                key={index}
                className="h-9 border border-stone-200/70 rounded-lg bg-white flex items-center justify-center p-1 shadow-2xs hover:border-stone-300 transition-colors"
                title={methodName}
              >
                <span className="text-[9px] font-bold uppercase text-stone-600">{methodName.replace("-", " ")}</span>
              </div>
            )})}
          </div>
        </div>

      </div>

    </div>
  );
}
