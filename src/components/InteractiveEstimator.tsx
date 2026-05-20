import React, { useState } from 'react';
import { QuoteRequest } from '../types';
import { ESTIMATE_OPTIONS, BUSINESS_INFO } from '../data';
import { Calculator, ClipboardCheck, ArrowRight, PhoneCall, Sparkles, CheckCircle2 } from 'lucide-react';

export default function InteractiveEstimator() {
  // Service selection state
  const [selectedServiceIndex, setSelectedServiceIndex] = useState(0);
  const [homeSize, setHomeSize] = useState<'small' | 'medium' | 'large'>('medium');
  const [timelineIndex, setTimelineIndex] = useState(0);
  
  // Lead info
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [zip, setZip] = useState('');
  const [message, setMessage] = useState('');
  
  // Submit state
  const [submitted, setSubmitted] = useState(false);
  const [customerRequests, setCustomerRequests] = useState<QuoteRequest[]>(() => {
    const saved = localStorage.getItem('tippinghat_quotes');
    return saved ? JSON.parse(saved) : [];
  });

  const selectedService = ESTIMATE_OPTIONS.services[selectedServiceIndex];
  const timelineFactor = ESTIMATE_OPTIONS.complexityFactors[timelineIndex];

  // Helper calculation
  const getCalculatedPrice = () => {
    let base = selectedService.basePrice;
    
    // Home size multiplier
    let sizeMultiplier = 1.0;
    if (homeSize === 'small') sizeMultiplier = 0.85;
    if (homeSize === 'large') sizeMultiplier = 1.3;

    const finalBase = base * sizeMultiplier * timelineFactor.multiplier;
    const minPrice = Math.round(finalBase * 0.9);
    const maxPrice = Math.round(finalBase * 1.15);

    return { minPrice, maxPrice };
  };

  const { minPrice, maxPrice } = getCalculatedPrice();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !zip) {
      alert('Please fill out all required fields to secure your estimate price quote!');
      return;
    }

    const newRequest: QuoteRequest = {
      serviceType: selectedService.name,
      urgency: timelineFactor.label,
      name,
      phone,
      email: '',
      zipCode: zip,
      message: message || `Estimated rate quote: $${minPrice}-$${maxPrice}`,
    };

    const updated = [newRequest, ...customerRequests];
    setCustomerRequests(updated);
    localStorage.setItem('tippinghat_quotes', JSON.stringify(updated));
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setName('');
    setPhone('');
    setZip('');
    setMessage('');
  };

  return (
    <section id="estimator" className="py-20 bg-neutral-900 text-white relative overflow-hidden">
      {/* Visual background accents */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

      <div className="w-full max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 text-amber-400 border border-amber-500/20 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <Calculator className="w-4.5 h-4.5" /> 100% Free Smart Estimate Engine
          </div>
          <h2 className="text-3xl md:text-5xl font-mono tracking-tight font-extrabold mb-4">
            Calculate Your Service Cost In Seconds
          </h2>
          <p className="text-neutral-400 text-base md:text-lg">
            No pressure sales or mystery pricing. Pick your issue and get a transparent, 
            fair-rate estimate mapped to Denver local labor and parts standards immediately.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-stretch">
          
          {/* STEPPER CALCULATOR (LEFT SIDE) */}
          <div className="lg:col-span-7 bg-neutral-800/60 border border-neutral-700/60 p-6 md:p-8 rounded-3xl flex flex-col justify-between">
            <div>
              <div className="mb-6 pb-4 border-b border-neutral-700/60 flex justify-between items-center">
                <span className="text-xs uppercase tracking-wider font-extrabold text-amber-500">Calculator Settings</span>
                <span className="text-xs text-neutral-400 font-mono">Formula Version 4.8</span>
              </div>

              {/* SERVICE SELECTED */}
              <div className="mb-6">
                <label className="block text-sm font-bold text-neutral-300 mb-3">
                  1. Which service do you need help with?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {ESTIMATE_OPTIONS.services.map((service, index) => (
                    <button
                      key={service.name}
                      type="button"
                      onClick={() => setSelectedServiceIndex(index)}
                      className={`text-left p-3.5 rounded-xl border text-sm font-semibold transition-all duration-150 flex items-center justify-between ${
                        selectedServiceIndex === index
                          ? 'bg-amber-500 text-neutral-900 border-amber-500 shadow-md shadow-amber-500/10'
                          : 'bg-neutral-800 border-neutral-700 text-neutral-300 hover:bg-neutral-700 hover:border-neutral-600'
                      }`}
                    >
                      <span className="truncate">{service.name}</span>
                      <span className={`text-xs ml-2 font-mono px-1.5 py-0.5 rounded ${
                        selectedServiceIndex === index ? 'bg-neutral-900 text-amber-500' : 'bg-neutral-900 text-neutral-400'
                      }`}>
                        Est. Base: ${service.basePrice}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* HOME SIZE SELECTOR */}
              <div className="mb-6">
                <label className="block text-sm font-bold text-neutral-300 mb-3">
                  2. Select your property dimension or relative complexity
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {(['small', 'medium', 'large'] as const).map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setHomeSize(size)}
                      className={`py-3 px-4 rounded-xl border text-xs uppercase font-extrabold tracking-wider transition-all ${
                        homeSize === size
                          ? 'bg-amber-500/15 border-amber-500 text-amber-400 font-black'
                          : 'bg-neutral-800 border-neutral-700 text-neutral-400 hover:border-neutral-600'
                      }`}
                    >
                      {size === 'small' && 'Small Home/Apt'}
                      {size === 'medium' && 'Medium Home'}
                      {size === 'large' && 'Large & Complex'}
                    </button>
                  ))}
                </div>
              </div>

              {/* TIMELINE OPTION */}
              <div className="mb-6">
                <label className="block text-sm font-bold text-neutral-300 mb-3">
                  3. Dispatch Urgency / Timing Priority
                </label>
                <div className="space-y-2">
                  {ESTIMATE_OPTIONS.complexityFactors.map((factor, idx) => (
                    <button
                      key={factor.label}
                      type="button"
                      onClick={() => setTimelineIndex(idx)}
                      className={`w-full text-left p-3.5 rounded-xl border text-sm flex items-center justify-between transition-all ${
                        timelineIndex === idx
                          ? 'bg-amber-500/15 border-amber-500 text-amber-400 font-bold'
                          : 'bg-neutral-800 border-neutral-700 text-neutral-400 hover:border-neutral-600'
                      }`}
                    >
                      <span>{factor.label}</span>
                      <span className="font-mono text-xs text-neutral-500">
                        {factor.multiplier === 1.0 ? 'Standard Billing' : `+${Math.round((factor.multiplier - 1) * 100)}% Dispatch Fee`}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Price guarantee badge inside calculator */}
            <div className="bg-neutral-900/60 rounded-xl p-4 border border-neutral-700/60 text-xs text-neutral-400 flex items-start gap-3 mt-4">
              <span className="text-xl">👒</span>
              <div>
                <span className="text-neutral-200 font-bold block mb-0.5">Tipping Hat Guarantee Active:</span>
                If we clear your drain and it clogs right back within 30 days, we come back and clear it free of charge. No diagnostics, no catch.
              </div>
            </div>
          </div>

          {/* DYNAMIC ESTIMATE & CONVERSION SUBMIT FORM (RIGHT SIDE) */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-neutral-800 border-2 border-amber-500 p-6 md:p-8 rounded-3xl relative shadow-xl shadow-amber-500/5">
            <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-amber-500 text-neutral-900 text-xs font-black px-4.5 py-1 rounded-full uppercase tracking-widest shadow">
              Locked Pricing Offer
            </span>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="flex flex-col justify-between h-full">
                
                <div className="text-center py-4">
                  <span className="text-xs font-black uppercase tracking-wider text-amber-500">Denver Area Estimated Rate</span>
                  <div className="text-4xl md:text-5xl font-mono font-black text-white my-3 tracking-tighter">
                    ${minPrice} - ${maxPrice}
                  </div>
                  <p className="text-xs text-neutral-400">
                    Includes initial equipment dispatch, licensing fees, and full labor diagnostics. Range locked for next 48 hours.
                  </p>
                </div>

                <div className="my-6 border-t border-b border-neutral-700/60 py-6 space-y-4">
                  <h3 className="text-sm font-bold text-neutral-300 uppercase tracking-widest mb-1">
                    🔒 Lock In This Estimate Rate
                  </h3>
                  
                  <div>
                    <label className="text-left block text-xs font-bold text-neutral-400 mb-1.5">
                      Your Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Barbara Flores"
                      className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="text-left block text-xs font-bold text-neutral-400 mb-1.5">
                      Primary Phone Number <span className="text-red-500">*</span>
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

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-left block text-xs font-bold text-neutral-400 mb-1.5">
                        Denver Metro Zip Code <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={zip}
                        onChange={(e) => setZip(e.target.value)}
                        placeholder="e.g. 80223"
                        className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500 transition-colors placeholder:text-neutral-700"
                      />
                    </div>
                    <div>
                      <label className="text-left block text-xs font-bold text-neutral-400 mb-1.5">
                        Preferred Date
                      </label>
                      <select className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3 py-3 text-sm text-neutral-400 focus:outline-none focus:border-amber-500 transition-colors">
                        <option>As soon as possible</option>
                        <option>Next few days</option>
                        <option>Flexible / Weekend</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="space-y-3.5">
                  <button
                    type="submit"
                    className="w-full bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-neutral-950 font-black py-4.5 px-6 rounded-2xl shadow-xl shadow-amber-500/20 transition-all duration-150 flex items-center justify-center gap-2 group text-base uppercase tracking-wider"
                  >
                    <ClipboardCheck className="w-5 h-5 text-neutral-950" />
                    <span>Secure Pricing & Book Dispatch</span>
                    <ArrowRight className="w-4 h-4 text-neutral-950 group-hover:translate-x-1.5 transition-transform" />
                  </button>

                  <a
                    href={`tel:${BUSINESS_INFO.phoneNumeric}`}
                    className="w-full bg-neutral-900 hover:bg-neutral-800 py-3.5 rounded-xl text-center text-xs font-bold flex items-center justify-center gap-2 text-neutral-300 hover:text-white transition-all border border-neutral-700"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400" />
                    <span>Prefer Quick Call? Speak to Scheduler: <strong>{BUSINESS_INFO.phone}</strong></span>
                  </a>
                </div>

              </form>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center py-10 animate-fade-in">
                <div className="w-16 h-16 bg-emerald-500/10 text-emerald-400 border-2 border-emerald-500 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-9 h-9 text-emerald-400" />
                </div>
                <h3 className="text-2xl font-mono font-black text-white mb-2 uppercase tracking-wide">
                  Estimate Guaranteed!
                </h3>
                <p className="text-amber-400 font-bold mb-4 text-sm sm:text-base">
                  Rate quote of ${minPrice} - ${maxPrice} has been locked!
                </p>
                <div className="bg-neutral-900 p-4.5 rounded-2xl border border-neutral-700/60 max-w-sm mb-6 text-xs text-neutral-400 leading-relaxed text-left">
                  <strong className="text-neutral-200 block mb-1">What happens next?</strong>
                  <ul className="list-disc pl-4 space-y-1">
                    <li>We will call you at <span className="text-amber-400 font-bold">{phone}</span> in 10-15 minutes or less.</li>
                    <li>One of our licensed plumbers or techs will verify details and schedule free on-site inspections.</li>
                    <li>No dispatch fees or emergency charges will be applied.</li>
                  </ul>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5 w-full">
                  <button
                    onClick={handleReset}
                    className="flex-1 bg-neutral-700 hover:bg-neutral-600 text-white font-bold py-3 px-5 rounded-xl text-xs transition-colors"
                  >
                    Calculate Another Service
                  </button>
                  <a
                    href={`tel:${BUSINESS_INFO.phoneNumeric}`}
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3 px-5 rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/10"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>Call Dispatch Live Now</span>
                  </a>
                </div>
              </div>
            )}
          </div>

        </div>

        {/* RECENT REQUESTS LOG (PERSISTED IN LOCAL STORAGE UI SHOWING REAL SYSTEM ACTIONS) */}
        {customerRequests.length > 0 && (
          <div className="mt-14 bg-neutral-800/35 border border-neutral-700/40 p-5 rounded-2xl">
            <h4 className="text-xs uppercase font-extrabold tracking-widest text-neutral-400 mb-3 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse"></span>
              Your Active Estimate Submissions ({customerRequests.length})
            </h4>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
              {customerRequests.slice(0, 3).map((req, i) => (
                <div key={i} className="bg-neutral-900 border border-neutral-800 p-3 rounded-xl text-xs flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-bold text-neutral-200">{req.serviceType}</span>
                      <span className="bg-emerald-950 text-emerald-400 font-bold text-[9px] px-1.5 py-0.5 rounded uppercase">
                        Active Priority
                      </span>
                    </div>
                    <p className="text-neutral-500 text-[11px] truncate">{req.message}</p>
                  </div>
                  <div className="pt-2 border-t border-neutral-800 mt-2 flex justify-between text-neutral-600 text-[10px]">
                    <span>Name: {req.name}</span>
                    <span>Zip: {req.zipCode}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
