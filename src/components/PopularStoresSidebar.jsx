"use client";
import Link from "next/link";
import Image from "next/image";

export default function PopularStoresAside() {
  // Array holding 10 popular stores with their local path destinations
  const popularStores = [
    { id: 1, name: "Amazon", logo: "/images/amazon_logo.svg" },
    { id: 2, name: "Walmart", logo: "/images/walmart_logo.png" },
    { id: 3, name: "Target", logo: "/images/target_logo.svg" },
    { id: 4, name: "Best Buy", logo: "/images/best_buy_logo.svg" },
    { id: 5, name: "Expedia", logo: "/images/expedia.svg" },
    { id: 6, name: "Nike", logo: "/images/neke_logo.svg" },
    { id: 7, name: "Lululemon", logo: "/images/lululemon_logo.svg" },
    { id: 8, name: "Adidas", logo: "/images/adidas_logo.svg" },
    { id: 9, name: "Puma", logo: "/images/puma_logo.svg" },
  ];

  return (
    <div className="bg-white border border-stone-200/80 rounded-2xl p-5 sm:p-6 shadow-sm w-full max-w-sm text-left">
      
      {/* Component Title */}
      <h3 className="text-base font-black text-stone-900 tracking-tight mb-5">
        Popular Stores
      </h3>

      {/* 10-Store Symmetric Layout Grid */}
      <div className="grid grid-cols-3 gap-x-2 gap-y-4">
        {popularStores.map((store) => (
          <button
            key={store.id}
            onClick={() => console.log(`Navigating to ${store.name} storefront`)}
            className="flex flex-col items-center space-y-1.5 group focus:outline-hidden"
            title={`View ${store.name} Coupons`}
          >
            {/* Circular Logo Mask Base */}
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-stone-200/70 bg-white flex items-center justify-center p-2.5 transition-all duration-200 shadow-3xs group-hover:border-[var(--color-primary-green)] group-hover:shadow-xs">
              <Image
                width={100}
                height={100}
                src={store.logo}
                alt={`${store.name} brand emblem`}
                className="max-w-full max-h-full object-contain transition-transform duration-200 group-hover:scale-105"
                onError={(e) => {
                  // Text badge fallback if asset is missing locally
                  e.target.style.display = "none";
                  e.target.parentNode.innerHTML = `<span class="text-[10px] font-black text-stone-400 tracking-tighter">${store.name.substring(0, 3).toUpperCase()}</span>`;
                }}
              />
            </div>

            {/* Truncated Text Title String */}
            <span className="text-[10px] font-bold text-stone-500 tracking-tight text-center truncate w-full group-hover:text-stone-900 transition-colors">
              {store.name}
            </span>
          </button>
        ))}
      </div>

    </div>
  );
}