import React from 'react';
import { Award, ShieldAlert, HeartHandshake, Smile, CheckCircle, Navigation } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

const wavingDriverImg = 'https://www.tippinghat.com/wp-content/uploads/2026/04/hero-home-e1778859102579.webp';
const storefrontSignImg = 'https://www.tippinghat.com/wp-content/uploads/2026/04/hero-about.webp';
const friendlyTechsImg = 'https://www.tippinghat.com/wp-content/uploads/2026/04/th-why.jpg';

export default function AboutAndTeam() {
  return (
    <section id="about" className="py-20 bg-neutral-50 relative overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Visual Badge Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 bg-amber-500/10 text-amber-700 border border-amber-500/20 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <HeartHandshake className="w-4 h-4 text-amber-600" /> A Real Denver Local Team
          </span>
          <h2 className="text-3xl md:text-5xl font-mono tracking-tight font-extrabold text-neutral-900 mb-4">
            Good Old-Fashioned Service & Transparency
          </h2>
          <p className="text-neutral-600 text-base md:text-lg">
            Unlike national corporate conglomerates, Tipping Hat Plumbing, Heating & Electric is rooted right here in Denver. 
            We dispatch only background-checked, polite, and clean pros. What you see is exactly what you get.
          </p>
        </div>

        {/* IMAGE TRUST GRID */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          
          {/* Card 1: Waving Driver */}
          <div className="bg-white rounded-3xl border border-neutral-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
            <div className="relative overflow-hidden aspect-4/3">
              <img 
                src={wavingDriverImg} 
                alt="Smiling dispatcher waving from truck" 
                className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
              <span className="absolute top-3 left-3 bg-neutral-900/90 text-amber-400 text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-widest backdrop-blur-xs">
                Denver Dispatch Active
              </span>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2 mb-2">
                <Smile className="w-5 h-5 text-amber-500 fill-amber-500/10" />
                <h3 className="text-lg font-bold text-neutral-900">Always Polite & Professional</h3>
              </div>
              <p className="text-sm text-neutral-600 leading-relaxed">
                We believe home service doesn't have to be stressful. Our crew arrives on time, wear protective shoe covers, 
                and treats your home with the absolute highest respect.
              </p>
            </div>
          </div>

          {/* Card 2: Storefront Sign */}
          <div className="bg-white rounded-3xl border border-neutral-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow group md:scale-105 relative z-10 border-amber-500/50 shadow-lg shadow-amber-500/5">
            <span className="absolute top-4 right-4 bg-amber-500 text-neutral-900 text-[9px] font-black px-2 py-0.5 rounded uppercase tracking-wider">
              Storefront Base
            </span>
            <div className="relative overflow-hidden aspect-4/3">
              <img 
                src={storefrontSignImg} 
                alt="Tipping Hat Storefront Sign" 
                className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2 mb-2">
                <Award className="w-5 h-5 text-amber-500" />
                <h3 className="text-lg font-bold text-neutral-900">Established Local Storefront</h3>
              </div>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Conveniently located at <span className="underline font-semibold text-neutral-800">1395 S Platte River Dr</span> behind Granite Imports. 
                We are a real physical community partner, not an online-only subcontractor operation.
              </p>
            </div>
          </div>

          {/* Card 3: Friendly Techs */}
          <div className="bg-white rounded-3xl border border-neutral-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
            <div className="relative overflow-hidden aspect-4/3">
              <img 
                src={friendlyTechsImg} 
                alt="Smiling technicians standing" 
                className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
              <span className="absolute top-3 left-3 bg-neutral-900/90 text-amber-400 text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-widest backdrop-blur-xs">
                Licensed Specialists
              </span>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="w-5 h-5 text-emerald-500" />
                <h3 className="text-lg font-bold text-neutral-900">Explanation First, No Pressure</h3>
              </div>
              <p className="text-sm text-neutral-600 leading-relaxed">
                As Barbara Flores noted, our technicians Josh, Corbin, and team explain what is happening before 
                beginning work. You approve all prices upfront, with zero aggressive sales pitches.
              </p>
            </div>
          </div>

        </div>

        {/* MISSION STATEMENTS & BRAND TRUST */}
        <div className="bg-neutral-900 text-white rounded-3xl p-8 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3"></div>
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <span className="text-amber-400 text-xs font-bold uppercase tracking-widest block mb-2">Our Core Promise</span>
              <h3 className="text-2xl md:text-3xl font-mono font-black mb-4">
                We Guarantee Clear Drains... Or You Do Not Pay A Single Cent!
              </h3>
              <p className="text-neutral-300 text-sm leading-relaxed mb-6">
                Most home service companies charge $150–$300 visual inspection diagnostic fees whether they clear your system clog or not. 
                At Tipping Hat, we stand behind our craft. If we come out and are unable to restore functional flow to your primary drain, 
                your service fee is completely waived. Pure and simple.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full shrink-0"></span>
                  <span className="text-xs text-neutral-200 font-semibold font-mono">100% Licensed Labor</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full shrink-0"></span>
                  <span className="text-xs text-neutral-200 font-semibold font-mono">No Hidden Diagnostic Surcharges</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full shrink-0"></span>
                  <span className="text-xs text-neutral-200 font-semibold font-mono">Same-Day Urgent Dispatch</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full shrink-0"></span>
                  <span className="text-xs text-neutral-200 font-semibold font-mono">Upfront Flat-Rate Estimates</span>
                </div>
              </div>
            </div>

            <div className="bg-neutral-800 border border-neutral-700/60 p-6 rounded-2xl">
              <h4 className="font-mono text-base font-bold text-amber-400 mb-3 flex items-center gap-2">
                <Navigation className="w-4 h-4 text-amber-500 fill-amber-500/10" /> Denver Headquarters Location
              </h4>
              <p className="text-xs text-neutral-300 leading-relaxed mb-4">
                We serve the entire Denver Metropolitan area, including Cherry Creek, Lakewood, Aurora, Centennial, Littleton, Highlands Ranch, and Thornton.
              </p>
              
              <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4 space-y-3.5 text-xs text-neutral-400">
                <div className="flex justify-between border-b border-neutral-800 pb-2">
                  <span className="font-bold text-neutral-300">Address</span>
                  <span className="text-neutral-200 text-right">{BUSINESS_INFO.address}</span>
                </div>
                <div className="flex justify-between border-b border-neutral-800 pb-2">
                  <span className="font-bold text-neutral-300">Neighborhood</span>
                  <span className="text-neutral-200">{BUSINESS_INFO.locationDetails}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold text-neutral-300">Main Phone Line</span>
                  <a href={`tel:${BUSINESS_INFO.phoneNumeric}`} className="text-emerald-400 font-bold underline hover:text-emerald-300">
                    {BUSINESS_INFO.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
