"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ShoppingBag, ShieldCheck, TreePine, ArrowUpRight } from "lucide-react";

export default function VisionHero() {
  return (
    <section className="relative pt-24 pb-24 flex items-center overflow-hidden bg-gradient-to-br from-[var(--color-mint-bg)] via-[var(--color-soft-cream)] to-[var(--color-white)]">
      {/* Premium Backlight Orbs */}
      <div className="absolute top-20 left-[-10%] w-[40rem] h-[40rem] bg-[var(--color-primary-green)]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-[-5%] w-[35rem] h-[35rem] bg-[var(--color-accent-yellow)]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Side: Impact Proposition */}
          <div className="lg:col-span-7 space-y-4 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 bg-[var(--color-primary-green)]/10 border border-[var(--color-primary-green)]/20 rounded-full px-4 py-1.5 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-[var(--color-primary-green)] animate-ping" />
              <span className="text-xs font-bold text-[var(--color-deep-green)] tracking-wider uppercase">
                100% Free For Shoppers • Same Retail Prices
              </span>
            </div>

            <h1 className="text-3xl sm:text-4l lg:text-5xl font-bold text-[var(--color-deep-green)] tracking-tight leading-[1.12]">
              Shop Your Favorite Brands. <br />
              We Plant <span className="text-[var(--color-primary-green)] underline decoration-[var(--color-accent-yellow)] decoration-4 underline-offset-4">10 Trees</span> Every Time.
            </h1>

            <p className="text-base sm:text-lg text-[var(--color-gray-text)] max-w-2xl mx-auto lg:mx-0 font-medium leading-relaxed">
              Welcome to <span className="font-bold text-[var(--color-deep-green)]">Enviroon.com</span>. Discover premier products and services across our platform. When you complete a qualified purchase via our links, the brand pays us a referral commission—which we instantly route to fund 10 native trees. 
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link 
              href={'#ecoDeals'}
              
              className="w-full sm:w-auto bg-[var(--color-primary-green)] hover:bg-[var(--color-deep-green)] text-[var(--color-white)] px-8 py-4 rounded-full font-bold text-base shadow-lg shadow-[var(--color-primary-green)]/20 hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2 group">
                <span>Explore Eco Deals</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
               href={'#howItWork'}
                className="w-full sm:w-auto bg-[var(--color-white)] hover:bg-[var(--color-mint-bg)] text-[var(--color-deep-green)] border border-[var(--color-border-soft)] px-8 py-4 rounded-full font-bold text-base shadow-sm transition-all duration-300">
                How It Works
              </Link>
            </div>
          </div>

          {/* Right Side: Visual Flow Card */}
          <div className="lg:col-span-5 relative w-full max-w-md lg:max-w-none mx-auto">
            <div className="bg-[var(--color-card-bg)] rounded-[2rem] p-6 sm:p-8 shadow-2xl border border-[var(--color-border-soft)] relative z-10 space-y-6">
              
              <div className="flex items-center justify-between border-b border-[var(--color-border-soft)] pb-4">
                <h3 className="text-base font-bold text-[var(--color-dark-text)] uppercase tracking-wider">
                  The Enviroon Pipeline
                </h3>
                <span className="text-xs font-semibold bg-[var(--color-mint-bg)] text-[var(--color-primary-green)] px-2.5 py-1 rounded-full border border-[var(--color-primary-green)]/10">
                  Guaranteed Match
                </span>
              </div>

              {/* Step 1 */}
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl bg-[var(--color-mint-bg)] border border-[var(--color-border-soft)] flex items-center justify-center flex-shrink-0">
                  <ShoppingBag className="w-5 h-5 text-[var(--color-primary-green)]" />
                </div>
                <div className="flex-1">
                  <p className="text-[11px] font-bold text-[var(--color-primary-green)] uppercase tracking-wider">01. Click & Shop</p>
                  <p className="text-sm font-bold text-[var(--color-dark-text)]">Purchase from partner brands through Enviroon</p>
                  <p className="text-xs text-[var(--color-gray-text)] mt-0.5">Prices stay identical to their standard stores.</p>
                </div>
              </div>

              {/* Connected Line */}
              <div className="w-0.5 h-6 bg-[var(--color-border-soft)] ml-6 -my-3" />

              {/* Step 2 */}
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl bg-[var(--color-soft-cream)] border border-[var(--color-accent-yellow)]/30 flex items-center justify-center flex-shrink-0">
                  <ArrowUpRight className="w-5 h-5 text-[var(--color-accent-yellow)]" />
                </div>
                <div className="flex-1">
                  <p className="text-[11px] font-bold text-[var(--color-accent-yellow)] uppercase tracking-wider">02. Verified Referral</p>
                  <p className="text-sm font-bold text-[var(--color-dark-text)]">Brand attributes order commission to us</p>
                </div>
              </div>

              {/* Connected Line */}
              <div className="w-0.5 h-6 bg-[var(--color-border-soft)] ml-6 -my-3" />

              {/* Step 3 */}
              <div className="flex items-start space-x-4 bg-[var(--color-mint-bg)]/40 p-4 rounded-2xl border border-[var(--color-border-soft)]">
                <div className="w-12 h-12 rounded-xl bg-[var(--color-primary-green)] flex items-center justify-center flex-shrink-0 shadow-md">
                  <TreePine className="w-5 h-5 text-[var(--color-white)]" />
                </div>
                <div className="flex-1">
                  <p className="text-[11px] font-bold text-[var(--color-deep-green)] uppercase tracking-wider">03. Automatic Reforestation</p>
                  <p className="text-sm font-black text-[var(--color-deep-green)]">+10 Native Trees Securely Planted</p>
                  <p className="text-xs text-[var(--color-gray-text)] mt-1">Monitored via third-party satellite ledgers.</p>
                </div>
              </div>

            </div>

            {/* Floating Trust Badge */}
            <div className="absolute -bottom-6 -right-4 sm:-right-6 bg-[var(--color-white)] p-4 rounded-2xl shadow-xl border border-[var(--color-border-soft)] flex items-center space-x-3 max-w-[220px] z-20 animate-bounce [animation-duration:5s]">
              <div className="w-10 h-10 rounded-full bg-[var(--color-primary-green)]/10 flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-5 h-5 text-[var(--color-primary-green)]" />
              </div>
              <div>
                <p className="text-xs font-bold text-[var(--color-dark-text)]">Audit Proof</p>
                <p className="text-[10px] text-[var(--color-gray-text)]">Every purchase links to real coordinates.</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}