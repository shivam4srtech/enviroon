"use client";

import Link from "next/link";
import { mainSitePath } from "@/lib/mainSiteUrls";

function categoryInitials(name = "") {
  return name.slice(0, 3).toUpperCase() || "CAT";
}

export default function CategorySidebar({ categories = [] }) {
  const nearbyCategories = categories.filter((category) => category?.slug).slice(0, 10);
  if (!nearbyCategories.length) return null;

  return (
    <div className="bg-white border border-stone-200/80 rounded-2xl p-5 sm:p-6 shadow-sm w-full text-left">
      <h3 className="text-base font-bold text-stone-900 tracking-tight mb-5">
        <Link href={mainSitePath("/store-category")} className="hover:text-[var(--color-primary-green)] transition-colors">
          Category
        </Link>
      </h3>

      <div className="grid grid-cols-3 gap-x-2 gap-y-4">
        {nearbyCategories.map((category) => (
          <Link
            href={mainSitePath(`/category/${category.slug}`)}
            key={category.id || category.slug}
            className="flex flex-col items-center space-y-1.5 group focus:outline-hidden"
            title={`View ${category.name} stores`}
          >
            <div
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-stone-200/70 bg-white flex items-center justify-center p-2.5 transition-all duration-200 shadow-3xs group-hover:border-[var(--color-primary-green)] group-hover:shadow-xs"
              style={category.color ? { backgroundColor: `${category.color}14` } : undefined}
            >
              {category.icon && /^https?:\/\//i.test(category.icon) ? (
                <img
                  width={100}
                  height={100}
                  src={category.icon}
                  alt={`${category.name} category icon`}
                  className="max-w-full max-h-full object-contain transition-transform duration-200 group-hover:scale-105"
                />
              ) : category.icon ? (
                <span className="text-base leading-none">{category.icon}</span>
              ) : (
                <span
                  className="text-[10px] font-bold tracking-tighter"
                  style={{ color: category.color || "#78716c" }}
                >
                  {categoryInitials(category.name)}
                </span>
              )}
            </div>

            <span className="text-[10px] font-bold text-stone-500 tracking-tight text-center truncate w-full group-hover:text-stone-900 transition-colors">
              {category.name}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
