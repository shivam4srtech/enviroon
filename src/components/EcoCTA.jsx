"use client";

import React from "react";
import { Trees, ArrowRight, ExternalLink } from "lucide-react";

export default function EcoCTA() {
  return (
    <section className="py-5 pb-16 bg-[var(--color-white)] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core CTA Box */}
        <div className="relative rounded-[2.5rem] bg-[var(--color-deep-green)] text-[var(--color-white)] p-8 sm:p-16 text-center overflow-hidden shadow-2xl border border-[var(--color-white)]/10">
          
          {/* Subtle Dynamic Ambient Backlighting */}
          <div className="absolute top-[-20%] left-[-10%] w-[30rem] h-[30rem] bg-[var(--color-primary-green)] rounded-full blur-[100px] opacity-40 pointer-events-none animate-pulse [animation-duration:6s]" />
          <div className="absolute bottom-[-20%] right-[-10%] w-[25rem] h-[25rem] bg-[var(--color-accent-yellow)] rounded-full blur-[90px] opacity-20 pointer-events-none" />

          {/* Decorative Floating Leaves Icons */}
          <div className="absolute top-12 left-12 opacity-10 transform -rotate-12 hidden md:block">
            <Trees className="w-16 h-16" />
          </div>
          <div className="absolute bottom-12 right-12 opacity-10 transform rotate-45 hidden md:block">
            <Trees className="w-12 h-12" />
          </div>

          {/* Main Content Interface */}
          <div className="relative z-10 max-w-2xl mx-auto space-y-8">
            
            <div className="inline-flex items-center justify-center p-3 bg-[var(--color-white)]/10 rounded-2xl border border-[var(--color-white)]/10 backdrop-blur-md">
              <Trees className="w-6 h-6 text-[var(--color-accent-yellow)]" />
            </div>

            <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.2]">
              Turn Everyday Purchases <br className="hidden sm:inline" />
              Into <span className="text-[var(--color-accent-yellow)]">Climate Action</span>
            </h2>

            <p className="text-sm sm:text-base text-[var(--color-mint-bg)]/80 max-w-xl mx-auto leading-relaxed">
              Join thousands of carbon-conscious digital consumers modifying their everyday shopping behaviors. Explore hundreds of our certified merchant brand partners today.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto bg-[var(--color-primary-green)] hover:bg-[var(--color-white)] text-[var(--color-white)] hover:text-[var(--color-deep-green)] px-8 py-4 rounded-full font-bold text-base shadow-lg transition-all duration-300 flex items-center justify-center space-x-2 group border border-transparent hover:border-[var(--color-primary-green)]">
                <span>Start Exploring Brands</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button className="w-full sm:w-auto bg-white/5 hover:bg-white/10 text-white border border-white/20 px-8 py-4 rounded-full font-bold text-base transition-all duration-300 flex items-center justify-center space-x-2">
                <span>Enterprise Inquiries</span>
                <ExternalLink className="w-4 h-4 opacity-70" />
              </button>
            </div>

            <p className="text-[11px] text-[var(--color-mint-bg)]/40 tracking-wide">
              No subscription fee • Transparent ledger audit • Powered by registered global afforestation partners
            </p>

          </div>
        </div>

      </div>
    </section>
  );
}