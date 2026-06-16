"use client";

import React from "react";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";

export default function Pagination({ 
  currentPage = 1, 
  totalPages = 19, 
  onPageChange 
}) {
  
  // Logic to build pagination page array dynamically (e.g., [1, 2, 3, 4, '...', 19])
  const renderPages = () => {
    const pages = [];
    
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      // Always include first page
      pages.push(1);
      
      if (currentPage > 3) {
        pages.push("dots-left");
      }
      
      // Determine middle sliding block
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      
      for (let i = start; i <= end; i++) {
        // Prevent duplicating boundary numbers
        if (!pages.includes(i)) pages.push(i);
      }
      
      if (currentPage < totalPages - 2) {
        pages.push("dots-right");
      }
      
      // Always include last page
      if (!pages.includes(totalPages)) {
        pages.push(totalPages);
      }
    }
    return pages;
  };

  const pagesArray = renderPages();

  return (
    <nav 
      aria-label="Pagination Navigation" 
      className="flex items-center justify-center space-x-1.5 py-6 w-full text-xs font-bold"
    >
      
      {/* ================= PREVIOUS PAGE BUTTON ================= */}
      <button
        onClick={() => currentPage > 1 && onPageChange?.(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Go to previous page"
        className="w-9 h-9 flex items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-500 hover:text-stone-900 hover:bg-stone-50 hover:border-stone-300 disabled:opacity-40 disabled:hover:bg-white disabled:hover:border-stone-200 disabled:cursor-not-allowed transition-all duration-200 shadow-3xs"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      {/* ================= DYNAMIC PAGE CLUSTER GRID ================= */}
      <div className="flex items-center space-x-1.5">
        {pagesArray.map((page, index) => {
          // Render Left Elided Dots Block
          if (page === "dots-left" || page === "dots-right") {
            return (
              <span 
                key={`dots-${index}`}
                className="w-9 h-9 flex items-center justify-center text-stone-400"
              >
                <MoreHorizontal className="w-3.5 h-3.5" />
              </span>
            );
          }

          const isCurrent = currentPage === page;

          return (
            <button
              key={`page-${page}`}
              onClick={() => onPageChange?.(page)}
              aria-current={isCurrent ? "page" : undefined}
              aria-label={`Go to page ${page}`}
              className={`w-9 h-9 flex items-center justify-center rounded-xl border text-xs font-black transition-all duration-200 ${
                isCurrent
                  ? "bg-[var(--color-primary-green,#0B3D2E)] border-[var(--color-primary-green,#0B3D2E)] text-white shadow-2xs shadow-emerald-900/10 scale-102"
                  : "bg-white border-stone-200 text-stone-600 hover:text-stone-900 hover:bg-stone-50 hover:border-stone-300 shadow-3xs"
              } ${
                // Responsive safety rule: hide irrelevant middle pages on mobile breakpoints
                page !== 1 && page !== totalPages && page !== currentPage 
                  ? "hidden sm:flex" 
                  : "flex"
              }`}
            >
              {page}
            </button>
          );
        })}
      </div>

      {/* ================= NEXT PAGE BUTTON ================= */}
      <button
        onClick={() => currentPage < totalPages && onPageChange?.(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Go to next page"
        className="w-9 h-9 flex items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-500 hover:text-stone-900 hover:bg-stone-50 hover:border-stone-300 disabled:opacity-40 disabled:hover:bg-white disabled:hover:border-stone-200 disabled:cursor-not-allowed transition-all duration-200 shadow-3xs"
      >
        <ChevronRight className="w-4 h-4" />
      </button>

    </nav>
  );
}