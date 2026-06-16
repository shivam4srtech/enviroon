"use client";

import React from "react";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

export default function LatestRead() {
  // Mock data mapping the exact text, dates, and read times from image_07c1e6.jpg
  const articles = [
    {
      id: 1,
      title: "How Your Online Shopping Helps Plant Trees",
      excerpt: "Every coupon you use helps fund reforestation projects around the globe.",
      date: "May 30, 2024",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80", // Laptop/Shopping context
    },
    {
      id: 2,
      title: "5 Ways Trees Improve Our Planet (And Our Lives)",
      excerpt: "From cleaner air to stronger communities, here's why trees matter more than ever.",
      date: "May 28, 2024",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600&q=80", // Sapling being planted
    },
    {
      id: 3,
      title: "Behind the Scenes: How We Plant Trees",
      excerpt: "A look at our partners, projects, and the impact we're creating together.",
      date: "May 25, 2024",
      readTime: "4 min read",
      image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=600&q=80", // Dense forest/canopy
    },
    {
      id: 4,
      title: "You Shop, We Plant: Real Impact Stories",
      excerpt: "See how your everyday purchases are making a real difference.",
      date: "May 22, 2024",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=600&q=80", // People hiking through woods
    },
  ];

  return (
    <section className="w-full bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ================= HEADER SECTION ================= */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 text-left">
          <div className="space-y-2">
            <h2 className="text-3xl font-black text-stone-900 tracking-tight">
              Latest Reads
            </h2>
            <p className="text-sm text-stone-500 font-medium max-w-xl leading-relaxed">
              Tips, stories, and updates on shopping with purpose and restoring our planet.
            </p>
          </div>
          
          <button className="inline-flex items-center space-x-1 text-sm font-bold text-[var(--color-primary-green)] hover:text-[var(--color-deep-green)] transition-colors group self-start sm:self-auto">
            <span>View All Blogs</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {/* ================= 4-COLUMN ARTIClE GRID ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {articles.map((article) => (
            <article 
              key={article.id} 
              className="bg-white border border-[var(--color-border-soft)] rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full group cursor-pointer"
            >
              
              {/* Image Container with precise aspect-video ratio wrapper */}
              <div className="relative w-full aspect-[16/10] bg-stone-100 overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                  sizes="(max-w-7xl) 25vw, 100vw"
                />
              </div>

              {/* Text Body Frame */}
              <div className="p-5 flex flex-col justify-between flex-1 text-left space-y-4">
                
                <div className="space-y-2">
                  {/* Title with line clamping to keep cards beautifully square and leveled */}
                  <h3 className="text-base font-bold text-stone-900 tracking-tight leading-snug min-h-[44px] line-clamp-2 group-hover:text-[var(--color-primary-green)] transition-colors">
                    {article.title}
                  </h3>
                  
                  <p className="text-xs text-stone-500 font-medium leading-relaxed line-clamp-2 min-h-[32px]">
                    {article.excerpt}
                  </p>
                </div>

                {/* Article Footer Metadata */}
                <div className="pt-2 flex items-center space-x-2 text-[11px] text-stone-400 font-bold uppercase tracking-wider border-t border-stone-50">
                  <span>{article.date}</span>
                  <span className="text-stone-300">•</span>
                  <span>{article.readTime}</span>
                </div>

              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}