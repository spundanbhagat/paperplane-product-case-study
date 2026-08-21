'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Hero from '@/components/Hero';
import DestinationCard from '@/components/DestinationCard';
import BenefitCard from '@/components/BenefitCard';
import FamilyEvaluationSection from '@/components/FamilyEvaluationSection';
import TrustSection from '@/components/TrustSection';
import { POPULAR_DESTINATIONS } from '@/lib/mockData';
import { analytics } from '@/lib/analytics';
import { ArrowRight, Compass } from 'lucide-react';

export default function HomePage() {
  const router = useRouter();

  const handleStartTrip = () => {
    analytics.track('homepage_cta_clicked', { source: 'destinations_header' });
    router.push('/trip-builder');
  };

  return (
    <div className="space-y-0">
      <Hero />

      <section id="destinations" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-paper-200 text-stone-700 text-xs font-semibold uppercase tracking-wider mb-2">
              <Compass className="w-3.5 h-3.5 text-sage-600" />
              <span>Example destinations</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-stone-900 tracking-tight">
              Popular family destinations
            </h2>
            <p className="text-stone-600 text-sm sm:text-base mt-2 max-w-xl">
              Demo property data used for a prototype exploring family-first hotel discovery across destination types.
            </p>
          </div>

          <button
            onClick={handleStartTrip}
            className="inline-flex items-center gap-2 text-xs font-bold text-sage-700 hover:text-sage-800 bg-sage-50 hover:bg-sage-100 px-4 py-2.5 rounded-full border border-sage-200/80 transition-colors w-fit"
          >
            <span>Configure your custom trip</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {POPULAR_DESTINATIONS.map((dest) => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>
      </section>

      <BenefitCard />

      <FamilyEvaluationSection />

      <TrustSection />
    </div>
  );
}
