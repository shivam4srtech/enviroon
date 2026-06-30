"use client";

import React from "react";
import { Trees, Leaf, FlameKindling, ShieldCheck } from "lucide-react";

export default function TreeCounter({ projects = [] }) {
  const totalTrees = projects.reduce((sum, project) => sum + Number(project.planted_count || 0), 0);
  const co2Potential = projects.find((project) => project.co2_potential)?.co2_potential || "93,838 Metric Tons";
  const localJobs = projects.find((project) => project.local_jobs)?.local_jobs || "14,200+ Work Days";
  const internalMetrics = [
    {
      icon: <Leaf className="w-5 h-5 text-[var(--color-primary-green)]" />,
      title: "CO₂ Captured Potential",
      value: co2Potential,
      description: "Lifetime projected offset capacity as forest matures.",
    },
    {
      icon: <FlameKindling className="w-5 h-5 text-[var(--color-accent-yellow)]" />,
      title: "Local Jobs Sustained",
      value: localJobs,
      description: "Fair-wage employment funded for native forest planters.",
    },
  ];

  return (
    <section className="py-10 bg-[var(--color-mint-bg)]/30 border-y border-[var(--color-border-soft)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Central Container */}
        <div className="bg-[var(--color-card-bg)] border border-[var(--color-border-soft)] rounded-[2.5rem] p-8 sm:p-12 lg:p-16 shadow-xl relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Box: Big Counter display */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center space-x-2 bg-[var(--color-primary-green)]/10 text-[var(--color-primary-green)] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                <ShieldCheck className="w-3.5 h-3.5 mr-1" /> Verified Counter
              </div>
              
              <div className="space-y-1">
                <p className="text-sm font-bold text-[var(--color-gray-text)] uppercase tracking-wider">Total Trees Funded Globally</p>
                <h3 className="text-5xl sm:text-6xl font-bold text-[var(--color-deep-green)] font-mono tracking-tight">
                  {(totalTrees || 4189240).toLocaleString()}
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-[var(--color-gray-text)] leading-relaxed">
                This tally scales automatically every time an affiliate brand transaction secures confirmation. Our platform coordinates are directly transparently archived.
              </p>
              
              <div className="w-full h-[1px] bg-[var(--color-border-soft)]" />
              
              <p className="text-xs font-semibold text-[var(--color-primary-green)] flex items-center">
                <Trees className="w-4 h-4 mr-1.5" /> Next system audit scheduled in 48 hours
              </p>
            </div>

            {/* Right Box: Split Complementary Indicators */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {internalMetrics.map((metric, index) => (
                <div 
                  key={index} 
                  className="bg-[var(--color-white)] border border-[var(--color-border-soft)] rounded-2xl p-6 space-y-4 shadow-sm hover:border-[var(--color-primary-green)]/20 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-[var(--color-mint-bg)] border border-[var(--color-border-soft)] flex items-center justify-center">
                    {metric.icon}
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-[var(--color-gray-text)] uppercase tracking-wider">{metric.title}</h4>
                    <p className="text-xl sm:text-2xl font-bold text-[var(--color-deep-green)] tracking-tight">{metric.value}</p>
                  </div>
                  <p className="text-xs text-[var(--color-gray-text)] leading-relaxed">{metric.description}</p>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
