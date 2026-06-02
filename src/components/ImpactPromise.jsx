import React from "react";
import { TreePine, CheckCircle2, Globe, HeartHandshake } from "lucide-react";

export default function ImpactPromise() {
  const cards = [
    {
      icon: <TreePine className="w-5 h-5 text-[var(--color-primary-green)]" />,
      label: "10 Trees Per Purchase",
      value: "Fixed Guarantee",
    },
    {
      icon: <CheckCircle2 className="w-5 h-5 text-[var(--color-primary-green)]" />,
      label: "Verified Brand Partners",
      value: "100% Vetted",
    },
    {
      icon: <Globe className="w-5 h-5 text-[var(--color-primary-green)]" />,
      label: "Transparent Eco Impact",
      value: "Public Ledger",
    },
    {
      icon: <HeartHandshake className="w-5 h-5 text-[var(--color-primary-green)]" />,
      label: "Better Shopping Choices",
      value: "Zero Upcharge",
    },
  ];

  return (
    <section className="py-16 bg-[var(--color-mint-bg)]/40 border-y border-[var(--color-border-soft)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headline and Stats Cards */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[var(--color-primary-green)]">
                Our Immutable Standard
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--color-deep-green)] tracking-tight">
                Every Qualified Purchase = 10 Trees
              </h2>
              <p className="text-base text-[var(--color-gray-text)] leading-relaxed font-medium">
                We believe tracking environmental contribution should be predictable, clean, and meaningful. No complex percentage computations, no vague fractional metrics.
              </p>
            </div>

            {/* Quick Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {cards.map((card, i) => (
                <div key={i} className="bg-[var(--color-white)] p-5 rounded-2xl border border-[var(--color-border-soft)] flex items-start space-x-3 shadow-sm">
                  <div className="p-2 bg-[var(--color-mint-bg)] rounded-xl mt-0.5">
                    {card.icon}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[var(--color-gray-text)] uppercase tracking-wider">{card.label}</h4>
                    <p className="text-base font-bold text-[var(--color-dark-text)] mt-0.5">{card.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Large Highlighted Counter Card */}
          <div className="lg:col-span-6">
            <div className="bg-[var(--color-deep-green)] text-[var(--color-white)] rounded-[2rem] p-8 sm:p-12 shadow-2xl relative overflow-hidden group border border-[var(--color-white)]/10">
              
              {/* Absorbent Ambient Light Accent */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-primary-green)] rounded-full blur-[80px] opacity-40 pointer-events-none" />

              <div className="relative z-10 space-y-6">
                <span className="bg-[var(--color-white)]/10 text-[var(--color-accent-yellow)] px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase border border-[var(--color-white)]/10">
                  Live Global Status
                </span>
                
                <div className="space-y-2 mt-4">
                  <p className="text-xs text-[var(--color-mint-bg)]/70 uppercase tracking-widest font-semibold">
                    Collective Platform Impact To Date
                  </p>
                  {/* Huge Counter */}
                  <p className="text-5xl sm:text-6xl font-black tracking-tight text-[var(--color-white)] font-mono">
                    4,189,240
                  </p>
                </div>

                <div className="w-full bg-[var(--color-white)]/10 h-[1px]" />

                <p className="text-sm text-[var(--color-mint-bg)]/80 leading-relaxed">
                  Every link tracked, every authorization completed, updates this ecosystem ledger. Our ultimate milestone is to fund 50 million permanent trees by the end of next fiscal cycle.
                </p>

                <div className="inline-flex items-center space-x-2 text-xs font-bold text-[var(--color-accent-yellow)] group-hover:underline cursor-pointer">
                  <span>View Third-Party Planting Certificates</span>
                  <span>→</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}