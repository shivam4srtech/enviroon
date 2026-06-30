'use client';

import React from 'react';
import { Target, BarChart3, Fingerprint, Activity } from 'lucide-react';

export default function ProjectMetricsData({ metrics }) {
  const currentMetrics = metrics || {
    planted: 1840000,
    goal: 2500000,
    targetPercent: 73,
    carbonOffset: "42,500 MT/yr",
    integrityHash: "ENV-MDG-902X"
  };

  return (
    <section className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-8 px-5">
      
      {/* Metric Card 1: Progress Tracker */}
      <div className="bg-white border border-[#D8EBDD] rounded-2xl p-5 text-left flex flex-col justify-between space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-black uppercase tracking-wider text-[#5F6B63]">Deployment Volume</span>
          <Target className="w-4 h-4 text-[#1F7A4D]" />
        </div>
        <div className="space-y-1">
          <h3 className="text-xl sm:text-2xl font-bold text-[#0B3D2E]">
            {currentMetrics.planted.toLocaleString()}
          </h3>
          <p className="text-[11px] text-[#5F6B63] font-semibold">
            Planted of {currentMetrics.goal.toLocaleString()} targets
          </p>
        </div>
        <div className="w-full space-y-1">
          <div className="w-full h-1.5 bg-[#D8EBDD]/60 rounded-full overflow-hidden">
            <div className="h-full bg-[#1F7A4D] rounded-full" style={{ width: `${currentMetrics.targetPercent}%` }} />
          </div>
          <div className="flex justify-between text-[10px] font-bold text-[#1F7A4D]">
            <span>Active Progress</span>
            <span>{currentMetrics.targetPercent}%</span>
          </div>
        </div>
      </div>

      {/* Metric Card 2: Impact Calculations */}
      <div className="bg-white border border-[#D8EBDD] rounded-2xl p-5 text-left flex flex-col justify-between space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-black uppercase tracking-wider text-[#5F6B63]">Carbon Absorption</span>
          <BarChart3 className="w-4 h-4 text-[#F5B942]" />
        </div>
        <div className="space-y-1">
          <h3 className="text-xl sm:text-2xl font-bold text-[#0B3D2E]">
            {currentMetrics.carbonOffset}
          </h3>
          <p className="text-[11px] text-[#5F6B63] font-semibold">
            Calculated dynamic sequestration velocity
          </p>
        </div>
        <span className="inline-block self-start text-[9px] font-black uppercase tracking-wider px-2 py-0.5 bg-[#FFF9EC] text-[#F5B942] rounded border border-[#F5B942]/20">
          Real-Time Yield
        </span>
      </div>

      {/* Metric Card 3: Registry Authentication */}
      <div className="bg-white border border-[#D8EBDD] rounded-2xl p-5 text-left flex flex-col justify-between space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-black uppercase tracking-wider text-[#5F6B63]">Registry Node</span>
          <Fingerprint className="w-4 h-4 text-[#1F7A4D]" />
        </div>
        <div className="space-y-1">
          <h3 className="text-xl font-mono font-black text-[#0B3D2E] truncate">
            {currentMetrics.integrityHash}
          </h3>
          <p className="text-[11px] text-[#5F6B63] font-semibold">
            Immutable public tracking index key
          </p>
        </div>
        <span className="inline-block self-start text-[9px] font-black uppercase tracking-wider px-2 py-0.5 bg-[#EAF7EF] text-[#1F7A4D] rounded border border-[#D8EBDD]/40">
          SECURE ASSERTIOn
        </span>
      </div>

      {/* Metric Card 4: Operational Pulse */}
      <div className="bg-[#EAF7EF]/30 border border-[#D8EBDD] rounded-2xl p-5 text-left flex flex-col justify-between space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-black uppercase tracking-wider text-[#1F7A4D]">Telemetry Stream</span>
          <Activity className="w-4 h-4 text-[#1F7A4D] animate-pulse" />
        </div>
        <div className="space-y-1">
          <h3 className="text-xl sm:text-2xl font-bold text-[#0B3D2E]">
            Operational
          </h3>
          <p className="text-[11px] text-[#5F6B63] font-semibold">
            Satellite checking system connection solid
          </p>
        </div>
        <span className="text-[10px] font-bold text-[#1F7A4D]">
          Updated 4 mins ago
        </span>
      </div>

    </section>
  );
}