'use client'
import { useState } from "react";
import { 
  HelpCircle, 
  ChevronDown, 
  ChevronUp
} from "lucide-react";
// Mock Data for FAQs
  const faqs = [
    {
      question: "Are the prices higher when I shop through Enviroon?",
      answer: "Absolutely not. You pay the exact same retail price as listed on the brand's standard website. There are no hidden markups, fees, or extra carbon premiums added to your shopping cart."
    },
    {
      question: "How does my purchase fund exactly 10 trees?",
      answer: "When you click our links and make a qualified purchase, the partner brand pays Enviroon an advertising referral commission. Instead of pocketing this as traditional profit, we route that capital directly to fund 10 native trees with our audited global planting networks."
    },
    {
      question: "When and where will my 10 trees be planted?",
      answer: "Once the partner brand verifies the transaction (usually within 30-45 days to account for standard return windows), your trees are allocated to our active reforestation zones. You will receive an email tracking link with geographic satellite coordinates."
    }
  ];
export default function StoreFaqs(){
  // State for Accordion FAQs
  const [openFaq, setOpenFaq] = useState(null);
  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };
    return(
        <>
                {/* Stunning Accordion FAQs Section */}
            <div className="bg-[var(--color-white)] border border-[var(--color-border-soft)] rounded-3xl p-3 sm:p-8 shadow-sm md:space-y-6 space-y-3">
              <div className="flex items-center space-x-2 border-b border-[var(--color-border-soft)] pb-4">
                <HelpCircle className="w-5 h-5 text-[var(--color-primary-green)]" />
                <h2 className="md:text-xl text-lg font-bold text-[var(--color-deep-green)] tracking-tight">
                  Frequently Asked Questions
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