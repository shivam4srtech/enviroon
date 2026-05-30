"use client";

import React from "react";
import { ArrowRight, Sparkles, UserPlus, ShoppingCart } from "lucide-react";

export default function JoinInitiative() {
  return (
    <section className="py-10 bg-[var(--color-white)] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-[var(--color-deep-green)] text-[var(--color-white)] rounded-[3rem] p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-2xl border border-[var(--color-white)]/10">
          
          {/* Subtle Backlighting ambient orb */}
          <div className="absolute bottom-[-30%] right-[-10%] w-[35rem] h-[35rem] bg-[var(--color-primary-green)]/30 rounded-full blur-[120px] pointer-events-none" />

          {/* Left Block Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-[var(--color-white)]/10 border border-white/10 rounded-full px-4 py-1.5 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-[var(--color-accent-yellow)]" />
              <span className="text-xs font-bold text-[var(--color-soft-cream)] tracking-wider uppercase">
                Join the Enviroon Community
              </span>
            </div>

            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight leading-[1.15]">
              Ready to Turn Everyday Spend <br />
              Into <span className="text-[var(--color-accent-yellow)]">Permanent Forests?</span>
            </h2>

            <p className="text-sm sm:text-base text-[var(--color-mint-bg)]/80 max-w-xl leading-relaxed">
              It requires zero lifestyle alterations. No subscriptions, no donations, no markups. Simply create a free account to log your personal dashboard and save every 10-tree contribution automatically.
            </p>
          </div>

          {/* Right Block Action Cards */}
          <div className="lg:col-span-5 w-full space-y-4">
            
            {/* Action 1 */}
            <div className="bg-[var(--color-white)] rounded-2xl p-5 border border-white/10 flex items-center justify-between group hover:scale-[1.02] transition-transform cursor-pointer">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl bg-[var(--color-mint-bg)] flex items-center justify-center flex-shrink-0">
                  <UserPlus className="w-5 h-5 text-[var(--color-primary-green)]" />
                </div>
                <div className="text-left">
                  <h4 className="text-sm font-bold text-[var(--color-dark-text)]">Create Free Member Account</h4>
                  <p className="text-xs text-[var(--color-gray-text)]">Track your personalized tree grove</p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-[var(--color-primary-green)] group-hover:translate-x-1 transition-transform" />
            </div>

            {/* Action 2 */}
            <div className="bg-[var(--color-white)]/5 backdrop-blur-sm rounded-2xl p-5 border border-white/10 flex items-center justify-between group hover:scale-[1.02] transition-transform cursor-pointer">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl bg-[var(--color-white)]/10 flex items-center justify-center flex-shrink-0">
                  <ShoppingCart className="w-5 h-5 text-[var(--color-accent-yellow)]" />
                </div>
                <div className="text-left">
                  <h4 className="text-sm font-bold text-[var(--color-white)]">Start Browsing Brand Deals</h4>
                  <p className="text-xs text-[var(--color-mint-bg)]/60">No account required to plant</p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-[var(--color-accent-yellow)] group-hover:translate-x-1 transition-transform" />
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}