"use client";

import React from "react";
import Link from "next/link";
import { storeSubdomainUrl } from "@/lib/storeUrls";
import { mainSitePath } from "@/lib/mainSiteUrls";

export default function TopStoresWidget({ stores = [] }) {
  const popularStores = stores.slice(0, 5);

  return (
    <div className="bg-white border border-stone-200/80 rounded-2xl p-5 shadow-3xs text-left w-full">
      {/* Title Header */}
      <h3 className="text-xs font-bold text-stone-900 uppercase tracking-tight mb-4 px-1">
        Top Stores
      </h3>

      {/* Stores Navigation Stack */}
      <div className="flex flex-col space-y-3 px-1">
        {popularStores.map((store, idx) => (
          <Link
            key={idx}
            href={storeSubdomainUrl(store.slug)}
            className="text-xs font-bold text-stone-600 hover:text-[var(--color-primary-green)] transition-colors block w-fit"
          >
            {store.name}
          </Link>
        ))}
      </div>

      {/* Footer Utility Link */}
      <div className="mt-5 pt-1 border-t border-stone-100/70 px-1">
        <Link
          href={mainSitePath("/stores")}
          className="text-xs font-bold text-[var(--color-primary-green)] hover:underline transition-all block w-fit"
        >
          View All Stores
        </Link>
      </div>
    </div>
  );
}
