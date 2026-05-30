"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, Leaf } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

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

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#EAF7EF]/80 backdrop-blur-md shadow-sm "
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div className="flex items-center space-x-2 flex-shrink-0 cursor-pointer">
            <div className="w-10 h-10 rounded-xl bg-[#1F7A4D] flex items-center justify-center shadow-md shadow-[#1F7A4D]/20">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-[#0B3D2E] tracking-tight">
              Envir<span className="text-[#1F7A4D]">oon</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {["Home", "Our Project", "Technology", "Impact", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium text-[#5F6B63] hover:text-[#1F7A4D] transition-colors duration-200 relative group py-2 "
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#1F7A4D] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center">
            <button className="bg-[#1F7A4D] hover:bg-[#0B3D2E] text-white px-6 py-2.5 rounded-full text-sm font-semibold shadow-md shadow-[#1F7A4D]/10 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200">
              Get Started
            </button>
          </div>

          {/* Mobile Hamburger Trigger */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-[#0B3D2E] hover:bg-[#1F7A4D]/10 focus:outline-none transition-colors"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <div
        className={`md:hidden fixed inset-x-0 top-20 bg-[#FFF9EC] border-b border-[#1F7A4D]/10 shadow-xl transition-all duration-300 ease-in-out transform ${
          isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <div className="px-4 pt-4 pb-6 space-y-3 bg-[#EAF7EF]/95 backdrop-blur-lg">
          {["Home", "Solutions", "Technology", "Impact", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setIsOpen(false)}
              className="block px-4 py-3 rounded-xl text-base font-medium text-[#1A1A1A] hover:bg-[#1F7A4D]/10 hover:text-[#1F7A4D] transition-all"
            >
              {item}
            </a>
          ))}
          <div className="pt-4 px-4">
            <button className="w-full bg-[#1F7A4D] hover:bg-[#0B3D2E] text-white px-6 py-3 rounded-xl text-base font-semibold shadow-md transition-all">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}