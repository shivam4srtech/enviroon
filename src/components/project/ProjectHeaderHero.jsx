'use client';

import React from 'react';
import { MapPin, ShieldCheck, Share2, Trees } from 'lucide-react';

export default function ProjectHeaderHero({ project }) {
  // Safe default data fallback
  const data = project || {
    title: "Mangrove Estuary Ecosystem Restoration Matrix",
    region: "Mahajanga Province, Madagascar",
    status: "Active Planting",
    species: "Rhizophora Mucronata (Mangrove)",
    summary: "A high-throughput carbon capture infrastructure deploying adaptive localized geo-tagging pipelines to re-establish coastal biome defenses and optimize multi-tenant clean sourcing compliance frameworks."
  };

  return (
    <header className="w-full bg-[#FFFFFF]  p-6 sm:p-10 lg:py-24 lg:pb-10 relative overflow-hidden ">
      {/* Structural Engineering Grid Motif Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[linear-gradient(to_right,#1F7A4D_1px,transparent_1px),linear-gradient(to_bottom,#1F7A4D_1px,transparent_1px)] bg-[size:24px_24px]" />
      
      {/* Top Meta Interactive Layer */}
      <div className="flex flex-wrap items-center justify-between gap-4 relative z-10 mb-6">
        <div className="flex items-center gap-2.5">
          <span className="px-3 py-1 bg-[#1F7A4D] text-white text-[10px] font-black uppercase tracking-widest rounded-lg flex items-center gap-1.5 shadow-xs">
            <span className="w-1.5 h-1.5 bg-[#FFF9EC] rounded-full animate-pulse" />
            {data.status}
          </span>
          <div className="flex items-center gap-1 text-[#5F6B63] font-bold text-xs bg-[#EAF7EF]/60 px-2.5 py-1 rounded-lg border border-[#D8EBDD]/60">
            <MapPin className="w-3.5 h-3.5 text-[#1F7A4D]" />
            <span>{data.region}</span>
          </div>
        </div>
        
        <button className="p-2 text-[#5F6B63] hover:text-[#1F7A4D] hover:bg-[#EAF7EF]/50 border border-[#D8EBDD] rounded-xl transition-all cursor-pointer">
          <Share2 className="w-4 h-4" />
        </button>
      </div>

      {/* Main Column Core Copy Block */}
      <div className="max-w-4xl space-y-4 relative z-10 text-left">
        <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-[#0B3D2E] tracking-tight leading-tight">
          {data.title}
        </h1>
        <p className="text-sm sm:text-base text-[#5F6B63] font-medium leading-relaxed max-w-3xl">
          {data.summary}
        </p>

        {/* Primary Target Metric Badges */}
        <div className="pt-4 flex flex-wrap gap-4 text-xs font-bold">
          <div className="flex items-center gap-2 bg-[#FFF9EC] text-[#0B3D2E] border border-[#F5B942]/20 px-3 py-2 rounded-xl">
            <Trees className="w-4 h-4 text-[#F5B942]" />
            <span>Primary Botanical Target: <strong className="font-black text-[#1F7A4D]">{data.species}</strong></span>
          </div>
          <div className="flex items-center gap-2 bg-[#EAF7EF]/40 text-[#1F7A4D] border border-[#D8EBDD]/60 px-3 py-2 rounded-xl">
            <ShieldCheck className="w-4 h-4 text-[#1F7A4D]" />
            <span>Verified Auditable Biome</span>
          </div>
        </div>
      </div>
    </header>
  );
}