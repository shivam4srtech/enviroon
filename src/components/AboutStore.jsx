"use client";

import React from "react";
import { BookOpen, Calendar, Check } from "lucide-react";
import "./about_store.css";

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

function SectionCard({ title, children }) {
  return (
    <section className="about-store-section-card">
      <h3>{title}</h3>
      {children}
    </section>
  );
}

function ProductDescriptionSection({ section }) {
  const showcaseItems = section?.showcaseItems || [];
  const html = section?.html || "";
  const paragraphs = section?.paragraphs || [];
  const headings = section?.headings || [];

  if (showcaseItems.length) {
    return (
      <SectionCard title="Product Description">
        <div className="enviroon-rich-text">
          <section className="product-showcase">
            {showcaseItems.map((item, index) => (
              <article key={`showcase-${index}`} className="product-showcase-item">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.title || "Product screenshot"}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                ) : null}
                {item.title ? <h4>{item.title}</h4> : null}
                {(item.paragraphs?.length ? item.paragraphs : item.body ? [item.body] : []).map((paragraph, paragraphIndex) => (
                  <p key={`showcase-${index}-p-${paragraphIndex}`}>{paragraph}</p>
                ))}
              </article>
            ))}
          </section>
        </div>
      </SectionCard>
    );
  }

  if (html && (/<img[\s>]/i.test(html) || /<h4[\s>]/i.test(html) || /product-showcase/i.test(html))) {
    return (
      <SectionCard title="Product Description">
        <article className="enviroon-rich-text" dangerouslySetInnerHTML={{ __html: html }} />
      </SectionCard>
    );
  }

  if (headings.length) {
    return (
      <SectionCard title="Product Description">
        <div className="product-plain-list">
          {headings.map((heading, index) => (
            <div key={`heading-${index}`} className="product-plain-item">
              <h4>{heading}</h4>
              {paragraphs[index] ? <p>{paragraphs[index]}</p> : null}
            </div>
          ))}
          {paragraphs.slice(headings.length).map((paragraph, index) => (
            <div key={`extra-${index}`} className="product-plain-item">
              <p>{paragraph}</p>
            </div>
          ))}
        </div>
      </SectionCard>
    );
  }

  if (!paragraphs.length && !section?.body) return null;

  return (
    <SectionCard title="Product Description">
      <div className="product-plain-list">
        {(paragraphs.length ? paragraphs : [section.body]).filter(Boolean).map((paragraph, index) => (
          <div key={`product-p-${index}`} className="product-plain-item">
            <p>{paragraph}</p>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

export default function AboutStore({ storeName = "IUGA", rawHtmlContent, lastUpdated, sections = {} }) {
  const defaultMockHtml = `
    <h2>Our Sustainable Commitment & Brand Heritage</h2>
    <p>Founded with the explicit vision of merging high-performance athletic design with zero-compromise environmental stewardship, our partner brand has completely overhauled its traditional supply chain footprint.</p>
  `;

  const displayContent = rawHtmlContent || defaultMockHtml;
  const verifiedUpdate = formatVerifiedUpdate(lastUpdated);
  const benefits = [
    "Verified & tested coupons",
    "No extra cost to you",
    "You plant trees with every order",
    "Secure & trusted shopping",
  ];

  const moreAboutParagraphs = sections.moreAboutStore?.paragraphs || [];
  const moreAboutBody = sections.moreAboutStore?.text || "";
  const hasProduct =
    Boolean(sections.productDescription?.html) ||
    Boolean(sections.productDescription?.paragraphs?.length) ||
    Boolean(sections.productDescription?.showcaseItems?.length) ||
    Boolean(sections.productDescription?.text);
  const hasMoreAbout = moreAboutParagraphs.length > 0 || Boolean(moreAboutBody);
  const hasStructuredContent = hasProduct || hasMoreAbout;

  return (
    <>
      <div className="bg-white border border-stone-200/80 rounded-2xl p-5 sm:p-6 shadow-sm w-full text-left md:hidden">
        <h3 className="text-lg font-bold text-stone-900 tracking-tight mb-5">Why Shop Through Enviroon?</h3>
        <ul className="space-y-4">
          {benefits.map((text, index) => (
            <li key={index} className="flex items-center space-x-3 group">
              <div className="w-6 h-6 rounded-full bg-[#EAF7EF] border border-[var(--color-primary-green)]/20 flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-105">
                <Check className="w-3.5 h-3.5 text-[var(--color-primary-green)] stroke-[3]" />
              </div>
              <span className="text-xs sm:text-sm text-stone-700 font-semibold tracking-tight">{text}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="about-store-container">
        <div className="about-store-header">
          <div className="about-store-title-block">
            <BookOpen style={{ width: "20px", height: "20px", color: "var(--color-primary-green)" }} />
            <h2>About {storeName} Coupons</h2>
          </div>
          <div className="about-store-meta">
            <Calendar style={{ width: "14px", height: "14px", color: "var(--color-primary-green)" }} />
            <span>Verified Update: {verifiedUpdate}</span>
          </div>
        </div>

        {hasStructuredContent ? (
          <div className="space-y-5">
            {hasMoreAbout ? (
              <SectionCard title="More About Store">
                <div className="product-plain-list">
                  {(moreAboutParagraphs.length ? moreAboutParagraphs : [moreAboutBody]).map((paragraph, index) => (
                    <div key={`more-${index}`} className="product-plain-item">
                      <p>{paragraph}</p>
                    </div>
                  ))}
                </div>
              </SectionCard>
            ) : null}
            {hasProduct ? <ProductDescriptionSection section={sections.productDescription} /> : null}
          </div>
        ) : (
          <article className="enviroon-rich-text" dangerouslySetInnerHTML={{ __html: displayContent }} />
        )}
      </div>
    </>
  );
}
