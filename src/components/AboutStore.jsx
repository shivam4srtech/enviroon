"use client";

import React from "react";
import { BookOpen, Calendar, ShieldCheck } from "lucide-react";
import "./about_store.css"; // Ensure path maps correctly to your style folder

export default function AboutStore({ storeName = "IUGA", rawHtmlContent, lastUpdated }) {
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

  const displayContent = rawHtmlContent || defaultMockHtml;

  return (
    <div className="about-store-container">
      
      {/* 1. Header Row Component */}
      <div className="about-store-header">
        <div className="about-store-title-block">
          <BookOpen style={{ width: "20px", height: "20px", color: "var(--color-primary-green)" }} />
          <h2>About {storeName} Coupons</h2>
        </div>
        
        {/* Dynamic Meta Timestamp Badge */}
        <div className="about-store-meta">
          <Calendar style={{ width: "14px", height: "14px", color: "var(--color-primary-green)" }} />
          <span>Verified Update: {lastUpdated || "May 2026"}</span>
        </div>
      </div>

      {/* 2. Structured Rich Text Content Area using vanilla selectors */}
      <article 
        className="enviroon-rich-text"
        dangerouslySetInnerHTML={{ __html: displayContent }}
      />

      {/* 3. Static Footnote Verification Callout */}
      <div className="about-store-footnote">
        <ShieldCheck className="about-store-footnote-icon" style={{ width: "20px", height: "20px", color: "var(--color-accent-yellow)" }} />
        <div className="about-store-footnote-content">
          <h4>Verified Ecological Data</h4>
          <p>
            All copy within this window is maintained directly via merchant records or audited internally by Enviroon's corporate environmental liability metrics.
          </p>
        </div>
      </div>

    </div>
  );
}
