"use client";

import React from "react";
import { BookOpen, Calendar, Check } from "lucide-react";
import "./about_store.css"; // Ensure path maps correctly to your style folder

function formatVerifiedUpdate(value) {
  if (!value) return "May 2026";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  const parts = new Intl.DateTimeFormat("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).formatToParts(date);

  const getPart = (type) => parts.find((part) => part.type === type)?.value || "";
  return `${getPart("day")} ${getPart("month").toUpperCase()} ${getPart("year")} at ${getPart("hour")}:${getPart("minute")} ${getPart("dayPeriod")}`;
}

export default function AboutStore({ storeName = "IUGA", rawHtmlContent, lastUpdated, sections = {} }) {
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
  const verifiedUpdate = formatVerifiedUpdate(lastUpdated);
  const benefits = [
    "Verified & tested coupons",
    "No extra cost to you",
    "You plant trees with every order",
    "Secure & trusted shopping"
  ];
  const sectionItems = [
    {
      title: "About",
      body: sections.about?.text || sections.about?.paragraphs?.[0] || "",
      paragraphs: sections.about?.paragraphs || []
    },
    {
      title: "More About Store",
      body: sections.moreAboutStore?.text || sections.moreAboutStore?.paragraphs?.[0] || "",
      paragraphs: sections.moreAboutStore?.paragraphs || []
    },
    {
      title: "Product Description",
      body: sections.productDescription?.text || sections.productDescription?.paragraphs?.[0] || "",
      paragraphs: sections.productDescription?.paragraphs || []
    }
  ].filter((section) => section.body || section.paragraphs.length);
  return (
    <>
      <div className="bg-white border border-stone-200/80 rounded-2xl p-5 sm:p-6 shadow-sm w-full  text-left md:hidden ">
        
        {/* Component Title */}
        <h3 className="text-lg font-bold text-stone-900 tracking-tight mb-5">
          Why Shop Through Enviroon?
        </h3>

        {/* Value Proposition List */}
        <ul className="space-y-4">
          {benefits.map((text, index) => (
            <li key={index} className="flex items-center space-x-3 group">
              
              {/* Custom Green-Tinted Circular Check Badge */}
              <div className="w-6 h-6 rounded-full bg-[#EAF7EF] border border-[var(--color-primary-green)]/20 flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-105">
                <Check className="w-3.5 h-3.5 text-[var(--color-primary-green)] stroke-[3]" />
              </div>

              {/* Benefit Label Text */}
              <span className="text-xs sm:text-sm text-stone-700 font-semibold tracking-tight">
                {text}
              </span>

            </li>
          ))}
        </ul>

      </div>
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
            <span>Verified Update: {verifiedUpdate}</span>
          </div>
        </div>

        {/* 2. Structured Rich Text Content Area using vanilla selectors */}
        {sectionItems.length > 0 ? (
  <div className="space-y-5">
    {sectionItems
      .filter((section) => section.title !== "About")
      .map((section) => (
        <section
          key={section.title}
          className="rounded-2xl border border-stone-200/70 bg-stone-50/60 p-4 sm:p-5 mt-4"
        >
          <h3 className="text-base font-bold text-stone-900 tracking-tight mb-3">
            {section.title}
          </h3>

          {section.paragraphs.length > 0 ? (
            <div className="space-y-3">
              {section.paragraphs.map((paragraph, index) => (
                <p
                  key={`${section.title}-${index}`}
                  className="text-sm leading-7 text-stone-700"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          ) : (
            <p className="text-sm leading-7 text-stone-700">
              {section.body}
            </p>
          )}
        </section>
      ))}
  </div>
) : (
  <article
    className="enviroon-rich-text"
    dangerouslySetInnerHTML={{ __html: displayContent }}
  />
)}

      </div>
    </>
  );
}
