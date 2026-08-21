'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { HOTELS } from '@/lib/mockData';
import { useTrip } from '@/lib/tripContext';
import ConciergeForm from '@/components/ConciergeForm';
import { ArrowLeft } from 'lucide-react';

function ConciergeContent() {
  const searchParams = useSearchParams();
  const hotelId = searchParams.get('hotel');
  const { trip } = useTrip();

  const hotel = HOTELS.find(h => h.id === hotelId) || HOTELS[0];

  return (
    <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 animate-fade-in">
      <div>
        <Link
          href={`/hotel/${hotel.id}`}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-700 hover:text-stone-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to {hotel.name}</span>
        </Link>
      </div>

      <ConciergeForm hotel={hotel} trip={trip} />
    </div>
  );
}

export default function ConciergePage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-sm text-stone-500">Loading concierge inquiry...</div>}>
      <ConciergeContent />
    </Suspense>
  );
}
