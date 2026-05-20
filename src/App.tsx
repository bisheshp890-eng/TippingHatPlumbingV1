import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import InteractiveEstimator from './components/InteractiveEstimator';
import AboutAndTeam from './components/AboutAndTeam';
import ReviewsSection from './components/ReviewsSection';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import { BUSINESS_INFO } from './data';
import { Phone, CheckCircle, Star, Sparkles, MessageSquareWarning } from 'lucide-react';

export default function App() {
  const [showStickyCall, setShowStickyCall] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky CTA after scrolling past the hero (e.g. 500px)
      setShowStickyCall(window.scrollY > 450);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 antialiased selection:bg-amber-500 selection:text-neutral-950 scroll-smooth">
      
      {/* 1. Header Navigation & Micro-Notice Banner */}
      <Header />

      {/* 2. Hero Header Conversion Block with Dispatch Form */}
      <Hero />

      {/* Feature banner spacer */}
      <div className="bg-amber-50 border-y border-amber-200/60 py-5">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-wrap justify-center md:justify-between items-center gap-4 text-xs font-bold font-mono text-amber-900 uppercase tracking-widest">
          <span className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-amber-600 fill-amber-600/10" /> Guaranteed 30-Day Drain Clear Quality
          </span>
          <span className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-amber-600 fill-amber-600/10" /> 100% Upfront Quotes (No Hidden Traps)
          </span>
          <span className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-amber-600 fill-amber-600/10" /> Licensed Master Electricians & Plumbers
          </span>
        </div>
      </div>

      {/* 3. Services Directory Section (Categorized & Searched) */}
      <ServicesSection />

      {/* 4. Interactive Cost Estimation Calculator (Conversion Engine) */}
      <InteractiveEstimator />

      {/* 5. Trust Showcase Section with Uploaded Signage & Team Images */}
      <AboutAndTeam />

      {/* 6. GMB Verified Reviews & Direct Owner Responses */}
      <ReviewsSection />

      {/* 7. Local Service FAQ Accordions */}
      <FAQ />

      {/* 8. Full Operational & Map Anchor Footer */}
      <Footer />

      {/* HIGH-CONVERTING MOBILE STICKY FLOATING FOOTER BANNER */}
      {showStickyCall && (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-neutral-250 py-3.5 px-4 shadow-2xl flex md:hidden justify-between items-center animate-slide-up">
          <div className="text-left">
            <span className="text-[9px] uppercase font-black text-neutral-400 block tracking-widest leading-none">
              Need Denver Dispatch?
            </span>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="inline-block w-2 h-2 bg-emerald-500 rounded-full animate-ping"></span>
              <span className="text-sm font-black font-mono text-neutral-900">{BUSINESS_INFO.phone}</span>
            </div>
          </div>
          
          <a
            href={`tel:${BUSINESS_INFO.phoneNumeric}`}
            className="bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-extrabold text-xs tracking-wider uppercase px-4 py-2.5 rounded-xl flex items-center gap-1.5 shadow-lg shadow-emerald-600/20"
          >
            <Phone className="w-3.5 h-3.5 fill-white" />
            <span>Tap to Call Dispatch</span>
          </a>
        </div>
      )}

    </div>
  );
}
