"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Leaf, ArrowRight } from "lucide-react";
import { mainSitePath } from "@/lib/mainSiteUrls";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  // Unified Single Data Structure for Global Route Maintenance
  const navigationLinks = [
    { name: "Our Project", href: mainSitePath("/our-project"), path: "/our-project" },
    { name: "Category", href: mainSitePath("/store-category"), path: "/store-category" },
    { name: "Store", href: mainSitePath("/stores"), path: "/stores" },
    { name: "Blog", href: mainSitePath("/blogs"), path: "/blogs" },
    { name: "Contact", href: mainSitePath("/contact"), path: "/contact" },
  ];

  // Handle glassmorphism effect on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Block body document scrolling safely when mobile flyout overlay dashboard is triggered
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

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#EAF7EF]/80 backdrop-blur-md shadow-sm "
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 ">
          
          {/* Logo Identity Segment */}
          <Link href={mainSitePath("/")} className="flex items-center space-x-2 flex-shrink-0 group">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#1F7A4D] group-hover:bg-[#0B3D2E] flex items-center justify-center shadow-md shadow-[#1F7A4D]/20 transition-colors duration-300">
              <Leaf className="w-4 h-4 sm:w-5 sm:h-5 text-white transform group-hover:rotate-12 transition-transform duration-300" />
            </div>
            <span className="text-lg sm:text-xl font-bold text-[#0B3D2E] tracking-tight">
              Envir<span className="text-[#1F7A4D] group-hover:text-[#0B3D2E] transition-colors duration-300">oon</span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navigationLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-semibold md:px-4 px-2 py-2 rounded-xl transition-all duration-200 relative group ${
                    isActive 
                      ? "text-[#1F7A4D] " 
                      : "text-[#5F6B63] hover:text-[#1F7A4D] hover:bg-[#1F7A4D]/5"
                  }`}
                >
                  <span className="uppercase md:text-[.85rem] text-[.75rem]">{link.name}</span>
                  
                  {/* Underline Micro Animation Slider */}
                  <span className={`absolute bottom-1.5 left-4 right-4 h-0.5 bg-[#1F7A4D] rounded-full transition-all duration-300 ${
                    isActive ? "w-[calc(100%-2rem)] opacity-100" : "w-0 opacity-0 group-hover:w-[calc(100%-2rem)] group-hover:opacity-100"
                  }`} />
                </Link>
              );
            })}
          </nav>

          {/* Desktop Action Target Button */}
          <div className="hidden md:flex items-center">
            <Link
               href={mainSitePath("/stores")}
               className="bg-[#1F7A4D] hover:bg-[#0B3D2E] text-white px-3 sm:px-6 py-2.5 rounded text-xs sm:text-sm font-bold shadow-md shadow-[#1F7A4D]/10 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 flex items-center space-x-1.5 group">
              <span>Get Started</span>
              <ArrowRight className="w-3.5 h-3.5 opacity-80 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {/* Mobile Hamburger Navigation Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-xl text-[#0B3D2E] hover:bg-[#1F7A4D]/10 focus:outline-none transition-colors"
              aria-expanded={isOpen}
              aria-label="Toggle Navigation Options Menu"
            >
              {isOpen ? <X className="block h-5 w-5" /> : <Menu className="block h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* ================= MOBILE EXPANDED NAVIGATION OVERLAY PANEL ================= */}
      <div
        className={`md:hidden fixed inset-x-0 top-[64px] bottom-0 bg-[#0B3D2E]/40 backdrop-blur-sm transition-all duration-300 ease-in-out ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsOpen(false)}
      >
        <div 
          className={`bg-[#EAF7EF] border-b border-[#1F7A4D]/10 shadow-2xl px-4 pt-4 pb-6 space-y-2 transform transition-transform duration-300 ease-in-out ${
            isOpen ? "translate-y-0" : "-translate-y-4"
          }`}
          onClick={(e) => e.stopPropagation()} // Stop overlay closing triggers on panel taps
        >
          {navigationLinks.map((link) => {
            const isActive = pathname === link.path;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                  isActive
                    ? "bg-[#1F7A4D] text-white shadow-md shadow-[#1F7A4D]/10"
                    : "text-[#5F6B63] hover:bg-[#1F7A4D]/10 hover:text-[#1F7A4D]"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          
          <div className="pt-4 border-t border-[#1F7A4D]/10 mt-2">
            <Link
              href={mainSitePath("/stores")}
              onClick={() => setIsOpen(false)}
              className="w-full bg-[#1F7A4D] hover:bg-[#0B3D2E] text-white py-3 rounded-xl text-sm font-bold shadow-md transition-all flex items-center justify-center space-x-1.5"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
