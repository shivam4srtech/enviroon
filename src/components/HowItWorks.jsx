import React from "react";
import { Search, CreditCard, TreePine } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      icon: <Search className="w-6 h-6 text-[var(--color-primary-green)]" />,
      title: "1. Discover Trusted Brands",
      desc: "Browse our curated catalog of leading alternative brands, essential service providers, and eco-conscious tech services.",
      bgColor: "bg-[var(--color-mint-bg)]",
    },
    {
      icon: <CreditCard className="w-6 h-6 text-[var(--color-accent-yellow)]" />,
      title: "2. Secure a Purchase",
      desc: "Click through our links to complete your normal checkout transaction. The brand compensates us for introducing you.",
      bgColor: "bg-[var(--color-soft-cream)]",
    },
    {
      icon: <TreePine className="w-6 h-6 text-[var(--color-white)]" />,
      title: "3. We Plant 10 Trees",
      desc: "We allocate the brand's referral fee directly to our worldwide structural reforestation partners, securing 10 new trees.",
      bgColor: "bg-[var(--color-primary-green)]",
    },
  ];

  return (
    <section id="howItWork" className="py-10 bg-[var(--color-white)] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 space-y-4">
          <h2 className="text-xs font-bold tracking-widest text-[var(--color-primary-green)] uppercase">
            Simple 3-Step Process
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-[var(--color-deep-green)] tracking-tight">
            How Your Everyday Shopping Funds Afforestation
          </p>
          <p className="text-base text-[var(--color-gray-text)]">
            Our strategic partnerships allow us to re-route traditional marketing spend directly into permanent carbon-offset ecosystems.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          
          {/* Connecting Line (Desktop Only) */}
          <div className="hidden md:block absolute top-1/4 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-[var(--color-border-soft)] via-[var(--color-accent-yellow)]/30 to-[var(--color-border-soft)] -z-10" />

          {steps.map((step, idx) => (
            <div
              key={idx}
              className="group bg-[var(--color-white)] border border-[var(--color-border-soft)] hover:border-[var(--color-primary-green)]/30 p-8 rounded-3xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col items-center text-center relative"
            >
              {/* Icon Container */}
              <div className={`w-16 h-16 ${step.bgColor} rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-[var(--color-border-soft)] transition-transform duration-300 group-hover:scale-110`}>
                {step.icon}
              </div>

              {/* Step Content */}
              <h3 className="text-lg font-bold text-[var(--color-dark-text)] mb-3 group-hover:text-[var(--color-primary-green)] transition-colors">
                {step.title}
              </h3>
              <p className="text-sm text-[var(--color-gray-text)] leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}