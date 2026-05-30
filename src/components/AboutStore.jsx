"use client";

import React from "react";
import { BookOpen, Calendar, ShieldCheck, TreePine } from "lucide-react";

export default function AboutStore({ rawHtmlContent, lastUpdated }) {
  // Mock Data mimicking a complex payload coming from your backend text editor
  const defaultMockHtml = `
    <h2>Our Sustainable Commitment & Brand Heritage</h2>
    <p>Founded with the explicit vision of merging high-performance athletic design with zero-compromise environmental stewardship, our partner brand has completely overhauled its traditional supply chain footprint. Over the past decade, we have transitioned core production lines to utilize a minimum of 20% recycled fabrics by weight, actively diverting thousands of tons of plastic waste away from fragile marine ecosystems.</p>
    
    <h3>Material Sourcing & Carbon Mitigation Standards</h3>
    <p>By shifting to circular manufacturing loops, the raw energy required to transform raw polymers into durable footwear fibers is diminished by roughly 30%. This systematic reduction ensures that every consumer item arriving at your doorstep embodies an entirely optimized lifecycle standard.</p>
    
    <table>
      <thead>
        <tr>
          <th>Material Type</th>
          <th>Recycled Content</th>
          <th>Primary Ecological Benefit</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Move-To-Zero Flyknit</td>
          <td>100% Recycled Polyester</td>
          <td>Diverts post-consumer bottles from oceans</td>
        </tr>
        <tr>
          <td>Crater Foam Soles</td>
          <td>12% Nike Grind Rubber</td>
          <td>Repurposes post-industrial manufacturing scrap</td>
        </tr>
        <tr>
          <td>Organic Blend Cotton</td>
          <td>100% Certified Organic</td>
          <td>Zero synthetic pesticides or toxic runoff fertilizers</td>
        </tr>
      </tbody>
    </table>

    <h3>Strategic Partnership with Enviroon</h3>
    <p>Through our affiliate integration on Enviroon.com, our commercial marketing funds are completely reimagined. Instead of feeding capital into traditional, centralized algorithmic ad spaces, the referral commission generated from your checkout is instantly structured to clear funding for <strong>10 permanent native trees</strong>. This ensures your conscious buying habits translate directly into physical, monitored reforestation projects globally.</p>
  `;

  // Use incoming props if available, otherwise fall back to our premium mock block
  const displayContent = rawHtmlContent || defaultMockHtml;

  return (
    <div className="bg-[var(--color-card-bg)] border border-[var(--color-border-soft)] rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
      
      {/* 1. Header Row Component */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--color-border-soft)] pb-4">
        <div className="flex items-center space-x-2.5">
          <BookOpen className="w-5 h-5 text-[var(--color-primary-green)]" />
          <h2 className="text-xl font-extrabold text-[var(--color-deep-green)] tracking-tight">
            About the Store & Sustainability Audit
          </h2>
        </div>
        
        {/* Dynamic Meta Timestamp Badge */}
        <div className="flex items-center space-x-1.5 text-xs font-semibold text-[var(--color-gray-text)]">
          <Calendar className="w-3.5 h-3.5 text-[var(--color-primary-green)]" />
          <span>Verified Update: {lastUpdated || "May 2026"}</span>
        </div>
      </div>

      {/* 2. Structured Rich Text Content Area using Scoped Tailwind Sub-selectors */}
      <article 
        className="enviroon-rich-text text-sm sm:text-base text-[var(--color-dark-text)] leading-relaxed space-y-6 
          
          /* Headings styling */
          [&_h2]:text-xl [&_h2]:font-black [&_h2]:text-[var(--color-deep-green)] [&_h2]:tracking-tight [&_h2]:pt-2
          [&_h3]:text-base [&_h3]:font-bold [&_h3]:text-[var(--color-primary-green)] [&_h3]:tracking-tight [&_h3]:pt-1
          
          /* Paragraph styling */
          [&_p]:text-[var(--color-gray-text)] [&_p]:leading-relaxed
          [&_strong]:text-[var(--color-deep-green)] [&_strong]:font-bold
          
          /* Unordered lists styling */
          [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_ul]:text-[var(--color-gray-text)]
          
          /* Table styling matching backend typography outputs */
          [&_table]:w-full [&_table]:border-collapse [&_table]:my-4 [&_table]:rounded-xl [&_table]:overflow-hidden [&_table]:border [&_table]:border-[var(--color-border-soft)]
          [&_thead]:bg-[var(--color-mint-bg)]/40
          [&_th]:text-left [&_th]:p-3 [&_th]:text-xs [&_th]:font-bold [&_th]:text-[var(--color-deep-green)] [&_th]:uppercase [&_th]:tracking-wider [&_th]:border-b [&_th]:border-[var(--color-border-soft)]
          [&_td]:p-3 [&_td]:text-xs sm:text-sm [&_td]:text-[var(--color-gray-text)] [&_td]:border-b [&_td]:border-[var(--color-border-soft)]
          [&_tr:last-child_td]:border-b-0
          [&_tr:hover]:bg-[var(--color-mint-bg)]/10 [&_tr]:transition-colors"
        dangerouslySetInnerHTML={{ __html: displayContent }}
      />

      {/* 3. Static Footnote Verification Callout */}
      <div className="mt-6 bg-[var(--color-soft-cream)]/40 border border-[var(--color-accent-yellow)]/20 p-4 rounded-2xl flex items-start space-x-3">
        <ShieldCheck className="w-5 h-5 text-[var(--color-accent-yellow)] mt-0.5 flex-shrink-0" />
        <div className="space-y-1">
          <h4 className="text-xs font-bold text-[var(--color-deep-green)] uppercase tracking-wider">Verified Ecological Data</h4>
          <p className="text-xs text-[var(--color-gray-text)] leading-relaxed">
            All copy within this window is maintained directly via merchant records or audited internally by Enviroon's corporate environmental liability metrics.
          </p>
        </div>
      </div>

    </div>
  );
}