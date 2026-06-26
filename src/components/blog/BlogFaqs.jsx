'use client';
import React, { useState } from 'react';

export default function BlogFaqs({ faqs }) {
  const [openIdx, setOpenIdx] = useState(null);

  return (
    <section className="border-t border-[#D8EBDD] pt-10 my-12 text-left">
      <h3 className="text-xl sm:text-2xl font-black text-[#0B3D2E] tracking-tight mb-6">
        Verification Queries & FAQ Logs
      </h3>
      <div className="space-y-4">
        {faqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div 
              key={idx} 
              className="border border-[#D8EBDD] bg-white rounded-2xl overflow-hidden transition-all duration-200"
            >
              <button
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="w-full flex justify-between items-center p-5 text-left font-black text-sm sm:text-base text-[#0B3D2E] hover:text-[#1F7A4D] transition-colors cursor-pointer select-none"
              >
                <span>{faq.question}</span>
                <span className="text-xl leading-none text-[#1F7A4D] ml-2">
                  {isOpen ? '−' : '+'}
                </span>
              </button>
              <div 
                className={`transition-all duration-300 ease-in-out overflow-hidden ${
                  isOpen ? 'max-h-[300px] border-t border-[#D8EBDD]/60' : 'max-h-0'
                }`}
              >
                <p className="p-5 text-sm sm:text-base text-[#5F6B63] font-medium leading-relaxed bg-[#EAF7EF]/10">
                  {faq.answer}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}