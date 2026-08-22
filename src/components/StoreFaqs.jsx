'use client'
import { useState } from "react";
import { 
  HelpCircle, 
  ChevronDown, 
  ChevronUp
} from "lucide-react";
export default function StoreFaqs({ faqs = [], storeName = "" }){
  // State for Accordion FAQs
  const [openFaq, setOpenFaq] = useState(null);
  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };
  const heading = storeName ? `${storeName} Frequently Asked Questions` : "Frequently Asked Questions";
    return(
        <>
                {/* Stunning Accordion FAQs Section */}
            <div className="bg-[var(--color-white)] border border-[var(--color-border-soft)] rounded-3xl p-3 sm:p-8 shadow-sm md:space-y-6 space-y-3">
              <div className="flex items-center space-x-2 border-b border-[var(--color-border-soft)] pb-4">
                <HelpCircle className="w-5 h-5 text-[var(--color-primary-green)]" />
                <h2 className="md:text-xl text-lg font-bold text-[var(--color-deep-green)] tracking-tight">
                  {heading}
                </h2>
              </div>

              <div className="space-y-3">
                {faqs.map((faq, index) => {
                  const isOpen = openFaq === index;
                  return (
                    <div 
                      key={index} 
                      className="border border-[var(--color-border-soft)] md:rounded-xl rounded overflow-hidden transition-colors duration-200 bg-[var(--color-white)]"
                    >
                      <button
                        onClick={() => toggleFaq(index)}
                        className="w-full flex items-center justify-between md:p-4 p-2 text-left font-bold sm:text-sm text-xs text-[var(--color-dark-text)] hover:bg-[var(--color-mint-bg)]/20 transition-colors"
                      >
                        <span className="pr-4">{faq.question}</span>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-[var(--color-primary-green)] flex-shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-[var(--color-gray-text)] flex-shrink-0" />
                        )}
                      </button>

                      <div 
                        className={`transition-all duration-300 ease-in-out overflow-hidden ${
                          isOpen ? "max-h-40 border-t border-[var(--color-border-soft)]" : "max-h-0"
                        }`}
                      >
                        <p className="md:p-4 p-2 text-xs sm:text-sm text-[var(--color-gray-text)] bg-[var(--color-mint-bg)]/10 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>       
        </>
    )
}
