import React from "react";
import { UserCheck, Building2, Globe2, Sparkles, TrendingUp, CheckCircle } from "lucide-react";

export default function BrandBenefit() {
  return (
    <section className="py-10 bg-[var(--color-white)] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-8 space-y-3">
          <h2 className="text-xs font-bold tracking-widest text-[var(--color-primary-green)] uppercase">
            Mutual Prosperity Architecture
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-[var(--color-deep-green)] tracking-tight">
            A Triple-Win Strategy For the Modern Web
          </p>
        </div>

        {/* Split Card Layout with Glassmorphism */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Card 1: Users */}
          <div className="bg-[var(--color-mint-bg)]/30 backdrop-blur-sm border border-[var(--color-border-soft)] rounded-[2rem] p-8 space-y-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-[var(--color-white)] shadow-sm flex items-center justify-center">
              <UserCheck className="w-6 h-6 text-[var(--color-primary-green)]" />
            </div>
            <h3 className="text-xl font-bold text-[var(--color-deep-green)]">For Conscious Shoppers</h3>
            <p className="text-sm text-[var(--color-gray-text)] leading-relaxed font-medium">
              Gain localized access to premium products, seasonal coupons, and verified brands without standard carbon guilt. You pay the standard exact price while unlocking substantial collective action.
            </p>
            <ul className="space-y-2.5 text-xs text-[var(--color-dark-text)] font-medium pt-2">
              <li className="flex items-center"><CheckCircle className="w-4 h-4 text-[var(--color-primary-green)] mr-2" /> No markup or hidden premiums</li>
              <li className="flex items-center"><CheckCircle className="w-4 h-4 text-[var(--color-primary-green)] mr-2" /> Vetted product catalogs</li>
            </ul>
          </div>

          {/* Card 2: Brands */}
          <div className="bg-[var(--color-soft-cream)]/40 backdrop-blur-sm border border-[var(--color-accent-yellow)]/20 rounded-[2rem] p-8 space-y-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-[var(--color-white)] shadow-sm flex items-center justify-center">
              <Building2 className="w-6 h-6 text-[var(--color-accent-yellow)]" />
            </div>
            <h3 className="text-xl font-bold text-[var(--color-deep-green)]">For Enterprise Brands</h3>
            <p className="text-sm text-[var(--color-gray-text)] leading-relaxed font-medium">
              Secure scalable qualified leads and customer checkouts driven by values. Brands transform standard conversion-focused advertising fees into active environmental preservation capital.
            </p>
            <ul className="space-y-2.5 text-xs text-[var(--color-dark-text)] font-medium pt-2">
              <li className="flex items-center"><CheckCircle className="w-4 h-4 text-[var(--color-accent-yellow)] mr-2" /> High-intent audience acquisition</li>
              <li className="flex items-center"><CheckCircle className="w-4 h-4 text-[var(--color-accent-yellow)] mr-2" /> Accelerated CSR visibility</li>
            </ul>
          </div>

          {/* Card 3: The Planet */}
          <div className="bg-[var(--color-white)] border border-[var(--color-border-soft)] rounded-[2rem] p-8 space-y-6 shadow-md hover:shadow-lg transition-shadow relative overflow-hidden lg:col-span-1">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-primary-green)]/5 rounded-full blur-xl pointer-events-none" />
            <div className="w-12 h-12 rounded-2xl bg-[var(--color-primary-green)] flex items-center justify-center shadow-sm">
              <Globe2 className="w-6 h-6 text-[var(--color-white)]" />
            </div>
            <h3 className="text-xl font-bold text-[var(--color-deep-green)]">For Global Climate Stability</h3>
            <p className="text-sm text-[var(--color-gray-text)] leading-relaxed font-medium">
              Biodiverse, localized ecosystems are planted and monitored using tech tracking systems. This aids global soil stability, protects canopy wildlife habitats, and maximizes long-term carbon capture.
            </p>
            <ul className="space-y-2.5 text-xs text-[var(--color-dark-text)] font-medium pt-2">
              <li className="flex items-center"><CheckCircle className="w-4 h-4 text-[var(--color-primary-green)] mr-2" /> Permanent forest native species</li>
              <li className="flex items-center"><CheckCircle className="w-4 h-4 text-[var(--color-primary-green)] mr-2" /> Verified agroforestry protection</li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}