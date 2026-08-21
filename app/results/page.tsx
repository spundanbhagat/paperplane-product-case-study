'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useTrip } from '@/lib/tripContext';
import { HOTELS } from '@/lib/mockData';
import { rankHotelsForTrip } from '@/lib/matchScoring';
import { MatchResult } from '@/lib/types';
import { analytics } from '@/lib/analytics';
import HotelCard from '@/components/HotelCard';
import MatchBreakdownModal from '@/components/MatchBreakdownModal';
import MatchingExperience from '@/components/MatchingExperience';
import {
  SlidersHorizontal,
  Calendar,
  Users,
  MapPin,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckSquare,
  Check,
  RotateCcw
} from 'lucide-react';

function ResultsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const shouldShowMatching = searchParams.get('matching') === 'true';

  const { trip, comparedHotelIds } = useTrip();
  const [isMatching, setIsMatching] = useState(shouldShowMatching);
  const [selectedMatchForModal, setSelectedMatchForModal] = useState<MatchResult | null>(null);

  // Scored results
  const rankedMatches: MatchResult[] = rankHotelsForTrip(HOTELS, trip).slice(0, 3);

  useEffect(() => {
    if (!isMatching) {
      analytics.track('results_viewed', {
        destination: trip.destination,
        matchCount: rankedMatches.length,
        topHotel: rankedMatches[0]?.hotel.name,
        topScore: rankedMatches[0]?.overallScore
      });
    }
  }, [isMatching, trip.destination, rankedMatches]);

  const handleMatchingComplete = () => {
    setIsMatching(false);
    router.replace('/results');
  };

  if (isMatching) {
    return <MatchingExperience onComplete={handleMatchingComplete} />;
  }

  return (
    <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 animate-fade-in">
      {/* 1. Trip Preference Summary Bar */}
      <div className="bg-paper-50 rounded-2xl p-4 sm:p-5 border border-stone-200 shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-stone-700">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-sage-600 shrink-0" />
            <span className="font-bold text-stone-900">{trip.destinationName}</span>
          </div>

          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-sage-600 shrink-0" />
            <span>{trip.dates.formatted} ({trip.dates.nights} nights)</span>
          </div>

          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-sage-600 shrink-0" />
            <span>
              {trip.adults} Adults · {trip.children.length} Children (ages {trip.children.map(c => c.age).join(', ')})
            </span>
          </div>

          <div className="flex items-center gap-2 bg-paper-200/80 px-2.5 py-1 rounded-lg text-xs font-semibold text-stone-800">
            <span>Budget: ₹{trip.budgetTier === 'under-15k' ? '< 15k' : trip.budgetTier === '15k-25k' ? '15k–25k' : trip.budgetTier === '25k-40k' ? '25k–40k' : trip.budgetTier === '40k-70k' ? '40k–70k' : 'Flexible'}</span>
          </div>
        </div>

        <Link
          href="/trip-builder"
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-paper-200/80 hover:bg-paper-300 text-stone-800 text-xs font-bold transition-colors w-fit shrink-0 border border-stone-300"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>Edit Trip Criteria</span>
        </Link>
      </div>

      {/* 2. Results Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2 border-b border-stone-200">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-sage-50 text-sage-700 text-xs font-semibold uppercase tracking-wider mb-2 border border-sage-200">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Deterministic Scoring</span>
          </div>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight">
            We found {rankedMatches.length} stays that fit your family
          </h1>
          <p className="text-stone-600 text-xs sm:text-sm mt-1">
            Personalized for {trip.adults} adults and children aged {trip.children.map(c => c.age).join(' & ')} in {trip.destinationName}.
          </p>
        </div>

        {comparedHotelIds.length > 0 && (
          <Link
            href="/compare"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-stone-900 text-paper-50 text-xs font-bold shadow-sm hover:bg-stone-800 transition-colors w-fit"
          >
            <span>Compare Selected ({comparedHotelIds.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        )}
      </div>

      {/* 3. Top 3 Recommended Hotel Cards List */}
      <div className="space-y-6">
        {rankedMatches.map((match) => (
          <HotelCard
            key={match.hotel.id}
            match={match}
            onOpenBreakdown={(m) => setSelectedMatchForModal(m)}
          />
        ))}
      </div>

      {/* 4. Explainability Callout Banner */}
      <div className="bg-paper-100/90 rounded-3xl p-6 sm:p-8 border border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-1">
          <h3 className="font-editorial text-xl font-bold text-stone-900">
            How do we calculate Family Match scores?
          </h3>
          <p className="text-xs text-stone-600 max-w-xl leading-relaxed">
            Our transparent 6-dimension scoring model weights room setup (25%), location (20%), kids amenities (20%), value (15%), dining (10%), and service (10%). Click any score badge to view the full audit.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setSelectedMatchForModal(rankedMatches[0])}
            className="px-5 py-2.5 rounded-full bg-paper-50 hover:bg-paper-200 text-stone-900 border border-stone-300 text-xs font-bold transition-colors"
          >
            View Sample Audit Breakdown
          </button>
        </div>
      </div>

      {/* 5. Match Breakdown Modal */}
      {selectedMatchForModal && (
        <MatchBreakdownModal
          match={selectedMatchForModal}
          trip={trip}
          onClose={() => setSelectedMatchForModal(null)}
        />
      )}

      {/* 6. Sticky Floating Compare Bar */}
      {comparedHotelIds.length > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 bg-stone-900 text-paper-50 px-6 py-3.5 rounded-full shadow-2xl border border-stone-700 flex items-center gap-4 animate-slide-up">
          <div className="flex items-center gap-2 text-xs font-medium">
            <CheckSquare className="w-4 h-4 text-emerald-400" />
            <span>{comparedHotelIds.length} properties shortlisted for comparison</span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/compare"
              className="px-4 py-1.5 rounded-full bg-paper-50 hover:bg-paper-100 text-stone-900 text-xs font-bold transition-colors"
            >
              Open Comparison Matrix
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ResultsPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-sm text-stone-500">Loading recommendations...</div>}>
      <ResultsContent />
    </Suspense>
  );
}
