import React from "react";
import Link from "next/link";
import { ArrowRight, MapPin, TreePine, Globe, ShieldCheck, TrendingUp } from "lucide-react";

export default function HomeHero() {
  return (
    <section className="relative min-h-screen pt-28 pb-20 flex items-center overflow-hidden bg-gradient-to-br from-[#EAF7EF] via-[#FFF9EC] to-[#EAF7EF]">
      
      {/* Decorative Organic Background Elements */}
      <div className="absolute top-40 -left-20 w-80 h-80 bg-[#1F7A4D]/5 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#F5B942]/10 rounded-full blur-3xl pointer-events-none" />
      
      {/* Floating detail: Light leaf blur element */}
      <div className="absolute top-24 right-1/4 w-3 h-3 bg-[#1F7A4D]/30 rounded-full animate-bounce duration-1000" />
      <div className="absolute bottom-1/4 left-1/3 w-2 h-2 bg-[#F5B942]/40 rounded-full animate-ping" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Left Column: Copy & CTAs */}
          <div className="lg:col-span-7 space-y-4 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 bg-[#1F7A4D]/10 border border-[#1F7A4D]/20 rounded-full px-4 py-1.5 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-[#1F7A4D] animate-ping" />
              <span className="text-xs font-semibold text-[#0B3D2E] tracking-wide uppercase">
                Next-Gen Corporate Sustainability
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B3D2E] tracking-tight leading-[1.15]">
              Transparent Tree Planting for <span className="text-[#1F7A4D]">Business</span> & Beyond
            </h1>

            <p className="text-base sm:text-lg text-[#5F6B63] max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Plant trees, track every impact, and build meaningful sustainability experiences for customers, employees, and communities.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button className="w-full sm:w-auto bg-[#1F7A4D] hover:bg-[#0B3D2E] text-white px-8 py-4 rounded-full font-bold text-base shadow-lg shadow-[#1F7A4D]/20 hover:shadow-xl transition-all duration-200 flex items-center justify-center space-x-2 group">
                <span>Start Planting</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
               
                className="w-full sm:w-auto bg-white hover:bg-[#EAF7EF] text-[#0B3D2E] border border-[#1F7A4D]/20 px-8 py-4 rounded-full font-bold text-base shadow-sm transition-all duration-200">
                Explore Platform
              </button>
            </div>

            {/* Stats Cards Row */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-6 max-w-md mx-auto lg:mx-0">
              <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-white shadow-sm text-center">
                <p className="text-xl sm:text-2xl font-black text-[#0B3D2E]">1M+</p>
                <p className="text-xs text-[#5F6B63] mt-1">Trees Planted</p>
              </div>
              <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-white shadow-sm text-center">
                <p className="text-xl sm:text-2xl font-black text-[#0B3D2E]">50+</p>
                <p className="text-xs text-[#5F6B63] mt-1">Countries</p>
              </div>
              <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-white shadow-sm text-center border-b-2 border-b-[#F5B942]">
                <p className="text-xl sm:text-2xl font-black text-[#1F7A4D]">100%</p>
                <p className="text-xs text-[#5F6B63] mt-1">Trackable</p>
              </div>
            </div>
          </div>

          {/* Right Column: Dashboard Mockup */}
          <div className="lg:col-span-5 relative w-full max-w-md lg:max-w-none mx-auto">
            
            {/* Soft Glowing Background Ring */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#1F7A4D]/10 to-[#F5B942]/10 rounded-full blur-2xl transform scale-105" />

            {/* Main Mockup Container */}
            <div className="relative bg-white/90 backdrop-blur-md rounded-3xl p-6 shadow-2xl border border-white/60 overflow-hidden">
              
              {/* Header inside Mockup */}
              <div className="flex items-center justify-between pb-4 border-b border-[#EAF7EF]">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-[#EAF7EF] flex items-center justify-center">
                    <TreePine className="w-5 h-5 text-[#1F7A4D]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#1A1A1A]">Tree #ET-89421</h4>
                    <p className="text-xs text-[#5F6B63] flex items-center">
                      <MapPin className="w-3 h-3 text-[#F5B942] mr-0.5" /> Madagascar Mangrove
                    </p>
                  </div>
                </div>
                <span className="bg-[#1F7A4D]/10 text-[#1F7A4D] px-2.5 py-1 rounded-full text-xs font-semibold">
                  Active Growth
                </span>
              </div>

              {/* Map/Image Placeholder Area */}
              <div className="my-5 relative h-48 rounded-2xl bg-gradient-to-br from-[#0B3D2E]/10 to-[#1F7A4D]/20 overflow-hidden border border-[#EAF7EF] flex items-center justify-center">
                
                {/* Simulated Grid/Map design */}
                <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:14px_24px]" />
                
                {/* Centered Map Pin Marker */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center transform animate-bounce">
                    <Globe className="w-6 h-6 text-[#1F7A4D]" />
                  </div>
                  <div className="w-4 h-1 bg-black/20 rounded-full blur-[2px] mt-1" />
                </div>

                {/* Micro floating data card inside mockup */}
                <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-sm p-3 rounded-xl shadow-md border border-[#EAF7EF] flex items-center justify-between">
                  <span className="text-xs font-medium text-[#1A1A1A]">Farmer: Jean K.</span>
                  <span className="text-[10px] text-white bg-[#0B3D2E] px-2 py-0.5 rounded-md font-mono">
                    ID: 44.102°S
                  </span>
                </div>
              </div>

              {/* Metrics Progress bars inside Mockup */}
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span className="text-[#5F6B63] flex items-center">
                      <ShieldCheck className="w-3.5 h-3.5 mr-1 text-[#1F7A4D]" /> CO₂ Offset Capacity
                    </span>
                    <span className="text-[#0B3D2E]">22.4 kg / yr</span>
                  </div>
                  <div className="w-full bg-[#EAF7EF] h-2 rounded-full overflow-hidden">
                    <div className="bg-[#1F7A4D] h-full w-[78%] rounded-full" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span className="text-[#5F6B63] flex items-center">
                      <TrendingUp className="w-3.5 h-3.5 mr-1 text-[#F5B942]" /> Project Health Score
                    </span>
                    <span className="text-[#0B3D2E]">98% Excellent</span>
                  </div>
                  <div className="w-full bg-[#EAF7EF] h-2 rounded-full overflow-hidden">
                    <div className="bg-[#F5B942] h-full w-[98%] rounded-full" />
                  </div>
                </div>
              </div>

            </div>

            {/* Small Side Badge floating off the main mockup */}
            <div className="absolute -bottom-8 -left-6 bg-white p-3 rounded-xl shadow-xl border border-[#1F7A4D]/10 hidden sm:flex items-center space-x-3 max-w-[200px]">
              <div className="w-9 h-9 rounded-xl bg-[#F5B942]/10 flex items-center justify-center flex-shrink-0">
                <span className="text-lg">🎁</span>
              </div>
              <div>
                <p className="text-xs font-bold text-[#1A1A1A]">Ready to Gift</p>
                <p className="text-[10px] text-[#5F6B63]">Generate automated custom tree vouchers.</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}