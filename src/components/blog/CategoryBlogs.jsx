'use client';

import React from 'react';
import Link from 'next/link';
import { Calendar, Clock, Layers, ArrowLeft, ArrowUpRight } from 'lucide-react';

// Unified mock database filtered down programmatically to replicate parameters injection
const categoryArchiveDb = {
  "eco-tech": {
    name: "Eco Technology",
    description: "Programmatic systems, satellite telemetry data streams, and automated pipeline scripts dedicated to resource monitoring optimization.",
    postsCount: 24,
    items: [
      {
        id: "ec1",
        title: "The 2026 Sovereign Reforestation Guide: Scalable Carbon Sourcing and Automated Supply Track Audit Verification Tools",
        slug: "sovereign-reforestation-guide-2026",
        excerpt: "An exhaustive operational breakdown exploring how multi-tenant web applications use structural smart APIs to coordinate geo-tagged planting and establish compliance records.",
        publishedAt: "2026-03-14",
        readingTime: "8 min read",
        imageUrl: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&auto=format&fit=crop&q=80"
      },
      {
        id: "ec2",
        title: "Optimizing Webhook Retries Across Unreliable Field IoT Telemetry Gateways",
        slug: "webhook-retries-iot",
        excerpt: "Mitigating structural packet dropping vulnerabilities in isolated ecological observation points running low-power microcontrollers.",
        publishedAt: "2026-06-24",
        readingTime: "6 min read",
        imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=80"
      }
    ]
  },
  "supply-chain": {
    name: "Supply Chain Compliance",
    description: "Navigating regulatory audit check routines, global clean sourcing declarations, and cross-border environmental validation models.",
    postsCount: 18,
    items: [
      {
        id: "sc1",
        title: "Understanding the European Union Supply Chain Clean Sourcing Directive (CSD)",
        slug: "eu-csd-compliance",
        excerpt: "What enterprise engineering frameworks require to successfully meet the newly implemented August 2026 environmental data validation check routines.",
        publishedAt: "2026-06-18",
        readingTime: "9 min read",
        imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&auto=format&fit=crop&q=80"
      }
    ]
  }
};

function normalizePost(post) {
  return {
    id: post.id,
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    publishedAt: post.published_at ? new Date(post.published_at).toISOString().slice(0, 10) : post.publishedAt,
    readingTime: post.reading_time || post.readingTime,
    imageUrl: post.featured_image_url || post.featuredImage?.url || post.imageUrl || "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&auto=format&fit=crop&q=80",
  };
}

export default function CategoryBlogs({ categorySlug, posts = [], categories = [] }) {
  // Gracefully fallback to default index scope mapping if parameters match incorrectly
  const backendCategory = categories.find((category) => category.slug === categorySlug);
  const backendItems = posts.map(normalizePost);
  const targetedCategory = backendItems.length
    ? {
        name: backendCategory?.name || backendItems[0]?.category_name || categorySlug,
        description: "Browse the latest Enviroon research and field notes for this topic.",
        postsCount: backendCategory?.count || backendItems.length,
        items: backendItems,
      }
    : categoryArchiveDb[categorySlug] || categoryArchiveDb["eco-tech"];

  return (
    <div className="w-full space-y-10 text-left">
      
      {/* ================= STUNNING ARCHIVE TOP HEADER FRAME ================= */}
      <header className="p-6 sm:p-10 bg-[#EAF7EF]/40 border border-[#D8EBDD] rounded-3xl relative overflow-hidden">
        {/* Abstract Architectural Background Glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#1F7A4D]/5 rounded-full blur-3xl pointer-events-none -mr-16 -mt-16" />
        
        <div className="relative z-10 space-y-4 max-w-3xl">
          <Link 
            href="/blog" 
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1F7A4D] hover:text-[#0B3D2E] transition-colors group/back"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover/back:-translate-x-0.5" />
            <span>Return to All Blogs</span>
          </Link>
          
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <div className="p-2 bg-[#1F7A4D] text-white rounded-xl">
              <Layers className="w-5 h-5" />
            </div>
            <span className="px-3 py-1 bg-[#FFF9EC] text-[#F5B942] border border-[#F5B942]/20 text-xs font-black uppercase tracking-wider rounded-lg">
              {targetedCategory.postsCount} Post Loaded
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold text-[#0B3D2E] tracking-tight leading-tight">
            Category: <span className="text-[#1F7A4D]">{targetedCategory.name}</span>
          </h1>
          <p className="text-sm sm:text-base text-[#5F6B63] font-medium leading-relaxed">
            {targetedCategory.description}
          </p>
        </div>
      </header>

      {/* ================= HIGH-END VERTICAL FEED STREAM ================= */}
      <main className="space-y-6">
        {targetedCategory.items.map((post) => (
          <article 
            key={post.id}
            className="group bg-white border border-[#D8EBDD] rounded-3xl overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col md:flex-row items-stretch"
          >
            {/* Structural Post Image Container */}
            <div className="relative w-full md:w-72 lg:w-80 min-h-[220px] bg-[#EAF7EF] overflow-hidden flex-shrink-0">
              <img
                src={post.imageUrl}
                alt={post.title}
                className="h-full w-full object-cover group-hover:scale-[1.01] transition-transform duration-500 ease-out"
              />
            </div>

            {/* Content Abstract Metadata Wrapper */}
            <div className="p-6 flex flex-col justify-between flex-1 min-w-0">
              <div className="space-y-3">
                <div className="flex items-center gap-4 text-[11px] font-bold text-[#5F6B63]">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 opacity-60" /> {post.publishedAt}
                  </span>
                  <span className="w-1 h-1 bg-[#D8EBDD] rounded-full" />
                  <span className="text-[#F5B942] flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {post.readingTime}
                  </span>
                </div>
                
                <h2 className="text-base sm:text-xl font-bold text-[#0B3D2E] tracking-tight leading-snug group-hover:text-[#1F7A4D] transition-colors break-words">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                
                <p className="text-xs sm:text-sm text-[#5F6B63] font-medium leading-relaxed line-clamp-2">
                  {post.excerpt}
                </p>
              </div>

              {/* Functional Operational Direct Navigation Target Hook */}
              <div className="pt-4 mt-4 border-t border-[#D8EBDD]/60 flex items-center justify-between">
                <span className="text-[10px] text-[#5F6B63]/40 font-mono font-bold uppercase">
                  Hash Reference ID: {post.id}
                </span>
                <Link 
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#1F7A4D] group-hover:text-[#0B3D2E] transition-all"
                >
                  <span>Read More</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </main>

    </div>
  );
}
