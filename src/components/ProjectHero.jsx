"use client";

import React from "react";
import { Globe, MapPin, ShieldCheck, Milestone } from "lucide-react";

export default function ProjectHero({ projects = [] }) {
  const totalTrees = projects.reduce((sum, project) => sum + Number(project.planted_count || 0), 0);
  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-br from-[var(--color-mint-bg)] via-[var(--color-white)] to-[var(--color-soft-cream)]">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-[45rem] h-[45rem] bg-[var(--color-primary-green)]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-[-10%] w-[35rem] h-[35rem] bg-[var(--color-accent-yellow)]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto space-y-6">
          
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-[var(--color-white)] border border-[var(--color-border-soft)] rounded-full px-4 py-1.5 shadow-sm">
            <Milestone className="w-4 h-4 text-[var(--color-primary-green)]" />
            <span className="text-xs font-bold text-[var(--color-deep-green)] tracking-wider uppercase">
              Real-Time Verification Index
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[var(--color-deep-green)] tracking-tight leading-[1.15]">
            Transparent Forests, <br />
            <span className="text-[var(--color-primary-green)]">Tracked Every Step</span> of the Way.
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-[var(--color-gray-text)] max-w-2xl mx-auto leading-relaxed">
            Every qualified brand purchase on Enviroon maps directly to native restoration zones. Explore {projects.length || "our"} verified planting locations, trace individual site coordinates, and monitor {totalTrees ? totalTrees.toLocaleString() : "our collective"} trees funded.
          </p>

          {/* Quick Pillar Micro-Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-10 max-w-3xl mx-auto">
            <div className="bg-[var(--color-card-bg)] p-5 rounded-2xl border border-[var(--color-border-soft)] shadow-sm flex items-center space-x-4">
              <div className="p-3 bg-[var(--color-mint-bg)] rounded-xl text-[var(--color-primary-green)]">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="text-left">
                <h4 className="text-sm font-bold text-[var(--color-dark-text)]">Geo-Located</h4>
                <p className="text-xs text-[var(--color-gray-text)]">Precise site tracking</p>
              </div>
            </div>

            <div className="bg-[var(--color-card-bg)] p-5 rounded-2xl border border-[var(--color-border-soft)] shadow-sm flex items-center space-x-4">
              <div className="p-3 bg-[var(--color-mint-bg)] rounded-xl text-[var(--color-primary-green)]">
                <Globe className="w-5 h-5" />
              </div>
              <div className="text-left">
                <h4 className="text-sm font-bold text-[var(--color-dark-text)]">100% Native</h4>
                <p className="text-xs text-[var(--color-gray-text)]">Biodiverse species only</p>
              </div>
            </div>

            <div className="bg-[var(--color-card-bg)] p-5 rounded-2xl border border-[var(--color-border-soft)] shadow-sm flex items-center space-x-4">
              <div className="p-3 bg-[var(--color-soft-cream)] rounded-xl text-[var(--color-accent-yellow)]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="text-left">
                <h4 className="text-sm font-bold text-[var(--color-dark-text)]">Audited Data</h4>
                <p className="text-xs text-[var(--color-gray-text)]">Third-party checked</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
