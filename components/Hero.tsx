'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { analytics } from '@/lib/analytics';
import { ArrowRight, ShieldCheck, HeartHandshake, Sparkles, BedDouble, Baby } from 'lucide-react';

export default function Hero() {
  const router = useRouter();

  const handleStartTrip = () => {
    analytics.track('homepage_cta_clicked', { source: 'hero_primary_cta' });
    router.push('/trip-builder');
  };

  const handleExploreDestinations = () => {
    analytics.track('homepage_cta_clicked', { source: 'hero_secondary_cta' });
    const target = document.getElementById('destinations');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[480px] bg-gradient-to-b from-paper-200/50 via-paper-100/20 to-transparent -z-10 pointer-events-none rounded-b-[4rem]" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sage-50 border border-sage-200/70 text-sage-700 text-xs font-semibold uppercase tracking-wider mb-8 animate-fade-in">
          <Sparkles className="w-3.5 h-3.5 text-sage-600" />
          <span>FamilyStay · family-first hotel discovery</span>
        </div>

        <h1 className="font-editorial text-4xl sm:text-6xl md:text-7xl font-bold text-stone-900 tracking-tight leading-[1.08] mb-6">
          FamilyStay <br className="hidden sm:inline" />
          <span className="italic font-normal font-editorial text-sage-700">helps families find the right fit.</span>
        </h1>

        <p className="max-w-2xl mx-auto text-lg sm:text-xl text-stone-600 font-normal leading-relaxed mb-10">
          Tell us who’s travelling and what matters most. This prototype explores how a family-first discovery flow could make hotel choices feel more relevant and more explainable.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 mb-14">
          <button
            onClick={handleStartTrip}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-stone-900 hover:bg-stone-800 text-paper-50 text-base font-semibold transition-all duration-200 shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Start with your family</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <button
            onClick={handleExploreDestinations}
            className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-4 rounded-full bg-paper-100 hover:bg-paper-200 text-stone-800 text-base font-semibold border border-stone-300/80 transition-all duration-200 hover:border-stone-400"
          >
            Explore destinations
          </button>
        </div>

        <div className="pt-8 border-t border-stone-200/80 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto text-left">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-paper-200 flex items-center justify-center text-sage-700 shrink-0 mt-0.5">
              <Baby className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider">Child-age aware</h4>
              <p className="text-xs text-stone-500 mt-0.5">Room and activity fit starts with ages</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-paper-200 flex items-center justify-center text-sage-700 shrink-0 mt-0.5">
              <BedDouble className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider">Room layouts</h4>
              <p className="text-xs text-stone-500 mt-0.5">Sleeping setup and space matter</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-paper-200 flex items-center justify-center text-sage-700 shrink-0 mt-0.5">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider">Honest trade-offs</h4>
              <p className="text-xs text-stone-500 mt-0.5">Some properties are better for some families</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-paper-200 flex items-center justify-center text-sage-700 shrink-0 mt-0.5">
              <HeartHandshake className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider">Human concierge</h4>
              <p className="text-xs text-stone-500 mt-0.5">A final check-in for more complex needs</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
