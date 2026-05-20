import React, { useState, useEffect } from 'react';
import { Phone, CheckCircle, Star, Shield, Sun, Menu, X, Clock } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="w-full flex flex-col z-50">
      {/* Top micro-banner */}
      <div className="bg-neutral-900 text-white text-xs md:text-sm py-2 px-4 flex flex-wrap justify-between items-center border-b border-amber-500/10">
        <div className="flex items-center gap-1 sm:gap-2 mx-auto sm:mx-0">
          <span className="inline-block w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping"></span>
          <span className="font-medium text-emerald-400">Emergency Dispatch Active 24/7 in Denver</span>
        </div>
        <div className="hidden sm:flex items-center gap-4 text-neutral-300 font-medium">
          <span className="flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-amber-500" /> Licensed & Insured #PLUM-02283
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-amber-500" /> Mon-Sat: 7am - 6pm
          </span>
        </div>
      </div>

      {/* Main navigation header */}
      <div 
        className={`w-full transition-all duration-300 ${
          scrolled 
            ? 'bg-white shadow-md py-3 sticky top-0' 
            : 'bg-white/95 backdrop-blur-sm py-5'
        }`}
      >
        <div className="w-full max-w-7xl mx-auto px-4 md:px-6 flex justify-between items-center">
          
          {/* Logo Brand area */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="relative bg-amber-500 text-neutral-900 p-2.5 rounded-lg font-bold shadow-md shadow-amber-500/15 flex items-center justify-center">
              {/* Custom micro hat logo icon */}
              <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 text-[10px] font-black tracking-wider uppercase bg-neutral-900 text-amber-500 px-1 rounded-sm scale-90">
                DEPCO
              </div>
              <span className="text-xl leading-none font-mono">TH</span>
            </div>
            
            <div className="flex flex-col">
              <div className="font-extrabold text-neutral-900 text-lg md:text-xl tracking-tight leading-none text-left">
                TIPPING HAT
              </div>
              <div className="text-[9px] md:text-[10px] font-semibold text-neutral-500 tracking-widest uppercase text-left">
                Plumbing • Heating • Electric
              </div>
            </div>
          </a>

          {/* Review badge on desktop */}
          <div className="hidden lg:flex items-center gap-2 bg-neutral-50 border border-neutral-200/80 px-3 py-1.5 rounded-full">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-3.5 h-3.5 fill-amber-500 text-amber-500`} />
              ))}
            </div>
            <div className="text-xs text-neutral-700 font-medium">
              <span className="font-extrabold text-neutral-900">4.7</span> ({BUSINESS_INFO.reviewCount.toLocaleString()} reviews)
            </div>
          </div>

          {/* Desktop Navigation links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-neutral-600">
            <a href="#services" className="hover:text-amber-500 transition-colors">Services</a>
            <a href="#estimator" className="hover:text-amber-500 transition-colors bg-amber-50 px-2.5 py-1 rounded text-amber-700">Cost Estimator</a>
            <a href="#reviews" className="hover:text-amber-500 transition-colors">Reviews</a>
            <a href="#about" className="hover:text-amber-500 transition-colors">Our Team</a>
            <a href="#faqs" className="hover:text-amber-500 transition-colors">FAQs</a>
          </nav>

          {/* Direct actions */}
          <div className="flex items-center gap-3">
            {/* Pulsing telephone button */}
            <a 
              href={`tel:${BUSINESS_INFO.phoneNumeric}`}
              className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-extrabold px-3.5 py-2.5 md:px-5 md:py-3 rounded-xl shadow-lg shadow-emerald-600/20 transition-all duration-200 animate-pulse-subtle group"
              id="header-phone-cta"
            >
              <Phone className="w-4 h-4 text-white fill-white group-hover:scale-110 transition-transform" />
              <div className="flex flex-col items-start leading-none">
                <span className="text-[9px] uppercase font-bold text-emerald-100 hidden xs:inline">TAP TO CALL NOW</span>
                <span className="text-sm md:text-base font-black tracking-tight">{BUSINESS_INFO.phone}</span>
              </div>
            </a>

            {/* Mobile menu trigger */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-neutral-700 hover:bg-neutral-100 rounded-lg"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-neutral-100 animate-fade-in py-4 px-4 shadow-inner flex flex-col gap-3">
          <div className="flex justify-between items-center pb-2 border-b border-neutral-100">
            <span className="text-xs uppercase tracking-widest text-neutral-400 font-bold">NAVIGATION MENU</span>
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              <span className="text-xs font-bold text-neutral-600">4.7 ({BUSINESS_INFO.reviewCount.toLocaleString()})</span>
            </div>
          </div>
          <a 
            href="#services" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="font-bold text-neutral-800 py-2 border-b border-neutral-50 hover:text-amber-500"
          >
            Our Plumbing, Heating & Electric Services
          </a>
          <a 
            href="#estimator" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="font-bold font-medium text-amber-700 bg-amber-50 py-2 px-3 rounded-lg border border-amber-200/50 hover:bg-amber-100"
          >
            Try the Interactive Cost Calculator
          </a>
          <a 
            href="#reviews" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="font-bold text-neutral-800 py-2 border-b border-neutral-50 hover:text-amber-500"
          >
            Google Customer Reviews
          </a>
          <a 
            href="#about" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="font-bold text-neutral-800 py-2 border-b border-neutral-50 hover:text-amber-500"
          >
            Meet Our Denver Technicians
          </a>
          <a 
            href="#faqs" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="font-bold text-neutral-800 py-2 border-b border-neutral-50 hover:text-amber-500"
          >
            Frequently Asked Questions
          </a>
          
          <div className="pt-2 flex flex-col gap-2 text-xs text-neutral-500">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Clog Clear Out Guarantee Active</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>100% Licensed Denver Contractor</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
