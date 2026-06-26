'use client';
import React from 'react';

export default function BlogNewsletterBox() {
  return (
    <section className="p-6 sm:p-8 bg-[#0B3D2E] text-[#FFFFFF] rounded-3xl relative overflow-hidden shadow-sm text-left">
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#1F7A4D]/20 rounded-full blur-2xl pointer-events-none" />
      <div className="relative z-10 space-y-4">
        <span className="text-[10px] font-black uppercase tracking-widest text-[#F5B942] bg-[#F5B942]/10 px-2.5 py-1 rounded-md">
          Infrastructure Newsletters
        </span>
        <h3 className="text-xl  font-semibold tracking-tight leading-tight">
          Subscribe to Verified Sourcing Reports
        </h3>
        <p className="text-xs sm:text-sm text-[#EAF7EF]/80 font-medium leading-relaxed">
          Get deep technical write-ups concerning carbon compliance, API telemetry updates, and audit verification direct to your mailbox.
        </p>
        <form onSubmit={(e) => e.preventDefault()} className="space-y-2 pt-2">
          <input
            type="email"
            required
            placeholder="terminal@enterprise.com"
            className="w-full px-4 py-3 text-sm font-semibold bg-[#FFFFFF] text-[#1A1A1A] placeholder-stone-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F5B942] transition-all"
          />
          <button
            type="submit"
            className="w-full py-3 bg-[#1F7A4D] hover:bg-[#1F7A4D]/90 text-white font-black text-xs uppercase tracking-widest rounded-xl shadow-xs transition-colors cursor-pointer"
          >
           Subscribe
          </button>
        </form>
        <p className="text-[10px] text-[#EAF7EF]/40 text-center font-bold">
          Zero marketing spam. Cryptographically protected data storage systems.
        </p>
      </div>
    </section>
  );
}