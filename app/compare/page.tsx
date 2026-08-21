'use client';

import React from 'react';
import Link from 'next/link';
import { useTrip } from '@/lib/tripContext';
import { HOTELS } from '@/lib/mockData';
import HotelComparison from '@/components/HotelComparison';
import { Sparkles, ArrowLeft, SlidersHorizontal } from 'lucide-react';

export default function ComparePage() {
  const { trip, comparedHotelIds } = useTrip();

  // Selected hotels or top 3 for the destination if none explicitly selected
  let hotelsToCompare = HOTELS.filter(h => comparedHotelIds.includes(h.id));
  if (hotelsToCompare.length === 0) {
    const destHotels = HOTELS.filter(h => h.destination.toLowerCase() === trip.destination.toLowerCase());
    hotelsToCompare = destHotels.slice(0, 3);
  }

  return (
    <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 animate-fade-in">
      {/* Back button & title */}
      <div className="flex items-center justify-between">
        <Link
          href="/results"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-700 hover:text-stone-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Recommendations</span>
        </Link>

        <Link
          href="/trip-builder"
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-paper-200/80 hover:bg-paper-300 text-stone-800 text-xs font-semibold border border-stone-300 transition-colors"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>Edit Trip Parameters</span>
        </Link>
      </div>

      <HotelComparison hotels={hotelsToCompare} />
    </div>
  );
}
