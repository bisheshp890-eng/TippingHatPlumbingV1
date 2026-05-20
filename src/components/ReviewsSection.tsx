import React, { useState } from 'react';
import { REVIEWS, BUSINESS_INFO } from '../data';
import { Review } from '../types';
import { Star, MessageSquareCode, BadgeCheck, CheckCircle2 } from 'lucide-react';

export default function ReviewsSection() {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  // Extract all unique tags
  const allTags = Array.from(
    new Set(REVIEWS.flatMap((rev) => rev.tags || []))
  );

  const filteredReviews = selectedTag 
    ? REVIEWS.filter((rev) => rev.tags?.includes(selectedTag))
    : REVIEWS;

  return (
    <section id="reviews" className="py-20 bg-neutral-50 border-t border-b border-neutral-250/20">
      <div className="w-full max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Review summary cards header */}
        <div className="grid lg:grid-cols-12 gap-10 items-center mb-16">
          
          <div className="lg:col-span-5 text-left">
            <span className="text-amber-600 text-xs font-bold uppercase tracking-widest block mb-2">
              Verified GMB Customer Feedback
            </span>
            <h2 className="text-3xl md:text-5xl font-mono tracking-tight font-extrabold text-neutral-900 mb-4">
              Real Denver Homeowner Reviews
            </h2>
            <p className="text-neutral-500 text-sm md:text-base mb-6 leading-relaxed">
              We strive to balance absolute premium quality, speed, and real-time communication. Read unfiltered 
              reviews from our actual clients who hired us for heating system replacements, main sewer line repairs, 
              and electrical troubleshooting.
            </p>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedTag(null)}
                className={`py-2 px-4 rounded-xl text-xs font-bold transition-all ${
                  selectedTag === null
                    ? 'bg-amber-500 text-neutral-950 font-black'
                    : 'bg-white border border-neutral-200 text-neutral-600 hover:bg-neutral-100'
                }`}
              >
                All Reviews
              </button>
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className={`py-2 px-4 rounded-xl text-xs font-bold transition-all ${
                    selectedTag === tag
                      ? 'bg-amber-500 text-neutral-950 font-black'
                      : 'bg-white border border-neutral-200 text-neutral-600 hover:bg-neutral-100'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Review Summary Score Grid */}
          <div className="lg:col-span-7 bg-white border border-neutral-250/50 rounded-3xl p-6 md:p-8 grid sm:grid-cols-2 gap-8 items-center shadow-xs">
            
            {/* Score 1 */}
            <div className="text-center sm:text-left sm:border-r border-neutral-100 sm:pr-8">
              <h3 className="text-5xl md:text-6xl font-mono font-black text-neutral-900 tracking-tight">
                4.7
              </h3>
              <div className="flex justify-center sm:justify-start items-center gap-0.5 my-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-5.5 h-5.5 fill-amber-500 text-amber-500`} />
                ))}
              </div>
              <p className="text-sm font-extrabold text-neutral-900 uppercase">
                {BUSINESS_INFO.reviewCount.toLocaleString()} Total Reviews
              </p>
              <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                Aggregated score across major online listing services & localized GMB indices.
              </p>
            </div>

            {/* Score bars block */}
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="w-12 text-right text-neutral-500 font-bold">5 star</span>
                <div className="flex-1 bg-neutral-100 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full w-[88%]"></div>
                </div>
                <span className="w-8 text-neutral-500 font-mono text-right">88%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-12 text-right text-neutral-500 font-bold">4 star</span>
                <div className="flex-1 bg-neutral-100 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full w-[9%]"></div>
                </div>
                <span className="w-8 text-neutral-500 font-mono text-right">9%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-12 text-right text-neutral-500 font-bold">3 star</span>
                <div className="flex-1 bg-neutral-100 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full w-[2%]"></div>
                </div>
                <span className="w-8 text-neutral-500 font-mono text-right font-light">2%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-12 text-right text-neutral-500 font-medium">2 star</span>
                <div className="flex-1 bg-neutral-100 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-amber-550/40 h-full w-[0.5%]"></div>
                </div>
                <span className="w-8 text-neutral-500 font-mono text-right font-light">&lt;1%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-12 text-right text-neutral-500 font-medium">1 star</span>
                <div className="flex-1 bg-neutral-100 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-amber-550/40 h-full w-[0.5%]"></div>
                </div>
                <span className="w-8 text-neutral-500 font-mono text-right font-light">&lt;1%</span>
              </div>
            </div>

          </div>

        </div>

        {/* FEEDBACK LIST CARD FLOW */}
        <div className="space-y-8">
          {filteredReviews.map((rev) => (
            <div 
              key={rev.id} 
              className="bg-white border border-neutral-200/80 p-6 md:p-8 rounded-3xl shadow-xs transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4 pb-4 border-b border-neutral-100">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-neutral-900 text-amber-500 font-bold font-mono text-lg rounded-full flex items-center justify-center shadow">
                    {rev.avatar}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h4 className="font-extrabold text-neutral-900">{rev.author}</h4>
                      <span className="bg-amber-50 border border-amber-200 text-amber-700 font-bold text-[9px] px-2 py-0.5 rounded-sm uppercase tracking-wider flex items-center gap-0.5">
                        <BadgeCheck className="w-3 h-3 text-amber-600" /> {rev.role}
                      </span>
                    </div>
                    <span className="text-xs text-neutral-400 font-medium font-mono">
                      Published on {rev.source} • {rev.time}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col md:items-end gap-1 shrink-0">
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-4 h-4 fill-amber-500 ${
                          i < rev.rating ? 'text-amber-500' : 'text-neutral-200'
                        }`} 
                      />
                    ))}
                  </div>
                  {rev.tags && (
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {rev.tags.map((tg) => (
                        <span key={tg} className="bg-neutral-50 text-[10px] py-0.5 px-2 rounded-md border border-neutral-100 text-neutral-500">
                          #{tg}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* REVIEW TEXT */}
              <p className="text-neutral-700 text-sm md:text-base leading-relaxed text-left italic mb-6">
                "{rev.text}"
              </p>

              {/* OWNER RESPONSE CONTAINER */}
              {rev.response && (
                <div className="bg-neutral-50 border-l-4 border-amber-500 p-5 rounded-r-2xl text-left">
                  <div className="flex items-center gap-2 mb-2 text-xs font-black uppercase text-neutral-900 tracking-wider">
                    <MessageSquareCode className="w-4.5 h-4.5 text-amber-500" />
                    <span>Response from the owner</span>
                  </div>
                  <p className="text-xs md:text-sm text-neutral-600 leading-relaxed font-medium">
                    {rev.response}
                  </p>
                </div>
              )}

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
