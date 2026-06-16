"use client";

import React from "react";
import Link from "next/link";

export default function TopStoresWidget() {
  const popularStores = [
    { name: "Amazon", slug: "amazon" },
    { name: "Walmart", slug: "walmart" },
    { name: "Target", slug: "target" },
    { name: "Best Buy", slug: "best-buy" },
    { name: "Expedia", slug: "expedia" },
  ];

  return (
    <div className="bg-white border border-stone-200/80 rounded-2xl p-5 shadow-3xs text-left w-full">
      {/* Title Header */}
      <h3 className="text-xs font-black text-stone-900 uppercase tracking-tight mb-4 px-1">
        Top Stores
      </h3>

      {/* Stores Navigation Stack */}
      <div className="flex flex-col space-y-3 px-1">
        {popularStores.map((store, idx) => (
          <Link
            key={idx}
            href={`/stores/${store.slug}`}
            className="text-xs font-bold text-stone-600 hover:text-[var(--color-primary-green)] transition-colors block w-fit"
          >
            {store.name}
          </Link>
        ))}
      </div>

      {/* Footer Utility Link */}
      <div className="mt-5 pt-1 border-t border-stone-100/70 px-1">
        <Link
          href="/stores"
          className="text-xs font-black text-[var(--color-primary-green)] hover:underline transition-all block w-fit"
        >
          View All Stores
        </Link>
      </div>
    </div>
  );
}