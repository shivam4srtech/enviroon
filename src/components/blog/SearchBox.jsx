'use client';
import React from 'react';

export default function SearchBox() {
  return (
    <section className="p-5 bg-[#EAF7EF]/40 border border-[#D8EBDD] rounded-3xl text-left">
      <form onSubmit={(e) => e.preventDefault()} className="relative">
        <label htmlFor="blog-search" className="sr-only">Search technical documentation</label>
        <input
          id="blog-search"
          type="text"
          placeholder="Search documentation, assets..."
          className="w-full pl-4 pr-10 py-3 bg-[#FFFFFF] border border-[#D8EBDD] rounded-2xl text-sm font-semibold text-[#1A1A1A] placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-[#1F7A4D]/20 focus:border-[#1F7A4D] transition-all"
        />
        <div className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#5F6B63]">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </form>
    </section>
  );
}