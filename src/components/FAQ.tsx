import React, { useState } from 'react';
import { FAQS } from '../data';
import { HelpCircle, ChevronDown, ChevronUp, Check } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faqs" className="py-20 bg-white border-b border-neutral-100">
      <div className="w-full max-w-7xl mx-auto px-4 md:px-6">
        
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT COLUMN: INTRO */}
          <div className="lg:col-span-5 text-left sticky top-24">
            <span className="text-amber-600 text-xs font-bold uppercase tracking-widest block mb-2">
              Common Service Inquiries
            </span>
            <h2 className="text-3xl md:text-5xl font-mono tracking-tight font-extrabold text-neutral-900 mb-4">
              Have Questions? We Have Answers
            </h2>
            <p className="text-neutral-500 text-sm md:text-base mb-6 leading-relaxed">
              Before calling or scheduling a service technician dispatch, review our compiled legal and operations guidelines 
              to see what makes Tipping Hat Plumbing, Heating & Electric the gold standard in Denver since day one.
            </p>

            <div className="space-y-3.5 text-sm my-6">
              <div className="flex items-center gap-2.5">
                <Check className="w-4.5 h-4.5 text-amber-500 bg-amber-50 p-0.5 rounded-full shrink-0" />
                <span className="text-neutral-700 font-semibold">Clog-Clear guarantee covers secondary lines</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Check className="w-4.5 h-4.5 text-amber-500 bg-amber-50 p-0.5 rounded-full shrink-0" />
                <span className="text-neutral-700 font-semibold">Available for emergency heating outages</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Check className="w-4.5 h-4.5 text-amber-500 bg-amber-50 p-0.5 rounded-full shrink-0" />
                <span className="text-neutral-700 font-semibold">Vetted, certified, and insured technicians</span>
              </div>
            </div>

            <div className="bg-neutral-50 border border-neutral-150 p-5 rounded-2xl text-xs text-neutral-500 text-center sm:text-left">
              🗣️ <span className="font-bold text-neutral-900 block mt-1.5 mb-1">Still need clarification?</span>
              Give our support coordinators a quick line call at <a href="tel:3032224289" className="text-amber-600 underline font-black hover:text-amber-700">(303) 222-4289</a>. We do not use automated robo-receptionists.
            </div>
          </div>

          {/* RIGHT COLUMN: ACCORDION LIST */}
          <div className="lg:col-span-7 space-y-4">
            {FAQS.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div 
                  key={faq.id}
                  className={`border rounded-2xl p-5 transition-all duration-200 text-left ${
                    isOpen 
                      ? 'bg-neutral-50 border-amber-500 shadow-sm' 
                      : 'border-neutral-200 bg-white hover:bg-neutral-50/50'
                  }`}
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full flex justify-between items-center text-left font-bold font-sans text-neutral-900 text-base md:text-lg focus:outline-none"
                  >
                    <span className="pr-4">{faq.question}</span>
                    <span className="shrink-0 bg-neutral-100 p-1.5 rounded-lg text-neutral-500">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </span>
                  </button>

                  <div 
                    className={`transition-all duration-300 overflow-hidden ${
                      isOpen ? 'max-h-60 opacity-100 mt-4 border-t border-neutral-200/60 pt-4' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <p className="text-sm md:text-base text-neutral-600 leading-relaxed font-medium">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
