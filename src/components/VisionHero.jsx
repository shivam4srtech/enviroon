"use client";

import React from "react";
import { ArrowRight, ShoppingBag, Landmark, Trees, ShieldCheck } from "lucide-react";

export default function VisionHero() {
  return (
    <section className="relative  py-10 flex items-center overflow-hidden bg-gradient-to-br from-[var(--color-mint-bg)] via-[var(--color-soft-cream)] to-[var(--color-mint-bg)]">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-20 left-[-10%] w-[40rem] h-[40rem] bg-[var(--color-primary-green)]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-[-5%] w-[35rem] h-[35rem] bg-[var(--color-accent-yellow)]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Side: Content */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 bg-[var(--color-primary-green)]/10 border border-[var(--color-primary-green)]/20 rounded-full px-4 py-1.5 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-[var(--color-primary-green)] animate-ping" />
              <span className="text-xs font-semibold text-[var(--color-deep-green)] tracking-wide uppercase">
                Zero Extra Cost To You
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--color-deep-green)] tracking-tight leading-[1.15]">
              Shop Smarter. Support Brands. <span className="text-[var(--color-primary-green)]">Plant 10 Trees</span> Every Time.
            </h2>

            <p className="text-base sm:text-lg text-[var(--color-gray-text)] max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Empower your purchasing power. By partnering with trusted third-party brands, every qualified purchase you make funds the planting of 10 certified trees. Same price, real environmental impact.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button className="w-full sm:w-auto bg-[var(--color-primary-green)] hover:bg-[var(--color-deep-green)] text-[var(--color-white)] px-8 py-4 rounded-full font-bold text-base shadow-lg shadow-[var(--color-primary-green)]/20 hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2 group">
                <span>Explore Deals</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="w-full sm:w-auto bg-[var(--color-white)] hover:bg-[var(--color-mint-bg)] text-[var(--color-deep-green)] border border-[var(--color-border-soft)] px-8 py-4 rounded-full font-bold text-base shadow-sm transition-all duration-300">
                How It Works
              </button>
            </div>
          </div>

          {/* Right Side: Visual Flow Card */}
          <div className="lg:col-span-5 relative w-full max-w-md lg:max-w-none mx-auto">
            <div className="bg-[var(--color-card-bg)]/90 backdrop-blur-md rounded-3xl p-6 sm:p-8 shadow-2xl border border-[var(--color-white)] relative z-10 space-y-6">
              
              <h3 className="text-lg font-bold text-[var(--color-dark-text)] border-b border-[var(--color-border-soft)] pb-4">
                The Impact Lifecycle
              </h3>

              {/* Step 1 */}
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-[var(--color-mint-bg)] border border-[var(--color-border-soft)] flex items-center justify-center flex-shrink-0">
                  <ShoppingBag className="w-6 h-6 text-[var(--color-primary-green)]" />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-semibold text-[var(--color-gray-text)] uppercase tracking-wider">Step 1</p>
                  <p className="text-sm font-bold text-[var(--color-dark-text)]">Qualified Purchase Made</p>
                </div>
              </div>

              {/* Line */}
              <div className="w-0.5 h-6 bg-gradient-to-b from-[var(--color-primary-green)] to-[var(--color-accent-yellow)] ml-6" />

              {/* Step 2 */}
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-[var(--color-soft-cream)] border border-[var(--color-accent-yellow)]/30 flex items-center justify-center flex-shrink-0">
                  <Landmark className="w-6 h-6 text-[var(--color-accent-yellow)]" />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-semibold text-[var(--color-gray-text)] uppercase tracking-wider">Step 2</p>
                  <p className="text-sm font-bold text-[var(--color-dark-text)]">Partner Brand Approves Referral</p>
                </div>
              </div>

              {/* Line */}
              <div className="w-0.5 h-6 bg-gradient-to-b from-[var(--color-accent-yellow)] to-[var(--color-primary-green)] ml-6" />

              {/* Step 3 */}
              <div className="flex items-center space-x-4 bg-[var(--color-mint-bg)]/50 p-3 rounded-2xl border border-[var(--color-border-soft)]">
                <div className="w-12 h-12 rounded-2xl bg-[var(--color-primary-green)] flex items-center justify-center flex-shrink-0 shadow-md">
                  <Trees className="w-6 h-6 text-[var(--color-white)]" />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-semibold text-[var(--color-primary-green)] uppercase tracking-wider">Result</p>
                  <p className="text-sm font-bold text-[var(--color-deep-green)]">+10 Native Trees Funded</p>
                </div>
              </div>

            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 bg-[var(--color-white)] p-4 rounded-2xl shadow-xl border border-[var(--color-border-soft)] flex items-center space-x-3 max-w-[220px] z-20 animate-bounce [animation-duration:4s]">
              <div className="w-10 h-10 rounded-full bg-[var(--color-primary-green)]/10 flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-5 h-5 text-[var(--color-primary-green)]" />
              </div>
              <div>
                <p className="text-xs font-bold text-[var(--color-dark-text)]">Verified Impact</p>
                <p className="text-[10px] text-[var(--color-gray-text)]">Fully audited global tree planting projects.</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}