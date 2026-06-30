'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Calendar, Clock, ArrowUpRight, Grid, List, Layers, Sparkles } from 'lucide-react';

// Sample dataset structured to support continuous pagination hydration loops seamlessly
const allSamplePosts = [
  {
    id: "b1",
    title: "The 2026 Sovereign Reforestation Guide: Scalable Carbon Sourcing and Automated Supply Track Audit Verification Tools",
    slug: "sovereign-reforestation-guide-2026",
    excerpt: "An exhaustive operational breakdown exploring how multi-tenant web applications use structural smart APIs to coordinate geo-tagged planting, minimize tracking overhead, and establish bulletproof regulatory carbon-offset compliance records.",
    publishedAt: "2026-03-14",
    readingTime: "8 min read",
    category: "Eco Technology",
    featured: true,
    imageUrl: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=1200&auto=format&fit=crop&q=80"
  },
  {
    id: "b2",
    title: "Decentralized Carbon Credit Networks and Web Webhook Integration Architectures",
    slug: "decentralized-carbon-credits",
    excerpt: "How automated webhook pipelines process real-time environmental asset transfers over distributed compliance ledger clusters without blocking central data streams.",
    publishedAt: "2026-05-12",
    readingTime: "5 min read",
    category: "Carbon Verification Tools",
    featured: false,
    imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "b3",
    title: "Sourcing Zero-Plastic Polymeric Fibers for Next-Gen Athletic Wear Systems",
    slug: "zero-plastic-fibers",
    excerpt: "An exploration into structural organic polymer alternatives targeting complete consumer product lifecycle optimization profiles.",
    publishedAt: "2026-06-04",
    readingTime: "7 min read",
    category: "Supply Chain Compliance",
    featured: false,
    imageUrl: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "b4",
    title: "Automated Life Cycle Assessment Engines for Global Retail Infrastructure Pipelines",
    slug: "automated-lca-engines",
    excerpt: "Evaluating high-throughput calculation models designed to map spatial metrics against active continuous deployment channels.",
    publishedAt: "2026-05-29",
    readingTime: "11 min read",
    category: "Sustainable Software",
    featured: false,
    imageUrl: "https://images.unsplash.com/photo-1463936575829-25148e1db1b8?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "b5",
    title: "Optimizing Webhook Retries Across Unreliable Field IoT Telemetry Gateways",
    slug: "webhook-retries-iot",
    excerpt: "Mitigating structural packet dropping vulnerabilities in isolated ecological observation points running low-power setups.",
    publishedAt: "2026-06-24",
    readingTime: "6 min read",
    category: "Eco Technology",
    featured: false,
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "b6",
    title: "Understanding the European Union Supply Chain Clean Sourcing Directive (CSD)",
    slug: "eu-csd-compliance",
    excerpt: "What enterprise engineering frameworks require to successfully meet the newly implemented August 2026 environmental data validation check routines.",
    publishedAt: "2026-06-18",
    readingTime: "9 min read",
    category: "Supply Chain Compliance",
    featured: false,
    imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&auto=format&fit=crop&q=80"
  }
];

const defaultCategories = ["All Assertions", "Eco Technology", "Supply Chain Compliance", "Carbon Verification Tools", "Sustainable Software"];

function normalizePost(post) {
  return {
    id: post.id,
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    publishedAt: post.published_at ? new Date(post.published_at).toISOString().slice(0, 10) : post.publishedAt,
    readingTime: post.reading_time || post.readingTime,
    category: post.category_name || post.category?.name || post.category,
    featured: Boolean(post.is_featured ?? post.featured),
    imageUrl: post.featured_image_url || post.featuredImage?.url || post.imageUrl || "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&auto=format&fit=crop&q=80",
  };
}

export default function AllBlogs({ posts = allSamplePosts, categories = defaultCategories }) {
  const [selectedCategory, setSelectedCategory] = useState("All Assertions");
  const [viewMode, setViewMode] = useState("grid"); // 'grid' | 'list'
  const normalizedPosts = (posts?.length ? posts : allSamplePosts).map(normalizePost);
  const availableCategories = [
    "All Assertions",
    ...new Set((categories?.length ? categories : defaultCategories).map((category) => category.name || category).filter((category) => category !== "All Assertions")),
  ];

  // Filter content conditionally based on category selection
  const filteredPosts = normalizedPosts.filter(post => {
    if (selectedCategory === "All Assertions") return true;
    return post.category === selectedCategory;
  });

  // Extract primary featured item for prominent display banner
  const featuredPost = normalizedPosts.find(p => p.featured && selectedCategory === "All Assertions");

  return (
    <section className='px-5 max-w-6xl mx-auto'>
        <div className="space-y-12 w-full text-left">
      
            {/* ================= CONTROLS & FILTERING BAR ================= */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6  mt-24">
                {/* Category Pill Sliders */}
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 -mx-4 px-4 lg:mx-0 lg:px-0">
                {availableCategories.map((cat) => {
                    const isSelected = selectedCategory === cat;
                    return (
                    <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-4 py-2 text-xs font-bold rounded-xl whitespace-nowrap border transition-all duration-200 cursor-pointer ${
                        isSelected
                            ? 'bg-[#1F7A4D] text-white border-[#1F7A4D] shadow-xs scale-[1.02]'
                            : 'bg-[#FFFFFF] text-[#5F6B63] border-[#D8EBDD] hover:border-[#1F7A4D]/50 hover:bg-[#EAF7EF]/30'
                        }`}
                    >
                        {cat}
                    </button>
                    );
                })}
                </div>

                {/* Layout Mode Toggles */}
                <div className="hidden sm:flex items-center gap-1.5 bg-[#EAF7EF]/60 border border-[#D8EBDD] p-1 rounded-xl self-end lg:self-auto">
                <button 
                    onClick={() => setViewMode("grid")}
                    className={`p-2 rounded-lg transition-colors cursor-pointer ${viewMode === 'grid' ? 'bg-[#FFFFFF] text-[#1F7A4D] shadow-xs' : 'text-[#5F6B63] hover:text-[#0B3D2E]'}`}
                    aria-label="Grid layout array configuration view"
                >
                    <Grid className="w-4 h-4" />
                </button>
                <button 
                    onClick={() => setViewMode("list")}
                    className={`p-2 rounded-lg transition-colors cursor-pointer ${viewMode === 'list' ? 'bg-[#FFFFFF] text-[#1F7A4D] shadow-xs' : 'text-[#5F6B63] hover:text-[#0B3D2E]'}`}
                    aria-label="List single column configuration view"
                >
                    <List className="w-4 h-4" />
                </button>
                </div>
            </div>

            {/* ================= FEATURED BANNER COMPONENT DISPLAY ================= */}
            {featuredPost && (
                <div className="relative group overflow-hidden bg-white border border-[#D8EBDD] rounded-3xl transition-all duration-300 hover:shadow-md">
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    <div className="relative h-64 sm:h-80 lg:h-auto lg:col-span-7 bg-[#EAF7EF] overflow-hidden">
                    <img
                        src={featuredPost.imageUrl}
                        alt={featuredPost.title}
                        className="h-full w-full object-cover group-hover:scale-[1.01] transition-transform duration-500 ease-out"
                    />
                    <div className="absolute top-4 left-4 bg-[#0B3D2E] text-[#FFF9EC] text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow-xs">
                        <Sparkles className="w-3 h-3 text-[#F5B942]" />
                        <span>Primary Broadcast</span>
                    </div>
                    </div>
                    
                    <div className="p-6 sm:p-8 lg:p-10 lg:col-span-5 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                        <span className="inline-block px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-[#1F7A4D] bg-[#EAF7EF] rounded-md border border-[#D8EBDD]/40">
                        {featuredPost.category}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-bold text-[#0B3D2E] tracking-tight leading-tight group-hover:text-[#1F7A4D] transition-colors">
                        <Link href={`/blog/${featuredPost.slug}`}>{featuredPost.title}</Link>
                        </h3>
                        <p className="text-sm text-[#5F6B63] font-medium leading-relaxed line-clamp-4">
                        {featuredPost.excerpt}
                        </p>
                    </div>

                    <div className="pt-4 border-t border-[#D8EBDD]/60 flex items-center justify-between text-xs font-semibold text-[#5F6B63]">
                        <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 opacity-60" /> {featuredPost.publishedAt}</span>
                        <span className="flex items-center gap-1 text-[#F5B942]"><Clock className="w-3.5 h-3.5" /> {featuredPost.readingTime}</span>
                        </div>
                        <Link href={`/blog/${featuredPost.slug}`} className="w-8 h-8 rounded-full bg-[#EAF7EF] text-[#1F7A4D] group-hover:bg-[#1F7A4D] group-hover:text-white transition-all flex items-center justify-center shadow-xs">
                        <ArrowUpRight className="w-4 h-4" />
                        </Link>
                    </div>
                    </div>
                </div>
                </div>
            )}

            {/* ================= DATA GRID MATRIX CONTEXTS ================= */}
            <div className={
                viewMode === "list" 
                ? "space-y-6 w-full" 
                : "grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 w-full pb-10"
            }>
                {filteredPosts.map((post) => {
                // Bypass duplication when featured article variant takes global precedence
                if (post.featured && selectedCategory === "All Assertions") return null;

                return (
                    <article 
                    key={post.id} 
                    className={`group bg-white border border-[#D8EBDD] rounded-3xl overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col justify-between ${
                        viewMode === "list" ? "sm:flex-row items-stretch min-h-[220px]" : ""
                    }`}
                    >
                    <div className={viewMode === "list" ? "relative w-full sm:w-1/3 min-h-[200px] bg-[#EAF7EF]" : "relative w-full h-48 bg-[#EAF7EF]"}>
                        <img
                        src={post.imageUrl}
                        alt={post.title}
                        className="h-full w-full object-cover group-hover:scale-[1.01] transition-transform duration-500"
                        />
                    </div>

                    <div className={`p-5 sm:p-6 flex flex-col justify-between flex-1 ${viewMode === "list" ? "sm:p-6" : ""}`}>
                        <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] font-black uppercase tracking-wider text-[#1F7A4D] bg-[#EAF7EF] px-2 py-0.5 rounded-md">
                            {post.category}
                            </span>
                        </div>
                        <h4 className="text-base sm:text-lg font-bold text-[#0B3D2E] tracking-tight leading-snug group-hover:text-[#1F7A4D] transition-colors line-clamp-2">
                            <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                        </h4>
                        <p className="text-xs sm:text-sm text-[#5F6B63] font-medium leading-relaxed line-clamp-2">
                            {post.excerpt}
                        </p>
                        </div>

                        <div className="pt-4 mt-4 border-t border-[#D8EBDD]/60 flex items-center justify-between text-[11px] font-bold text-[#5F6B63]">
                        <div className="flex items-center gap-3">
                            <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 opacity-60" /> {post.publishedAt}</span>
                            <span className="w-1 h-1 bg-[#D8EBDD] rounded-full" />
                            <span className="text-[#F5B942] flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {post.readingTime}</span>
                        </div>
                        <Link 
                            href={`/blog/${post.slug}`} 
                            className="text-[.6rem] font-bold uppercase tracking-wider text-[#1F7A4D] hover:text-[#0B3D2E] inline-flex items-center gap-0.5 group-hover:gap-1.5 transition-all"
                        >
                            Read More <span>→</span>
                        </Link>
                        </div>
                    </div>
                    </article>
                );
                })}
            </div>
        
        </div>
    </section>
  );
}
