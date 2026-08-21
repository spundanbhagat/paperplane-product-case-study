'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { analytics } from '@/lib/analytics';
import { Bed, Users2, MapPin, Utensils, Waves, HeartHandshake, ShieldAlert, Check, X, ArrowRight } from 'lucide-react';

export default function FamilyEvaluationSection() {
  const router = useRouter();

  const handleStartTrip = () => {
    analytics.track('homepage_cta_clicked', { source: 'family_standard_section' });
    router.push('/trip-builder');
  };

  const criteriaList = [
    {
      icon: Bed,
      title: 'Room & Sleeping Configuration',
      standard: 'Shows a room type without clarifying how many people can sleep comfortably or whether extra beds will fit.',
      familyStay: 'Looks at room size, sleeping setup, extra-bed fit, and whether a connecting-room need is reasonably addressed.'
    },
    {
      icon: Waves,
      title: 'Pool Suitability',
      standard: 'Lists a pool but does not say whether a toddler can safely use it or whether the layout suits different ages.',
      familyStay: 'Assesses shallow zones, water depth, splash areas, age fit, and whether the pool setup supports the family’s actual trip style.'
    },
    {
      icon: Users2,
      title: 'Kids Club Age Appropriateness',
      standard: 'Marks a kids club as available without clarifying the age range or activity type.',
      familyStay: 'Checks the age band, supervision profile, and whether activities match the children actually travelling.'
    },
    {
      icon: Utensils,
      title: 'Dining Flexibility',
      standard: 'Shows a breakfast inclusion without clarifying child pricing or meal timing.',
      familyStay: 'Considers child meal policies, stroller-friendly dining setups, and whether family meals fit a realistic routine.'
    },
    {
      icon: MapPin,
      title: 'Stroller & Transit Convenience',
      standard: 'Emphasizes a central location without considering hills, transfers, or stroller access.',
      familyStay: 'Looks at step-free movement, transport access, and day-to-day ease for families with young children.'
    },
    {
      icon: HeartHandshake,
      title: 'Hospitality & Family Service',
      standard: 'Provides very little context on how the property supports families beyond a generic luxury label.',
      familyStay: 'Assesses family-oriented support, babysitting context, and practical care around everyday routines.'
    }
  ];

  return (
    <section id="family-standard" className="py-24 bg-paper-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-terracotta-50 text-terracotta-700 text-xs font-semibold uppercase tracking-wider mb-4 border border-terracotta-200">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>The observation</span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-stone-900 tracking-tight">
            A great hotel isn&apos;t automatically the right hotel for every family.
          </h2>
          <p className="text-base sm:text-lg text-stone-600 mt-4 leading-relaxed">
            Family suitability can depend on details that traditional star ratings do not capture — from sleeping arrangements and children&apos;s ages to pool setup, dining flexibility and ease of getting around.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {criteriaList.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-paper-100/70 rounded-2xl p-6 border border-stone-200/90 flex flex-col justify-between hover:border-sage-400 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-9 h-9 rounded-lg bg-paper-200 flex items-center justify-center text-sage-700 shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-editorial text-lg font-bold text-stone-900 leading-tight">
                      {item.title}
                    </h3>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div className="bg-red-50/80 border border-red-200/60 rounded-xl p-3 text-stone-700 flex items-start gap-2">
                      <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-red-800 block text-[11px] uppercase tracking-wider mb-0.5">Standard hotel information</span>
                        {item.standard}
                      </div>
                    </div>

                    <div className="bg-emerald-50/80 border border-emerald-200/60 rounded-xl p-3 text-stone-700 flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-emerald-800 block text-[11px] uppercase tracking-wider mb-0.5">Family context layer</span>
                        {item.familyStay}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-stone-900 text-paper-50 rounded-3xl p-8 sm:p-12 text-center max-w-4xl mx-auto shadow-xl relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="font-editorial text-2xl sm:text-4xl font-bold tracking-tight mb-3">
              Ready to explore a family-fit shortlist?
            </h3>
            <p className="text-stone-300 text-sm sm:text-base max-w-xl mx-auto mb-8 font-normal">
              This prototype tests how a small amount of family context can change which properties feel relevant before a user reaches a human conversation.
            </p>
            <button
              onClick={handleStartTrip}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-paper-50 hover:bg-paper-100 text-stone-950 font-bold text-base transition-all duration-200 shadow-md hover:scale-105 active:scale-95"
            >
              <span>Find what fits my family</span>
              <ArrowRight className="w-5 h-5 text-stone-900" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
