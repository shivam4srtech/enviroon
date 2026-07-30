"use client";

import React from "react";
import { Sparkles, ChevronRight } from "lucide-react";

export default function CouponHighlight({ title = "Current Coupon Highlights", items = [] }) {
  const safeItems = Array.isArray(items) ? items.filter(Boolean) : [];

  if (!safeItems.length) return null;

  return (
    <section className="bg-white border border-stone-200/80 rounded-3xl p-5 sm:p-6 shadow-sm">
      <div className="flex items-center gap-2.5 mb-5">
        <div className="rounded-2xl bg-[color:var(--color-primary-green)]/10 p-2.5">
          <Sparkles className="w-5 h-5 text-[color:var(--color-primary-green)]" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-stone-900 tracking-tight">{title}</h3>
          <p className="text-sm text-stone-500">Fresh verified offers worth checking out</p>
        </div>
      </div>

      <div className="space-y-3">
        {safeItems.map((item, index) => (
          <div
            key={`${item}-${index}`}
            className="group flex items-start gap-3 rounded-2xl border border-stone-200/70 bg-stone-50/70 px-4 py-3 transition hover:border-[color:var(--color-primary-green)]/30 hover:bg-[color:var(--color-primary-green)]/5"
          >
            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[color:var(--color-primary-green)] shadow-sm">
              <span className="text-sm font-semibold">{index + 1}</span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-stone-800 leading-relaxed">{item}</p>
            </div>
            <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-stone-400 transition group-hover:translate-x-0.5 group-hover:text-[color:var(--color-primary-green)]" />
          </div>
        ))}
      </div>
    </section>
  );
}
