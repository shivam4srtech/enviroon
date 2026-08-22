"use client";
import Link from "next/link";
import { storeSubdomainUrl } from "@/lib/storeUrls";
import { mainSitePath } from "@/lib/mainSiteUrls";

export default function PopularStoresAside({ stores = [] }) {
  const popularStores = stores.slice(0, 10);
  if (!popularStores.length) return null;

  return (
    <div className="bg-white border border-stone-200/80 rounded-2xl p-5 sm:p-6 shadow-sm w-full  text-left">
      
      {/* Component Title */}
      <h3 className="text-base font-bold text-stone-900 tracking-tight mb-5">
        <Link href={mainSitePath("/stores")} className="hover:text-[var(--color-primary-green)] transition-colors">
          Popular Stores
        </Link>
      </h3>

      {/* 10-Store Symmetric Layout Grid */}
      <div className="grid grid-cols-3 gap-x-2 gap-y-4">
        {popularStores.map((store) => (
          <Link href={storeSubdomainUrl(store.slug)}
            key={store.id}
            className="flex flex-col items-center space-y-1.5 group focus:outline-hidden"
            title={`View ${store.name} Coupons`}
          >
            {/* Circular Logo Mask Base */}
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-stone-200/70 bg-white flex items-center justify-center p-2.5 transition-all duration-200 shadow-3xs group-hover:border-[var(--color-primary-green)] group-hover:shadow-xs">
              {store.logo_url ? <img
                width={48}
                height={48}
                src={store.logo_url}
                alt={`${store.name} brand emblem`}
                loading="lazy"
                decoding="async"
                className="max-w-full max-h-full object-contain transition-transform duration-200 group-hover:scale-105"
                onError={(e) => {
                  // Text badge fallback if asset is missing locally
                  e.target.style.display = "none";
                  e.target.parentNode.innerHTML = `<span class="text-[10px] font-bold text-stone-400 tracking-tighter">${store.name.substring(0, 3).toUpperCase()}</span>`;
                }}
              /> : <span className="text-[10px] font-bold text-stone-400">{store.name.slice(0,3).toUpperCase()}</span>}
            </div>

            {/* Truncated Text Title String */}
            <span className="text-[10px] font-bold text-stone-500 tracking-tight text-center truncate w-full group-hover:text-stone-900 transition-colors">
              {store.name}
            </span>
          </Link>
        ))}
      </div>

    </div>
  );
}
