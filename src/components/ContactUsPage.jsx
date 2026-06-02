"use client";

import React, { useState } from "react";
import { VscAccount } from "react-icons/vsc";
import { 
  Mail, Phone, MapPin, Send, HelpCircle, 
  Twitter, Instagram, Linkedin,
  MessageSquare, TreePine, CheckCircle2 
} from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedin   } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
export default function ContactUsPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "General Inquiry",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API Network Request delay cycle
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormState({ name: "", email: "", subject: "General Inquiry", message: "" });
    }, 1800);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="bg-[var(--color-mint-bg)]/10 min-h-screen pt-28 pb-20 relative overflow-hidden">
      {/* Ambient Structural Backdrop Blur Orbs */}
      <div className="absolute top-24 -left-20 w-96 h-96 bg-[var(--color-primary-green)]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -right-20 w-[30rem] h-[30rem] bg-[var(--color-accent-yellow)]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        
        {/* ================= 1. PAGE CORE HERO INTRO ================= */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-1.5 text-xs font-black uppercase tracking-widest text-[var(--color-primary-green)] bg-[var(--color-mint-bg)] border border-[var(--color-primary-green)]/10 px-3 py-1 rounded-full">
            <MessageSquare className="w-3.5 h-3.5 animate-pulse" />
            <span>Open Communications Matrix</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-[var-[#0B3D2E]] tracking-tight">
            Let’s Grow Together
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 leading-relaxed">
            Have questions about strategic platform listings, affiliate compliance models, or our native tree plantation ledger? Drop our systems a message below.
          </p>
        </div>

        {/* ================= 2. TWO-COLUMN SPLIT LAYER WORKSPACE ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* LEFT AREA: METRIC HUB & EMBEDDED CONTACT CARDS (4-COLUMNS) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            {/* Primary Office Coordinates Information Block */}
            <div className="bg-gradient-to-br from-[#0B3D2E] to-[#061E16] text-white rounded-[2rem] p-6 sm:p-8 shadow-xl border border-white/5 relative overflow-hidden flex-1 flex flex-col justify-between space-y-8">
              <div className="absolute -right-10 -bottom-10 w-44 h-44 bg-[var(--color-primary-green)]/10 rounded-full blur-2xl pointer-events-none" />
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-black tracking-tight text-white">Contact Footprints</h3>
                  <p className="text-xs text-stone-400 mt-1">Direct verification monitoring centers available Mon–Fri.</p>
                </div>

                <div className="space-y-4">
                  {/* Address */}
                  <div className="flex items-start space-x-4 group">
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[var(--color-primary-green)] group-hover:bg-[var(--color-primary-green)] group-hover:text-white transition-all flex-shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-wider text-stone-400">HQ Eco-Campus</p>
                      <p className="text-xs font-bold text-stone-200 leading-snug mt-0.5">742 Canopy Ringway, Suite 400<br />San Francisco, CA 94103</p>
                    </div>
                  </div>

                  {/* Mail */}
                  <div className="flex items-start space-x-4 group">
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[var(--color-primary-green)] group-hover:bg-[var(--color-primary-green)] group-hover:text-white transition-all flex-shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-wider text-stone-400">Electronic Mailbox</p>
                      <a href="mailto:support@enviroon.com" className="text-xs font-bold text-stone-200 hover:text-[var(--color-primary-green)] transition-colors block mt-0.5">
                        operations@enviroon.com
                      </a>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start space-x-4 group">
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[var(--color-primary-green)] group-hover:bg-[var(--color-primary-green)] group-hover:text-white transition-all flex-shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-wider text-stone-400">Voice Link</p>
                      <a href="tel:+1800555326" className="text-xs font-bold text-stone-200 hover:text-[var(--color-primary-green)] transition-colors block mt-0.5">
                        +1 (800) 555-ECO-DEAL
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dynamic Reforestation Impact Tracker Widget */}
              <div className="bg-white/5 rounded-2xl p-4 border border-white/10 flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[var(--color-primary-green)]/20 text-[var(--color-primary-green)] flex items-center justify-center">
                    <TreePine className="w-4 h-4 animate-bounce" />
                  </div>
                  <div>
                    <h5 className="text-xs font-black text-white leading-none">Guaranteed Match</h5>
                    <p className="text-[10px] text-stone-400 mt-1">Every inbound message roots 1 real tree</p>
                  </div>
                </div>
                <span className="text-[10px] font-mono font-black text-white bg-[var(--color-primary-green)] px-2 py-0.5 rounded">Active</span>
              </div>
            </div>

            {/* Premium Social Ecosystem Anchors Frame */}
            <div className="bg-white border border-[var(--color-border-soft)] rounded-2xl p-5 shadow-md space-y-3">
              <p className="text-[11px] font-black text-stone-400 uppercase tracking-widest text-center sm:text-left">
                Join Our Digital Ecosystem
              </p>
              <div className="grid grid-cols-4 gap-2.5">
                {[
                  { icon: FaXTwitter , href: "#", label: "Twitter" },
                  { icon: FaInstagram, href: "#", label: "Instagram" },
                  { icon: FaLinkedin , href: "#", label: "LinkedIn" },
                  { icon: FaGithub, href: "#", label: "GitHub" }
                ].map((social, idx) => {
                  const SocialIcon = social.icon;
                  return (
                    <a
                      key={idx}
                      href={social.href}
                      aria-label={`Visit our ${social.label} community interface profile`}
                      className="h-12 rounded-xl border border-[var(--color-border-soft)] text-stone-500 hover:text-white bg-stone-50 hover:bg-[#1F7A4D] hover:border-transparent transition-all flex items-center justify-center group"
                    >
                      <SocialIcon className="w-4 h-4 transform group-hover:scale-110 transition-transform" />
                    </a>
                  );
                })}
              </div>
            </div>

          </div>

          {/* RIGHT AREA: HIGH VALUE CONVERSION INTERACTIVE FORM MATRIX (7-COLUMNS) */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[var(--color-border-soft)] rounded-[2rem] p-6 sm:p-8 shadow-xl h-full flex flex-col justify-center relative">
              
              {/* Success Screen Mask View State Overlay */}
              {isSubmitted ? (
                <div className="text-center py-12 px-4 space-y-4 animate-fade-in">
                  <div className="w-16 h-16 bg-[#EAF7EF] text-[var(--color-primary-green)] rounded-full flex items-center justify-center mx-auto border border-[var(--color-primary-green)]/20 shadow-md">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-xl font-black text-stone-900 tracking-tight">Transmission Secured</h3>
                    <p className="text-xs text-stone-500 max-w-sm mx-auto leading-relaxed">
                      Your packet has successfully hit our verification pipes. A green specialist will route a contextual follow-up to your terminal inside a 12-hour window.
                    </p>
                  </div>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="text-xs font-black text-[var(--color-primary-green)] bg-[var(--color-mint-bg)] border border-[var(--color-primary-green)]/20 px-4 py-2 rounded-xl hover:bg-[var(--color-primary-green)] hover:text-white transition-all uppercase tracking-wide"
                  >
                    Send Another Transmission
                  </button>
                </div>
              ) : (
                /* Primary Active Reactive Interactive Contact HTML Form Element */
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* User Full Name Input Field Row */}
                    <div className="space-y-1">
                      <label htmlFor="name" className="text-[11px] font-black text-stone-500 uppercase tracking-wide block">Your Identity Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formState.name}
                        onChange={handleInputChange}
                        placeholder="e.g., Alex Mercer"
                        className="w-full bg-stone-50 border border-[var(--color-border-soft)] rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#1F7A4D] focus:bg-white text-stone-800 transition-colors shadow-inner"
                      />
                    </div>

                    {/* Return Destination Identity Electronic Address Mailbox */}
                    <div className="space-y-1">
                      <label htmlFor="email" className="text-[11px] font-black text-stone-500 uppercase tracking-wide block">Electronic Mailbox Address</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formState.email}
                        onChange={handleInputChange}
                        placeholder="e.g., alex@domain.com"
                        className="w-full bg-stone-50 border border-[var(--color-border-soft)] rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#1F7A4D] focus:bg-white text-stone-800 transition-colors shadow-inner"
                      />
                    </div>
                  </div>

                  {/* Context Categorization Routing Selector Dropdown */}
                  <div className="space-y-1">
                    <label htmlFor="subject" className="text-[11px] font-black text-stone-500 uppercase tracking-wide block">Context Transmission Category</label>
                    <select
                      id="subject"
                      name="subject"
                      value={formState.subject}
                      onChange={handleInputChange}
                      className="w-full bg-stone-50 border border-[var(--color-border-soft)] rounded-xl px-4 py-3 text-xs font-bold focus:outline-none focus:border-[#1F7A4D] focus:bg-white text-stone-800 transition-colors shadow-inner cursor-pointer"
                    >
                      <option value="General Inquiry">General Platforms Inquiry</option>
                      <option value="Affiliate Partnership">Affiliate Merchant Onboarding</option>
                      <option value="Reforestation Audit">Reforestation Audit Ledger Sync</option>
                      <option value="Bug Report">Technical System Interface Exploit/Bug</option>
                    </select>
                  </div>

                  {/* High Density Narrative Package Core Message Box */}
                  <div className="space-y-1">
                    <label htmlFor="message" className="text-[11px] font-black text-stone-500 uppercase tracking-wide block">Core Message Payload</label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formState.message}
                      onChange={handleInputChange}
                      placeholder="Outline the operational details of your inquiry request here..."
                      className="w-full bg-stone-50 border border-[var(--color-border-soft)] rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#1F7A4D] focus:bg-white text-stone-800 transition-colors shadow-inner resize-none leading-relaxed"
                    />
                  </div>

                  {/* Unified Dynamic Form Submission Action Switcher Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#1F7A4D] hover:bg-[#0B3D2E] disabled:bg-stone-300 disabled:cursor-not-allowed text-white text-xs font-black tracking-wider uppercase py-3.5 rounded-xl shadow-md transition-all flex items-center justify-center space-x-2 group relative overflow-hidden"
                  >
                    {isSubmitting ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <span>Transmit Message Payload</span>
                        <Send className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

        {/* ================= 3. SYSTEM FAQ CONVERSION TETHER ================= */}
        <div className="bg-[var(--color-soft-cream)]/40 border border-[var(--color-accent-yellow)]/20 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-stone-500 max-w-5xl mx-auto">
          <div className="flex items-center space-x-2">
            <HelpCircle className="w-4 h-4 text-[var(--color-primary-green)] flex-shrink-0" />
            <span>Looking for instant answers regarding verification sync pipelines or store voucher submittals?</span>
          </div>
          <a href="/faq" className="text-[10px] font-black text-[var(--color-deep-green)] uppercase bg-white border border-[var(--color-border-soft)] px-3 py-1.5 rounded-md shadow-sm hover:bg-[var(--color-mint-bg)]/20 transition-all flex-shrink-0">
            Read Global Documentation
          </a>
        </div>

      </div>
    </div>
  );
}