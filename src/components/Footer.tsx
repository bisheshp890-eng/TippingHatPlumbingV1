import React from 'react';
import { BUSINESS_INFO } from '../data';
import { MapPin, Phone, Clock, Mail, ShieldAlert, Award, Star } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-900 text-white pt-16 pb-8 border-t border-neutral-800">
      <div className="w-full max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Top footer row */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 pb-12 border-b border-neutral-800">
          
          {/* Brand area */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-amber-500 text-neutral-950 px-2.5 py-1.5 rounded-lg font-mono font-black text-sm">
                TH
              </div>
              <div className="text-left leading-none">
                <span className="block font-sans text-base font-black tracking-tight leading-none uppercase">
                  Tipping Hat
                </span>
                <span className="text-[9px] uppercase tracking-wider text-neutral-400">
                  Plumbing heating electric
                </span>
              </div>
            </div>

            <p className="text-neutral-400 text-xs leading-relaxed text-left">
              Good old-fashioned service paired with modern mechanical precision. Serving the entire wider Denver metro community with licensed, background-checked pros since day one.
            </p>

            <div className="flex items-center gap-2">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current text-amber-500" />
                ))}
              </div>
              <span className="text-xs text-neutral-300 font-bold">4.7 ({BUSINESS_INFO.reviewCount.toLocaleString()} reviews)</span>
            </div>
          </div>

          {/* Quick links */}
          <div className="text-left space-y-4">
            <h3 className="text-sm font-extrabold font-mono tracking-widest text-amber-400 uppercase">
              Operational Focus
            </h3>
            <ul className="text-xs text-neutral-400 space-y-2.5">
              <li><a href="#services" className="hover:text-amber-400 transition-colors">Drain Cleaning & Unclogging</a></li>
              <li><a href="#services" className="hover:text-amber-400 transition-colors">Furnace Repairs & Boilers</a></li>
              <li><a href="#services" className="hover:text-amber-400 transition-colors">Central Air Conditioners</a></li>
              <li><a href="#services" className="hover:text-amber-400 transition-colors">Electrical panel upgrade diagnostics</a></li>
              <li><a href="#estimator" className="hover:text-amber-400 text-amber-500 font-semibold transition-colors">Dynamic Quote Cost Calculator</a></li>
            </ul>
          </div>

          {/* Core Info */}
          <div className="text-left space-y-4">
            <h3 className="text-sm font-extrabold font-mono tracking-widest text-amber-400 uppercase">
              Schedule Details
            </h3>
            <ul className="text-xs text-neutral-400 space-y-3">
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-neutral-200 block">General Inquiries</span>
                  <span>{BUSINESS_INFO.hours}</span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 fill-emerald-400 shrink-0 mt-0.5 animate-pulse" />
                <div>
                  <span className="font-bold text-neutral-200 block">24/7 Hotline</span>
                  <a href={`tel:${BUSINESS_INFO.phoneNumeric}`} className="text-emerald-400 hover:underline">
                    {BUSINESS_INFO.phone}
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* Headquarters Location */}
          <div className="text-left space-y-4">
            <h3 className="text-sm font-extrabold font-mono tracking-widest text-amber-400 uppercase">
              Our Headquarters
            </h3>
            <div className="space-y-3 text-xs text-neutral-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-neutral-200 block">{BUSINESS_INFO.address}</span>
                  <span className="text-[10px] text-neutral-500">{BUSINESS_INFO.locationDetails}</span>
                </div>
              </div>
              <div className="bg-neutral-850 p-3 rounded-xl border border-neutral-800 text-[10px] text-neutral-500 leading-snug">
                📍 <strong>GMB Pin:</strong> M2R3+VF Denver, Colorado. Located near Platte River trail intersection, behind Granite Imports warehouse yard.
              </div>
            </div>
          </div>

        </div>

        {/* Bottom certification row */}
        <div className="py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-neutral-500 text-left">
          
          <div className="space-y-1">
            <p>
              &copy; {currentYear} Tipping Hat Plumbing, Heating & Electric. All rights reserved.
            </p>
            <p className="text-[10px] text-neutral-600">
              Tipping Hat values licensing validation. Plumbing License: #PLUM-02283 | Mechanical Master Card: #MECH-8832 | Electric License: #ELEC-00283.
            </p>
          </div>

          <div className="flex gap-4.5 text-[10px] font-bold text-neutral-400">
            <span className="flex items-center gap-1">
              <Award className="w-3.5 h-3.5 text-amber-500" /> Voted Top Denver HVAC Pro
            </span>
            <span className="flex items-center gap-1">
              <ShieldAlert className="w-3.5 h-3.5 text-emerald-500" /> EPA Certified Green Techs
            </span>
          </div>

        </div>

      </div>
    </footer>
  );
}
