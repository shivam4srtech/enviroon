"use client";

import React, { useEffect, useState } from "react";
import { X, Copy, Check, ExternalLink, ThumbsUp, ThumbsDown, TreePine } from "lucide-react";

export default function CouponModal({ isOpen, onClose, coupon, storeName }) {
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState(null);

  // Freeze background page scrolling safely
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen || !coupon) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(coupon.code || "ENVIROON10");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Premium Backdrop Dimmer Blur */}
      <div 
        className="absolute inset-0 bg-[var(--color-deep-green)]/40 backdrop-blur-sm transition-opacity duration-200"
        onClick={onClose}
      />

      {/* Main Ultra-Compact Modal Frame */}
      <div className="bg-[var(--color-card-bg)] border border-[var(--color-border-soft)] w-full max-w-md rounded-2xl p-5 shadow-2xl relative z-10 overflow-hidden transition-all transform scale-100 space-y-3.5">
        
        {/* Decorative background visual vector mesh */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-primary-green)]/5 rounded-full blur-xl pointer-events-none" />

        {/* Top Header Row Layout */}
        <div className="flex items-start justify-between gap-3 border-b border-[var(--color-border-soft)] pb-2">
          <div className="space-y-0.5">
            <span className="text-[10px] font-extrabold text-[var(--color-primary-green)] uppercase tracking-wider">
              {storeName} Verification Match
            </span>
            <h2 className="text-sm font-black text-[var(--color-deep-green)] tracking-tight pr-2 leading-tight">
              {coupon.title}
            </h2>
          </div>
          <button 
            onClick={onClose}
            className="p-1 rounded-full hover:bg-[var(--color-mint-bg)] text-[var(--color-gray-text)] hover:text-[var(--color-deep-green)] transition-colors flex-shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Eco System Impact Alert Tag */}
        <div className="bg-[var(--color-mint-bg)]/80 border border-[var(--color-primary-green)]/10 p-2.5 rounded-xl flex items-center space-x-2.5">
          <div className="w-7 h-7 rounded-lg bg-[var(--color-primary-green)] flex items-center justify-center text-white flex-shrink-0">
            <TreePine className="w-3.5 h-3.5" />
          </div>
          <p className="text-[11px] font-bold text-[var(--color-deep-green)] leading-tight">
            10 Native Trees Secured! Your checkout routes matching affiliate advertising fees to real forests.
          </p>
        </div>

        {/* Promo Code Copy Dashboard block */}
        <div className="bg-[var(--color-soft-cream)]/30 border border-[var(--color-border-soft)] rounded-xl p-3 flex flex-col items-center justify-center space-y-2 text-center">
          <div className="border border-dashed border-[var(--color-primary-green)]/40 bg-[var(--color-white)] py-1.5 px-4 rounded-lg max-w-full">
            <span className="font-mono text-base sm:text-lg font-black tracking-widest text-[var(--color-deep-green)] select-all block truncate">
              {coupon.code || "ENVIROON10"}
            </span>
          </div>

          <button
            onClick={handleCopy}
            className={`inline-flex items-center space-x-1.5 font-bold text-[11px] px-4 py-2 rounded-lg transition-all duration-200 shadow-sm border ${
              copied 
                ? "bg-[var(--color-primary-green)] text-[var(--color-white)] border-transparent"
                : "bg-[var(--color-white)] border-[var(--color-border-soft)] hover:border-[var(--color-primary-green)] text-[var(--color-dark-text)]"
            }`}
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[var(--color-accent-yellow)]" />
                <span>Copied to Clipboard!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[var(--color-primary-green)]" />
                <span>Copy Discount Code</span>
              </>
            )}
          </button>
        </div>

        {/* Primary Call-to-Action Redirect Action */}
        <a
          href="https://www.nike.com" 
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-[var(--color-deep-green)] hover:bg-[var(--color-primary-green)] text-[var(--color-white)] font-bold text-xs py-3 rounded-lg transition-colors shadow-md flex items-center justify-center space-x-1.5 group text-center"
        >
          <span>Continue to Brand Store</span>
          <ExternalLink className="w-3.5 h-3.5 opacity-80 group-hover:translate-x-0.5 transition-transform" />
        </a>

        {/* Tiny Divider Line */}
        <div className="w-full h-[1px] bg-[var(--color-border-soft)]" />

        {/* Verification Success Quality Indicator Row */}
        <div className="flex items-center justify-between gap-4 text-left">
          <span className="text-[10px] font-bold text-[var(--color-gray-text)] leading-tight">
            Did this discount work at checkout?
          </span>
          
          <div className="flex items-center space-x-1.5 flex-shrink-0">
            <button
              onClick={() => setFeedback('yes')}
              className={`inline-flex items-center space-x-1 text-[10px] font-bold px-2.5 py-1 rounded border transition-all ${
                feedback === 'yes'
                  ? "bg-[var(--color-mint-bg)] border-[var(--color-primary-green)] text-[var(--color-primary-green)]"
                  : "bg-[var(--color-white)] border-[var(--color-border-soft)] text-[var(--color-gray-text)]"
              }`}
            >
              <ThumbsUp className="w-2.5 h-2.5" />
              <span>Yes</span>
            </button>
            <button
              onClick={() => setFeedback('no')}
              className={`inline-flex items-center space-x-1 text-[10px] font-bold px-2.5 py-1 rounded border transition-all ${
                feedback === 'no'
                  ? "bg-rose-50 border-rose-300 text-rose-600"
                  : "bg-[var(--color-white)] border-[var(--color-border-soft)] text-[var(--color-gray-text)]"
              }`}
            >
              <ThumbsDown className="w-2.5 h-2.5" />
              <span>No</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}