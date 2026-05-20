import React, { useState } from 'react';
import { SERVICES, BUSINESS_INFO } from '../data';
import { Service } from '../types';
import { Search, Flame, Droplet, Zap, Snowflake, CheckCircle, ArrowRight, Phone } from 'lucide-react';

export default function ServicesSection() {
  const [activeTab, setActiveTab] = useState<'all' | 'plumbing' | 'heating' | 'ac' | 'electric'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = SERVICES.filter((service) => {
    const matchesCategory = activeTab === 'all' || service.category === activeTab;
    const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          service.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="services" className="py-20 bg-white relative">
      <div className="w-full max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-xl text-left">
            <span className="text-amber-600 text-xs font-bold uppercase tracking-widest block mb-2">
              Licensed Premium Services
            </span>
            <h2 className="text-3xl md:text-5xl font-mono tracking-tight font-extrabold text-neutral-900 mb-4">
              Our Professional Repair & Install Offerings
            </h2>
            <p className="text-neutral-500 text-sm md:text-base">
              Explore our core Denver metropolitan service systems. We provide upfront, 
              flat-rate quote guides, and send master-licensed technicians directly to your property.
            </p>
          </div>

          {/* Search box overlay */}
          <div className="relative w-full md:w-80">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search services (e.g. AC, furnace)..."
              className="w-full bg-neutral-50 border border-neutral-200 rounded-2xl py-3 pl-11 pr-4 text-sm text-neutral-800 focus:outline-none focus:border-amber-500 transition-colors"
            />
            <Search className="w-4 h-4 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {/* TABS GRID FILTER */}
        <div className="flex flex-wrap gap-2.5 mb-10 pb-4 border-b border-neutral-100">
          {(['all', 'plumbing', 'heating', 'ac', 'electric'] as const).map((category) => (
            <button
              key={category}
              onClick={() => setActiveTab(category)}
              className={`py-3 px-5 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all flex items-center gap-2 ${
                activeTab === category
                  ? 'bg-amber-500 text-neutral-950 shadow-md shadow-amber-500/10'
                  : 'bg-neutral-50 border border-neutral-100 text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900'
              }`}
            >
              {category === 'all' && <span>All Services</span>}
              {category === 'plumbing' && (
                <>
                  <Droplet className="w-4.5 h-4.5 text-blue-500" />
                  <span>Plumbing</span>
                </>
              )}
              {category === 'heating' && (
                <>
                  <Flame className="w-4.5 h-4.5 text-orange-500" />
                  <span>Heating & Boilers</span>
                </>
              )}
              {category === 'ac' && (
                <>
                  <Snowflake className="w-4.5 h-4.5 text-cyan-500" />
                  <span>Air Conditioning</span>
                </>
              )}
              {category === 'electric' && (
                <>
                  <Zap className="w-4.5 h-4.5 text-yellow-500" />
                  <span>Electrical</span>
                </>
              )}
            </button>
          ))}
        </div>

        {/* SERVICES LISTING */}
        {filteredServices.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service, index) => (
              <div 
                key={service.id} 
                className="bg-white rounded-3xl border border-neutral-200/80 p-6 flex flex-col justify-between hover:shadow-lg hover:border-amber-500/35 transition-all duration-200 group relative"
              >
                {/* Category small indicator banner */}
                <div className="flex justify-between items-center mb-5">
                  <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full ${
                    service.category === 'plumbing' ? 'bg-blue-50 text-blue-600' :
                    service.category === 'heating' ? 'bg-orange-50 text-orange-600' :
                    service.category === 'ac' ? 'bg-cyan-50 text-cyan-600' : 'bg-yellow-50 text-yellow-700'
                  }`}>
                    {service.category}
                  </span>
                  
                  {service.startingPrice && (
                    <span className="text-xs text-neutral-400 font-mono font-bold">
                      Rates from <strong className="text-neutral-900 font-extrabold">{service.startingPrice}</strong>
                    </span>
                  )}
                </div>

                <div className="flex-1">
                  <h3 className="text-xl font-bold font-sans text-neutral-900 mb-2.5 group-hover:text-amber-600 transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-sm text-neutral-500 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <ul className="space-y-2 mb-6 text-xs text-neutral-600">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-neutral-50 flex items-center justify-between text-xs mt-4">
                  <a 
                    href="#estimator" 
                    className="font-bold text-amber-600 flex items-center gap-1 group-hover:underline"
                  >
                    Estimate Cost <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </a>
                  <a 
                    href={`tel:${BUSINESS_INFO.phoneNumeric}`}
                    className="font-extrabold text-neutral-800 hover:text-emerald-600 transition-colors flex items-center gap-1 bg-neutral-50 px-2.5 py-1.5 rounded-lg border border-neutral-100"
                  >
                    <Phone className="w-3.5 h-3.5 text-emerald-500 fill-emerald-500" /> Call
                  </a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-neutral-50 border border-dashed border-neutral-200 rounded-3xl">
            <span className="text-3xl">🔍</span>
            <h3 className="text-lg font-mono font-bold text-neutral-800 mt-2 mb-1">
              No matching services found
            </h3>
            <p className="text-neutral-500 text-sm max-w-sm mx-auto">
              Try adjusting your tab search query or directly speak to our Denver schedulers for immediate custom questions!
            </p>
            <a 
              href={`tel:${BUSINESS_INFO.phoneNumeric}`}
              className="inline-flex mt-4 bg-amber-500 text-neutral-950 font-bold px-4 py-2 rounded-xl text-xs uppercase cursor-pointer"
            >
              Call {BUSINESS_INFO.phone}
            </a>
          </div>
        )}

        {/* SPECIAL CLOGGED DRAIN GUARANTEE CALLOUT */}
        <div className="mt-14 bg-amber-500 text-neutral-950 p-6 md:p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg shadow-amber-500/10">
          <div className="text-left max-w-2xl">
            <span className="bg-neutral-950 text-amber-400 text-[10px] font-black tracking-widest uppercase px-2.5 py-1 rounded-full">
              Exclusive Gold Standard Guarantee
            </span>
            <h3 className="text-xl md:text-3xl font-mono font-black mt-3 mb-2">
              We Guarantee to Clear Your Clogged Drain... Or You Don't Pay a Single Dime!
            </h3>
            <p className="text-xs md:text-sm text-neutral-900 font-semibold leading-relaxed">
              Our professional hydro-jetting and snake specialists guarantee flow restoration on all accessible lines. 
              If we cannot restore functional drainage, we completely waive your entire diagnostic and labor balance.
            </p>
          </div>
          <a 
            href={`tel:${BUSINESS_INFO.phoneNumeric}`}
            className="bg-neutral-950 text-white font-extrabold py-4 px-6 rounded-2xl text-center shadow-lg hover:bg-neutral-900 shadow-neutral-950/10 shrink-0 text-sm tracking-wide uppercase transition-all flex items-center gap-2 group cursor-pointer"
          >
            <Phone className="w-4.5 h-4.5 text-amber-500 fill-amber-500 group-hover:scale-110 transition-transform" />
            <span>Schedule Drain Clear Now</span>
          </a>
        </div>

      </div>
    </section>
  );
}
