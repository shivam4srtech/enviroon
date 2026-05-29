'use client'
import React from "react";
import { Leaf, Linkedin, Twitter, Facebook, ArrowUpRight } from "lucide-react";
import { FaFacebook, FaLinkedin  } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B3D2E] text-white relative overflow-hidden pt-20 pb-10">
      
      {/* Visual Organic Accent Gradient */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[300px] bg-gradient-to-tl from-[#1F7A4D]/20 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-16 border-b border-white/10">
          
          {/* Brand Info & Newsletter */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-xl bg-[#1F7A4D] flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Eco<span className="text-[#1F7A4D]">Track</span>
              </span>
            </div>
            
            <p className="text-sm text-[#EAF7EF]/70 leading-relaxed max-w-sm">
              Empowering global corporations with verified, trackable tree-planting technology to foster ecological resilience and genuine sustainability engagement.
            </p>

            {/* Newsletter form */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#F5B942]">
                Subscribe to Impact News
              </h4>
              <form onSubmit={(e) => e.preventDefault()} className="flex max-w-md bg-white/5 p-1.5 rounded-full border border-white/10 focus-within:border-[#1F7A4D] transition-colors">
                <input
                  type="email"
                  placeholder="Enter company email"
                  className="bg-transparent pl-4 pr-2 py-2 w-full focus:outline-none text-sm text-white placeholder-white/40"
                  required
                />
                <button
                  type="submit"
                  className="bg-[#1F7A4D] hover:bg-[#1F7A4D]/80 text-white px-5 py-2 rounded-full text-xs font-bold transition-all flex-shrink-0"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          {/* Links Columns Grid */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            
            {/* Column 1: Company */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-white tracking-wider">Company</h4>
              <ul className="space-y-2.5 text-xs text-[#EAF7EF]/70">
                {["About", "Team", "Careers", "Contact"].map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-[#F5B942] transition-colors flex items-center group">
                      <span>{link}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Solutions */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-white tracking-wider">Solutions</h4>
              <ul className="space-y-2.5 text-xs text-[#EAF7EF]/70">
                {["Corporate Gifting", "Employee Engagement", "Loyalty Programs", "Carbon Offsetting"].map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-[#F5B942] transition-colors flex items-center">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Technology */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-white tracking-wider">Technology</h4>
              <ul className="space-y-2.5 text-xs text-[#EAF7EF]/70">
                {["Tree Tracking", "API Integration", "Impact Dashboard", "Mobile App"].map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-[#F5B942] transition-colors flex items-center group">
                      <span>{link}</span>
                      {link === "API Integration" && <ArrowUpRight className="w-3 h-3 ml-0.5 opacity-50 group-hover:opacity-100" />}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Legal */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-white tracking-wider">Legal</h4>
              <ul className="space-y-2.5 text-xs text-[#EAF7EF]/70">
                {["Privacy Policy", "Terms", "Sustainability Policy"].map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-[#F5B942] transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

        {/* Bottom Section: Socials & Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 gap-4">
          <p className="text-xs text-[#EAF7EF]/50">
            &copy; {currentYear} EcoTrack Ltd. All rights reserved. Built for transparent global reforestation.
          </p>
          
          {/* Social Links */}
          <div className="flex space-x-4">
            <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-[#EAF7EF]/70 hover:bg-[#1F7A4D] hover:text-white transition-all" aria-label="LinkedIn">
              <FaLinkedin  className="w-4 h-4" />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-[#EAF7EF]/70 hover:bg-[#1F7A4D] hover:text-white transition-all" aria-label="Twitter">
              <FaXTwitter className="w-4 h-4" />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-[#EAF7EF]/70 hover:bg-[#1F7A4D] hover:text-white transition-all" aria-label="Facebook">
              <FaFacebook className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}