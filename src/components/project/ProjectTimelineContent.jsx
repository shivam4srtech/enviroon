'use client';

import React from 'react';
import { Compass, Network, FileCheck } from 'lucide-react';

export default function ProjectTimelineContent() {
  const steps = [
    {
      phase: "Phase 01",
      title: "Algorithmic Site Profiling & Geo-Fencing Calibration",
      icon: <Compass className="w-4 h-4 text-[#1F7A4D]" />,
      body: "Before ground team mobilization begins, structural satellite telemetry systems execute multi-spectral analysis sweeps. This determines soil nutrient vectors, micro-climate water flow lines, and maps an isolated perimeter line to prevent encroachment tracking conflicts."
    },
    {
      phase: "Phase 02",
      title: "Localized Nursery Logistics & Organic Sourcing",
      icon: <Network className="w-4 h-4 text-[#F5B942]" />,
      body: "We partner exclusively with certified localized farming hubs to cultivate fire-resistant, premium seed stock variants. Deploying local workforces establishes resilient economic infrastructure directly inside vulnerable zones."
    },
    {
      phase: "Phase 03",
      title: "Immutable Webhook Registry Logging",
      icon: <FileCheck className="w-4 h-4 text-[#1F7A4D]" />,
      body: "Every single seedling lot introduced to the field passes through a digital registration checkpoint. Batches emit verifiable geolocation pings mapped instantly onto public compliance ledgers for fully audited corporate carbon offset matching reporting."
    }
  ];

  return (
    <article className="w-full bg-white  p-6 sm:p-10 my-8 text-left space-y-8">
      <div className="space-y-2 border-b border-[#D8EBDD]/60 pb-4">
        <h2 className="text-xl sm:text-2xl font-black text-[#0B3D2E] tracking-tight">
          Operational Pipeline Blueprint
        </h2>
        <p className="text-xs sm:text-sm text-[#5F6B63] font-medium">
          An interactive, blog-style breakdown outlining our end-to-end planting verification architecture.
        </p>
      </div>

      <div className="relative border-l border-[#D8EBDD] ml-3 pl-6 space-y-8">
        {steps.map((step, idx) => (
          <div key={idx} className="relative group/step">
            {/* Timeline Bullet Anchor */}
            <div className="absolute -left-[37px] top-0.5 w-6 h-6 rounded-lg bg-white border border-[#D8EBDD] shadow-xs flex items-center justify-center group-hover/step:border-[#1F7A4D] transition-colors duration-300">
              {step.icon}
            </div>

            {/* Content Display Block */}
            <div className="space-y-2">
              <span className="font-mono text-[10px] font-black uppercase tracking-widest text-[#1F7A4D] bg-[#EAF7EF] px-2 py-0.5 rounded-md">
                {step.phase}
              </span>
              <h3 className="text-base sm:text-lg font-black text-[#0B3D2E] tracking-tight group-hover/step:text-[#1F7A4D] transition-colors duration-200">
                {step.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#5F6B63] font-medium leading-relaxed max-w-3xl">
                {step.body}
              </p>
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}