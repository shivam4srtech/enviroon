"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";

export default function ImpactfulProject() {
  // Production ready structural array mimicking image_099723.png exactly
  const projects = [
    {
      id: 1,
      title: "Mangrove Estuary Ecosystem",
      location: "Mahajanga Province, Madagascar",
      status: "ACTIVE",
      progress: 72,
      metricText: "72% Funded",
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=600&q=80", // High-quality natural ecosystem asset
    },
    {
      id: 2,
      title: "Peatland Canopy Restoration",
      location: "West Kalimantan, Indonesia",
      status: "ACTIVE",
      progress: 86,
      metricText: "86% Funded",
      image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=600&q=80", // Dense jungle canopy layout
    },
    {
      id: 3,
      title: "Agroforestry & Community Food Forests",
      location: "Arusha Region, Tanzania",
      status: "COMPLETED",
      progress: 100,
      metricText: "100% Completed",
      image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=600&q=80", // Reforestation team/planting layout
    },
  ];

  return (
    <section className="w-full bg-[var(--color-mint-bg)]/20 py-14 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* ================= LEFT TITLE COLUMN (4 SUB-TRACKS) ================= */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24 text-left">
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold text-[var(--color-deep-green)] tracking-tight leading-tight">
                Our Impactful<br />Projects
              </h2>
              <p className="text-sm sm:text-base text-stone-600 leading-relaxed font-medium">
                We partner with verified organizations around the world to restore forests, create jobs, and strengthen local communities.
              </p>
            </div>

            <div>
              <button className="inline-flex items-center space-x-2 bg-[var(--color-primary-green)] hover:bg-[var(--color-deep-green)] text-white font-bold text-xs px-5 py-3.5 rounded-xl shadow-sm hover:shadow-md transition-all group">
                <span>View More Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>

          {/* ================= RIGHT CARDS COLUMN (8 SUB-TRACKS) ================= */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            {projects.map((project) => (
              <div 
                key={project.id} 
                className="bg-white border border-[var(--color-border-soft)] rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full group"
              >
                
                {/* Image Aspect Holder Frame */}
                <div className="relative w-full aspect-[4/3] bg-stone-100 flex-shrink-0">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                    sizes="(max-w-7xl) 33vw, 100vw"
                  />
                  
                  {/* Status Overlay Badges */}
                  <div className="absolute top-3 left-3 z-10">
                    <span className={`text-[9px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md border backdrop-blur-md inline-block ${
                      project.status === "COMPLETED"
                        ? "bg-emerald-600 border-emerald-500 text-white"
                        : "bg-[var(--color-mint-bg)]/90 border-[var(--color-primary-green)]/20 text-[var(--color-primary-green)]"
                    }`}>
                      {project.status}
                    </span>
                  </div>
                </div>

                {/* Card Meta Content Body Area */}
                <div className="p-4 flex flex-col justify-between flex-1 space-y-4">
                  
                  {/* Top Text Meta */}
                  <div className="space-y-2">
                    <h3 className="text-sm font-black text-stone-900 tracking-tight leading-snug min-h-[40px] line-clamp-2">
                      {project.title}
                    </h3>
                    
                    <div className="flex items-center space-x-1 text-[11px] text-stone-500 font-semibold truncate">
                      <MapPin className="w-3.5 h-3.5 text-stone-400 flex-shrink-0" />
                      <span className="truncate">{project.location}</span>
                    </div>
                  </div>

                  {/* Bottom Operational Linear Progress Bar Track */}
                  <div className="space-y-1.5 pt-2">
                    <div className="text-[10px] font-bold text-stone-400 uppercase tracking-wide">
                      {project.metricText}
                    </div>
                    <div className="w-full h-1.5 bg-stone-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-[var(--color-primary-green)] rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  </div>

                </div>

              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}