"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AboutCouponsWidget() {
  return (
    <div className="bg-white border border-stone-200/80 rounded-2xl p-5 shadow-3xs text-left w-full relative overflow-hidden">
      
      {/* Structural Copy Block Elements */}
      <div className="relative z-10 space-y-4 max-w-[90%] pb-6">
        <h3 className="text-xs font-black text-stone-900 uppercase tracking-tight">
          About Enviroon Coupons
        </h3>
        
        <div className="space-y-3 text-[11px] font-semibold text-stone-500 leading-relaxed">
          <p>
            When you shop using our coupons, we earn a small commission — at no extra cost to you.
          </p>
          <p>
            That commission helps us fund tree-planting projects around the world.
          </p>
        </div>

        {/* CTA Interactivity Line */}
        <div className="pt-1">
          <Link
            href="/how-it-works"
            className="inline-flex items-center space-x-1 text-xs font-black text-[var(--color-primary-green)] hover:underline group"
          >
            <span>Learn How It Works</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>

      

    </div>
  );
}