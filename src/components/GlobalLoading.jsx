"use client";

import React from "react";
import { TreePine, Sparkles, RefreshCw } from "lucide-react";

export default function GlobalLoading() {
  return (
    <div className="bg-[#EAF7EF]/60 min-h-screen fixed inset-0 z-50 flex flex-col items-center justify-center p-4 backdrop-blur-md transition-all duration-300">
      
      {/* 1. Dynamic Breathing Ambient Background Orbs */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-[#1F7A4D]/10 rounded-full blur-3xl pointer-events-none animate-pulse duration-[4000ms]" />
      <div className="absolute bottom-1/4 right-1/4 w-[24rem] h-[24rem] bg-[#FFF9EC]/60 rounded-full blur-3xl pointer-events-none animate-pulse duration-[3000ms]" />

      {/* 2. Main Loading Card Assembly */}
      <div className="relative flex flex-col items-center space-y-6 max-w-xs text-center">
        
        {/* Core Animated Icon Cluster */}
        <div className="relative flex items-center justify-center w-24 h-24">
          
          {/* Outer Layer: Continuous Dotted Spinner Ring */}
          <div className="absolute inset-0 rounded-3xl border-2 border-dashed border-[#1F7A4D]/40 animate-[spin_10s_linear_infinite]" />
          
          {/* Middle Layer: High-Speed Scanning Radar Wave */}
          <div className="absolute w-20 h-20 rounded-2xl border border-[#1F7A4D]/20 animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite]" />
          
          {/* Centerpiece: Glowing Branded Glass Container */}
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#1F7A4D] to-[#0B3D2E] text-white flex items-center justify-center shadow-xl shadow-[#1F7A4D]/30 relative z-10 animate-[pulse_1.5s_ease-in-out_infinite]">
            <TreePine className="w-8 h-8 text-white animate-[bounce_2s_infinite]" />
          </div>

          {/* Micro Orbiting Sparkle Accent */}
          <div className="absolute -top-1 -right-1 text-amber-400 animate-[bounce_1.2s_infinite]">
            <Sparkles className="w-4 h-4 fill-amber-400 drop-shadow-[0_2px_8px_rgba(251,191,36,0.5)]" />
          </div>
        </div>

        {/* 3. Text Framework with Staggered Triple-Dot Bounces */}
        <div className="space-y-2 z-10">
          <div className="flex items-center justify-center space-x-2 text-sm font-black text-[#0B3D2E] uppercase tracking-widest">
            <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#1F7A4D]" />
            <span>Cultivating Grid</span>
            <span className="flex space-x-1 items-center pt-1">
              <span className="w-1.5 h-1.5 bg-[#1F7A4D] rounded-full animate-[bounce_1s_infinite_minus-0.3s]" style={{ animationDelay: "-0.3s" }} />
              <span className="w-1.5 h-1.5 bg-[#1F7A4D] rounded-full animate-[bounce_1s_infinite_minus-0.15s]" style={{ animationDelay: "-0.15s" }} />
              <span className="w-1.5 h-1.5 bg-[#1F7A4D] rounded-full animate-[bounce_1s_infinite]" />
            </span>
          </div>
          
          <p className="text-[11px] font-bold text-[#5F6B63] max-w-[220px] mx-auto leading-relaxed">
            Parsing affiliate merchant data & prepping carbon offsets...
          </p>
        </div>

        {/* 4. Fluid Infinite Shimmer Loading Bar */}
        <div className="w-44 h-1.5 bg-[#1F7A4D]/10 rounded-full overflow-hidden relative shadow-inner">
          <div 
            className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-[#1F7A4D] via-emerald-400 to-[#1F7A4D] w-1/2 rounded-full animate-[shimmer_1.5s_ease-in-out_infinite]"
          />
        </div>

      </div>
    </div>
  );
}