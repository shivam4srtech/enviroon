"use client";

import React, { useState } from "react";
import { 
  Mail, Phone, MapPin, Send, HelpCircle,
  MessageSquare, TreePine, CheckCircle2 
} from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const initialFormState = {
  name: "",
  email: "",
  subject: "General Inquiry",
  message: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateContactForm(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = "Please enter your name.";
  } else if (values.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }

  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.subject.trim()) {
    errors.subject = "Please choose a contact category.";
  }

  if (values.message.trim().length > 2000) {
    errors.message = "Message must be 2,000 characters or fewer.";
  }

  return errors;
}

export default function ContactUsPage() {
  const [formState, setFormState] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = validateContactForm(formState);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });
      const result = await response.json();

      if (!response.ok) {
        setErrors(result.errors || { form: "Something went wrong. Please try again." });
        return;
      }

      setIsSubmitted(true);
      setFormState(initialFormState);
    } catch {
      setErrors({
        form: "Your message could not be sent. Please check your connection and try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const { [name]: _removed, ...rest } = prev;
      return rest;
    });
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
                <div className="text-center py-12 px-4 space-y-5 animate-fade-in">
                  <div className="relative w-20 h-20 mx-auto">
                    <div className="absolute inset-0 rounded-full bg-[#1F7A4D]/20 animate-ping" />
                    <div className="relative w-20 h-20 bg-[#EAF7EF] text-[var(--color-primary-green)] rounded-full flex items-center justify-center border border-[var(--color-primary-green)]/20 shadow-xl shadow-[#1F7A4D]/10">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-black text-stone-900 tracking-tight">Message Planted Successfully</h3>
                    <p className="text-xs text-stone-500 max-w-sm mx-auto leading-relaxed">
                      Your note is on its way to Enviroon. We also sent a copy to your inbox so you have the full trail.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setErrors({});
                    }}
                    className="text-xs font-black text-[var(--color-primary-green)] bg-[var(--color-mint-bg)] border border-[var(--color-primary-green)]/20 px-4 py-2 rounded-xl hover:bg-[var(--color-primary-green)] hover:text-white transition-all uppercase tracking-wide"
                  >
                    Send Another Transmission
                  </button>
                </div>
              ) : (
                /* Primary Active Reactive Interactive Contact HTML Form Element */
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  {errors.form ? (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-bold text-red-700">
                      {errors.form}
                    </div>
                  ) : null}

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
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "name-error" : undefined}
                        className={`w-full bg-stone-50 border rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:bg-white text-stone-800 transition-colors shadow-inner ${
                          errors.name ? "border-red-300 focus:border-red-500" : "border-[var(--color-border-soft)] focus:border-[#1F7A4D]"
                        }`}
                      />
                      {errors.name ? (
                        <p id="name-error" className="text-[11px] font-bold text-red-600">{errors.name}</p>
                      ) : null}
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
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "email-error" : undefined}
                        className={`w-full bg-stone-50 border rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:bg-white text-stone-800 transition-colors shadow-inner ${
                          errors.email ? "border-red-300 focus:border-red-500" : "border-[var(--color-border-soft)] focus:border-[#1F7A4D]"
                        }`}
                      />
                      {errors.email ? (
                        <p id="email-error" className="text-[11px] font-bold text-red-600">{errors.email}</p>
                      ) : null}
                    </div>
                  </div>

                  {/* Context Categorization Routing Selector Dropdown */}
                  <div className="space-y-1">
                    <label htmlFor="subject" className="text-[11px] font-black text-stone-500 uppercase tracking-wide block">Context Transmission Category</label>
                    <select
                      id="subject"
                      name="subject"
                      required
                      value={formState.subject}
                      onChange={handleInputChange}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? "subject-error" : undefined}
                      className={`w-full bg-stone-50 border rounded-xl px-4 py-3 text-xs font-bold focus:outline-none focus:bg-white text-stone-800 transition-colors shadow-inner cursor-pointer ${
                        errors.subject ? "border-red-300 focus:border-red-500" : "border-[var(--color-border-soft)] focus:border-[#1F7A4D]"
                      }`}
                    >
                      <option value="General Inquiry">General Platforms Inquiry</option>
                      <option value="Affiliate Partnership">Affiliate Merchant Onboarding</option>
                      <option value="Reforestation Audit">Reforestation Audit Ledger Sync</option>
                      <option value="Bug Report">Technical System Interface Exploit/Bug</option>
                    </select>
                    {errors.subject ? (
                      <p id="subject-error" className="text-[11px] font-bold text-red-600">{errors.subject}</p>
                    ) : null}
                  </div>

                  {/* High Density Narrative Package Core Message Box */}
                  <div className="space-y-1">
                    <label htmlFor="message" className="text-[11px] font-black text-stone-500 uppercase tracking-wide block">Core Message Payload <span className="text-stone-400">(Optional)</span></label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={formState.message}
                      onChange={handleInputChange}
                      placeholder="Outline the operational details of your inquiry request here..."
                      maxLength={2000}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "message-error" : undefined}
                      className={`w-full bg-stone-50 border rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:bg-white text-stone-800 transition-colors shadow-inner resize-none leading-relaxed ${
                        errors.message ? "border-red-300 focus:border-red-500" : "border-[var(--color-border-soft)] focus:border-[#1F7A4D]"
                      }`}
                    />
                    {errors.message ? (
                      <p id="message-error" className="text-[11px] font-bold text-red-600">{errors.message}</p>
                    ) : null}
                  </div>

                  {/* Unified Dynamic Form Submission Action Switcher Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#1F7A4D] hover:bg-[#0B3D2E] disabled:bg-stone-300 disabled:cursor-not-allowed text-white text-xs font-black tracking-wider uppercase py-3.5 rounded-xl shadow-md transition-all flex items-center justify-center space-x-2 group relative overflow-hidden"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Sending Message</span>
                      </>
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
