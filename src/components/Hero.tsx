import React, { useState } from 'react';
import { BUSINESS_INFO } from '../data';
import { QuoteRequest } from '../types';
import { Phone, CheckCircle2, Star, Keyboard, ShieldCheck, ArrowRight, Zap, Sparkles } from 'lucide-react';

export default function Hero() {
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [zip, setZip] = useState('');
  const [sent, setSent] = useState(false);

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || !name) {
      alert('Please fill out your name and phone number so we can register your callback!');
      return;
    }

    const newRequest: QuoteRequest = {
      serviceType: 'Quick Callback Request',
      urgency: 'Emergency / Fast Timeline',
      name,
      phone,
      email: '',
      zipCode: zip || '80223',
      message: 'Urgent Denver dispatcher direct SOS callback request.',
    };

    const saved = localStorage.getItem('tippinghat_quotes');
    const existing: QuoteRequest[] = saved ? JSON.parse(saved) : [];
    localStorage.setItem('tippinghat_quotes', JSON.stringify([newRequest, ...existing]));
    
    setSent(true);
  };

  return (
    <section className="relative bg-neutral-900 border-b border-neutral-800 text-white overflow-hidden py-16 md:py-24">
      
      {/* Visual glowing absolute overlays */}
      <div className="absolute top-0 right-0 w-120 h-120 bg-amber-500/10 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>

      <div className="w-full max-w-7xl mx-auto px-4 md:px-6 relative z-10 grid lg:grid-cols-12 gap-12 items-center">
        
        {/* LEFT COMPONENT: CORE CONVERSION CONTENT */}
        <div className="lg:col-span-7 text-left space-y-6">
          
          {/* Trust Ratings Badge */}
          <div className="inline-flex items-center gap-2 bg-neutral-800/80 border border-neutral-700/80 px-4 py-2 rounded-full shadow-lg">
            <div className="flex text-amber-500 gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
            <span className="text-xs font-bold text-neutral-200">
              <strong className="text-white font-black">4.7</strong> / 5.0 Rating based on{' '}
              <span className="text-amber-400 font-extrabold">{BUSINESS_INFO.reviewCount.toLocaleString()}</span> Google Reviews
            </span>
          </div>

          <div className="space-y-3">
            <span className="text-amber-400 font-mono text-xs font-black tracking-widest uppercase block">
              🧢 Good Old-Fashioned Service & Integrity
            </span>
            
            <h1 className="text-4xl md:text-6xl font-mono tracking-tight font-extrabold leading-tight">
              Denver's Honest <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500">
                Plumbers & HVAC Experts
              </span>
            </h1>
          </div>

          <p className="text-neutral-300 text-base md:text-lg max-w-xl leading-relaxed">
            Struggling with a backed-up sewer line, freezing heating system, or unsafe electrical panel? 
            Tipping Hat guarantees upfront price quotes and certified master craftsmanship.
          </p>

          {/* Guarantee Highlights block */}
          <div className="bg-neutral-850/80 border border-neutral-700/60 p-5 rounded-2xl relative overflow-hidden max-w-2xl">
            <div className="absolute top-0 right-0 h-full w-2 bg-gradient-to-b from-amber-400 to-amber-600"></div>
            <span className="text-[10px] font-black tracking-widest uppercase text-amber-500 block mb-1">
              ⭐ TIPPING HAT IRONCLAD DRAIN CONTRACT
            </span>
            <p className="text-sm font-bold text-white mb-0.5">
              "We guarantee to clear your clogged drain... or you don't pay a single dime!"
            </p>
            <p className="text-xs text-neutral-400 leading-snug">
              If our plumbing experts dispatch and fail to restore full mechanical flow, your entire service invoice is 100% free of charge.
            </p>
          </div>

          {/* Core Trust Checkpoints */}
          <div className="grid grid-cols-2 gap-3 max-w-xl pt-2 text-xs md:text-sm text-neutral-300">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4.5 h-4.5 text-emerald-400 shrink-0" />
              <span>100% Licensed (License #PLUM-02283)</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4.5 h-4.5 text-emerald-400 shrink-0" />
              <span>24/7 Home Emergency Dispatch</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4.5 h-4.5 text-emerald-400 shrink-0" />
              <span>Master Electricians & NATE HVAC</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4.5 h-4.5 text-emerald-400 shrink-0" />
              <span>No-Pressure Diagnostic Approval</span>
            </div>
          </div>

          {/* Live dispatcher trigger */}
          <div className="pt-4 flex flex-wrap gap-4 items-center">
            <a
              href={`tel:${BUSINESS_INFO.phoneNumeric}`}
              className="bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-extrabold px-6 py-4 rounded-2xl text-base md:text-lg shadow-xl shadow-emerald-600/25 flex items-center gap-2 animate-pulse-subtle cursor-pointer"
            >
              <Phone className="w-5 h-5 fill-white" />
              <span>TAP TO CALL: {BUSINESS_INFO.phone}</span>
            </a>
            
            <a
              href="#estimator"
              className="text-neutral-300 hover:text-white font-extrabold text-sm border border-neutral-700/80 hover:border-neutral-600 px-5 py-4 rounded-2xl transition-all uppercase tracking-wider"
            >
              Or Calculate Costs First &rarr;
            </a>
          </div>

        </div>

        {/* RIGHT COMPONENT: CONVERSION MINI BOOKING BOX */}
        <div className="lg:col-span-5 bg-neutral-850 border border-neutral-700/60 p-6 md:p-8 rounded-3xl relative">
          
          <div className="absolute top-3 right-3 flex items-center gap-1 bg-amber-500/10 text-amber-400 text-[10px] font-black px-2 py-0.5 rounded uppercase">
            <Zap className="w-3 h-3 text-amber-400 fill-amber-400" /> Dispatcher Active
          </div>

          {!sent ? (
            <form onSubmit={handleQuickSubmit} className="text-left space-y-4">
              <div className="mb-4">
                <h3 className="text-xl font-mono font-black text-white">
                  90-Second SOS Dispatch Request
                </h3>
                <p className="text-xs text-neutral-400 mt-1 leading-snug">
                  Describe your emergency. Our dispatch agents will call you back in 10-15 minutes or less to confirm dates.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-400 mb-1.5 uppercase tracking-wide">
                  Your Full Name <span className="text-amber-500 font-bold">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Liza Fryberger"
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-400 mb-1.5 uppercase tracking-wide">
                  Your Phone Number <span className="text-amber-500 font-bold">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. (303) 222-4289"
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-400 mb-1.5 uppercase tracking-wide">
                  Denver Zip Code (Optional)
                </label>
                <input
                  type="text"
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                  placeholder="e.g. 80223"
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-neutral-950 font-black py-4 px-5 rounded-2xl shadow-xl shadow-amber-500/10 transition-all duration-150 flex items-center justify-center gap-1.5 uppercase tracking-widest text-xs"
                >
                  <span>Request Instant Callback</span>
                  <ArrowRight className="w-4 h-4 text-neutral-950" />
                </button>
              </div>

              <p className="text-[10px] text-neutral-500 text-center">
                🔒 Your coordinates are safe. No robo-marketing spam. Only real Denver mechanical schedulers.
              </p>

            </form>
          ) : (
            <div className="text-center py-10 space-y-4 animate-fade-in">
              <div className="w-14 h-14 bg-emerald-500/15 border-2 border-emerald-500 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-mono font-black text-white uppercase tracking-wider">
                Callback Queued!
              </h3>
              <p className="text-sm text-neutral-300 leading-relaxed max-w-xs mx-auto">
                Thank you <strong className="text-amber-400 font-bold">{name}</strong>. Our dispatcher has prioritized your number:
              </p>
              <div className="bg-neutral-900 border border-neutral-800 p-3 rounded-xl max-w-xs mx-auto">
                <span className="font-mono text-base font-bold text-white">{phone}</span>
              </div>
              <p className="text-xs text-neutral-400 max-w-xs mx-auto leading-normal">
                An emergency scheduler will dial your phone within <strong>10 to 15 minutes</strong> or less. Stand by!
              </p>
              
              <div className="pt-4 flex gap-2">
                <button
                  onClick={() => setSent(false)}
                  className="flex-1 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 py-2.5 rounded-lg text-xs font-bold transition-all"
                >
                  Submit Another SOS
                </button>
                <a
                  href={`tel:${BUSINESS_INFO.phoneNumeric}`}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 rounded-lg text-xs font-extrabold flex items-center justify-center gap-1 shadow"
                >
                  <Phone className="w-3.5 h-3.5" /> Call Dispatch
                </a>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
