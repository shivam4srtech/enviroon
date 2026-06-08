"use client";

import React, { useState } from "react";
import Link from "next/link";
import { TreePine, Home, MapPinOff, ArrowRight, CornerDownRight, Heart } from "lucide-react";

export default function NotFound() {
  const [favorites, setFavorites] = useState({});

  const toggleFavorite = (id) => {
    setFavorites(prev => ({ ...prev, [id] : !prev[id]}));
  };

  // Mock data for high-conversion eco-links we can suggest on this page
  const suggestedLinks = [
    { name: "Electronics Deals", href: "/category/electronics", initials: "EL" },
    { name: "Fashion Coupons", href: "/category/fashion", initials: "FA" },
    { name: "Sports Vouchers", href: "/category/sports", initials: "SP" }
  ];

  return (
    <div className="bg-[var(--color-mint-bg)]/20 min-h-screen pt-32 pb-24 relative overflow-hidden flex items-center justify-center">
      {/* Premium backdrop blurs matching project aesthetic */}
      <div className="absolute top-24 -left-20 w-96 h-96 bg-[var(--color-primary-green)]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -right-20 w-[30rem] h-[30rem] bg-[var(--color-accent-yellow)]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10 w-full">
        
        {/* ================= 1. THE MAIN "LOST IN THE WOODS" ERROR BLOCK ================= */}
        <div className="bg-[var(--color-card-bg)] border border-[var(--color-border-soft)] rounded-[2.5rem] p-6 sm:p-12 shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-10 bg-white">
          
          {/* Internal Decorative Orb Patch */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-primary-green)]/5 rounded-full blur-3xl pointer-events-none" />

          {/* Error Message & Core Navigation Narrative */}
          <div className="space-y-4 max-w-xl text-center md:text-left relative z-10 flex-1">
            <div className="inline-flex items-center space-x-1.5 text-xs font-black uppercase tracking-widest text-[var(--color-primary-green)] bg-[var(--color-mint-bg)] border border-[var(--color-primary-green)]/10 px-3 py-1 rounded-full">
              <TreePine className="w-4 h-4 animate-pulse" />
              <span>ERROR 404</span>
            </div>
            
            <h1 className="text-3xl sm:text-5xl font-black text-[#0B3D2E] tracking-tight">
              Looks like you've got lost in the woods.
            </h1>
            <p className="text-sm sm:text-base text-stone-500 leading-relaxed">
              We couldn't track down the coordinates of the node you were looking for. Maybe it was an outdated link, or perhaps this quadrant just isn't mapped yet. Don't worry, every wrong turn still plants 10 native trees.
            </p>

            <div className="pt-6 flex flex-col sm:flex-row gap-4 items-center justify-center md:justify-start">
              {/* Primary Call to Action to find Home again */}
              <Link
                href="/"
                className="w-full sm:w-auto bg-[#1F7A4D] hover:bg-[#0B3D2E] text-white px-8 py-3.5 rounded-xl text-sm font-black shadow-lg shadow-[#1F7A4D]/10 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center space-x-1.5 group"
              >
                <Home className="w-4 h-4" />
                <span>Return to Ecosystem Hub</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              
              {/* Secondary CTA calling out the help documentation matrix */}
              <Link
                href="/faq"
                className="w-full sm:w-auto text-[#0B3D2E] hover:bg-[#1F7A4D]/5 px-8 py-3.5 rounded-xl text-sm font-bold transition-all flex items-center justify-center space-x-1.5"
              >
                <span>Read Verification Help</span>
              </Link>
            </div>
          </div>

          {/* Large Visual Map/Eco Data Component Stack (4 Columns equivalent footprint on desktop) */}
          <div className="w-full md:w-auto flex-shrink-0 relative z-10 md:ml-10">
            <div className="bg-[#EAF7EF] border-4 border-white rounded-[2rem] p-6 shadow-md flex items-center justify-center w-full md:w-[280px] h-[320px] relative">
              <MapPinOff className="w-20 h-20 text-[#1F7A4D]/20 animate-spin-slow" />
              <div className="absolute bottom-5 left-5 right-5 text-center text-xs font-bold text-[#1F7A4D]">
                <span>Coordinates <span className="font-mono">404</span> Not Found</span>
              </div>
            </div>
          </div>
        </div>

        {/* ================= 2. SUGGESTED ALTERNATIVE CONVERSION LINK PATHWAYS ================= */}
        <div className="space-y-6">
          <div className="flex items-center space-x-2 border-l-4 border-[#1F7A4D] pl-3">
            <CornerDownRight className="w-5 h-5 text-[#1F7A4D]" />
            <h2 className="text-xl font-extrabold text-[#0B3D2E] tracking-tight">
              Suggestions to find your way:
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {suggestedLinks.map((link, idx) => (
              <Link
                key={idx}
                href={link.href}
                className="bg-white border border-[var(--color-border-soft)] hover:border-[var(--color-primary-green)]/30 rounded-2xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 flex items-center justify-between group cursor-pointer relative overflow-hidden"
              >
                <div className="flex items-center space-x-3.5">
                  {/* Dynamic Initial Emblem Badge */}
                  <div className="w-10 h-10 rounded-xl bg-[var(--color-mint-bg)] text-[var(--color-primary-green)] font-black text-xs flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                    {link.initials}
                  </div>
                  <div className="space-y-0.5">
                    <h3 className="text-xs font-black text-stone-400 uppercase tracking-wide">Category Index</h3>
                    <p className="text-sm font-bold text-[#1A1A1A] group-hover:text-[#1F7A4D] transition-colors leading-snug truncate pr-4">
                      {link.name}
                    </p>
                  </div>
                </div>

                {/* Micro Action Indicator */}
                <div className="w-8 h-8 rounded-full border border-[var(--color-border-soft)] text-stone-400 flex items-center justify-center group-hover:bg-[#1F7A4D]/10 group-hover:text-[#1F7A4D] transition-all group-hover:border-[#1F7A4D]/20">
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>

                {/* Decorative Internal Glow Patch */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-[var(--color-primary-green)]/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-bl-[4rem] pointer-events-none" />
              </Link>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}