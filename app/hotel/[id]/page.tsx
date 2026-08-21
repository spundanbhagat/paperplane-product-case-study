'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { HOTELS } from '@/lib/mockData';
import { useTrip } from '@/lib/tripContext';
import { calculateFamilyMatch } from '@/lib/matchScoring';
import { analytics } from '@/lib/analytics';
import MatchBreakdownModal from '@/components/MatchBreakdownModal';
import {
  MapPin,
  Calendar,
  Users,
  Bed,
  Waves,
  Utensils,
  Sparkles,
  Check,
  X,
  ArrowRight,
  ShieldCheck,
  ShieldAlert,
  Gift,
  HelpCircle,
  Clock,
  Heart,
  Baby,
  Footprints,
  PhoneCall,
  CheckSquare
} from 'lucide-react';

export default function HotelDetailPage() {
  const params = useParams();
  const router = useRouter();
  const hotelId = params?.id as string;
  const { trip, comparedHotelIds, toggleCompareHotel } = useTrip();

  const [modalOpen, setModalOpen] = useState(false);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const hotel = HOTELS.find((h) => h.id === hotelId) || HOTELS[0];
  const match = calculateFamilyMatch(hotel, trip);
  const isCompared = comparedHotelIds.includes(hotel.id);

  const handleAskBestRate = () => {
    analytics.track('concierge_started', {
      hotelId: hotel.id,
      hotelName: hotel.name,
      source: 'hotel_detail_page'
    });
    router.push(`/concierge?hotel=${hotel.id}`);
  };

  return (
    <div className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 animate-fade-in">
      {/* Breadcrumb / Back Bar */}
      <div className="flex items-center justify-between text-xs text-stone-500">
        <Link
          href="/results"
          className="inline-flex items-center gap-1.5 font-semibold text-stone-700 hover:text-stone-900 transition-colors"
        >
          <span>← Back to {trip.destinationName} Recommendations</span>
        </Link>

        <div className="flex items-center gap-3">
          <button
            onClick={() => toggleCompareHotel(hotel.id)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
              isCompared
                ? 'bg-sage-600 text-white border-sage-600'
                : 'bg-paper-100 text-stone-700 border-stone-300 hover:bg-paper-200'
            }`}
          >
            <CheckSquare className="w-3.5 h-3.5" />
            <span>{isCompared ? 'Added to Compare' : 'Add to Compare'}</span>
          </button>
        </div>
      </div>

      {/* 1. Header & Title Section */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-6 border-b border-stone-200">
        <div>
          <div className="flex items-center gap-2 text-xs text-stone-500 font-medium mb-1">
            <MapPin className="w-3.5 h-3.5 text-sage-600" />
            <span>{hotel.area}, {hotel.city}, {hotel.country}</span>
          </div>
          <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-stone-900 tracking-tight leading-tight">
            {hotel.name}
          </h1>
          <p className="text-sm text-stone-600 mt-2 max-w-2xl leading-relaxed">
            {hotel.description}
          </p>
        </div>

        {/* Score & Rate Quick Card */}
        <div className="bg-paper-100/90 rounded-2xl p-5 border border-stone-200 shrink-0 flex items-center gap-5 shadow-xs">
          <div className="text-left">
            <span className="text-[10px] uppercase font-bold text-stone-500 tracking-wider block">
              Family Match
            </span>
            <div className="flex items-baseline gap-1">
              <span className="font-editorial text-3xl font-bold text-sage-800">
                {match.overallScore}%
              </span>
            </div>
            <button
              onClick={() => setModalOpen(true)}
              className="text-[11px] font-semibold text-sage-700 hover:underline flex items-center gap-1 mt-0.5"
            >
              <span>Explain score</span>
              <HelpCircle className="w-3 h-3" />
            </button>
          </div>

          <div className="h-10 w-[1px] bg-stone-300" />

          <div>
            <span className="text-[10px] uppercase font-bold text-stone-500 tracking-wider block">
              Indicative Rate
            </span>
            <div className="font-editorial text-2xl font-bold text-stone-900">
              ₹{hotel.indicativeRate.toLocaleString('en-IN')}
            </div>
            <span className="text-[10px] text-stone-500 block">/ night (indicative)</span>
          </div>
        </div>
      </div>

      {/* 2. Photo Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2 relative aspect-[16/10] rounded-3xl overflow-hidden bg-stone-200 shadow-soft">
          <Image
            src={hotel.images[activeImageIdx] || hotel.heroImage}
            alt={hotel.name}
            fill
            priority
            className="object-cover"
          />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-1 gap-4">
          {hotel.images.slice(0, 2).map((img, idx) => (
            <div
              key={idx}
              onClick={() => setActiveImageIdx(idx)}
              className={`relative aspect-[16/10] rounded-2xl overflow-hidden bg-stone-200 cursor-pointer border-2 transition-all ${
                activeImageIdx === idx ? 'border-sage-600 ring-2 ring-sage-500/20' : 'border-transparent opacity-80 hover:opacity-100'
              }`}
            >
              <Image src={img} alt={`${hotel.name} view ${idx + 1}`} fill className="object-cover" />
            </div>
          ))}
        </div>
      </div>

      {/* 3. Main Content Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left 2 Columns: Deep Family Evaluation Sections */}
        <div className="lg:col-span-2 space-y-10">
          {/* A. Why We Picked This For Your Family */}
          <section className="bg-sage-50/80 rounded-3xl p-6 sm:p-8 border border-sage-200/80 space-y-4">
            <div className="flex items-center gap-2 text-sage-800">
              <Sparkles className="w-5 h-5 text-sage-600" />
              <h2 className="font-editorial text-2xl font-bold">
                Why we picked this for your family
              </h2>
            </div>
            <p className="text-sm text-stone-700 leading-relaxed font-normal">
              {match.personalizedFitSummary}
            </p>

            <div className="pt-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sage-900 block mb-2">
                Key Match Factors for Your Stay ({trip.adults}A, {trip.children.length}C):
              </span>
              <ul className="space-y-2 text-xs sm:text-sm text-stone-700">
                {match.reasonsWhy.map((reason, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-sage-600 shrink-0 mt-0.5" />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* B. Sleeping & Room Setup */}
          <section className="bg-paper-50 rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-soft space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-paper-200 flex items-center justify-center text-sage-700">
                  <Bed className="w-5 h-5" />
                </div>
                <h2 className="font-editorial text-2xl font-bold text-stone-900">
                  Sleeping Arrangements &amp; Layout
                </h2>
              </div>
              <span className="text-xs font-bold text-stone-500 bg-paper-200 px-3 py-1 rounded-full">
                {hotel.roomInfo.sizeSqm} sqm
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="bg-paper-100 p-4 rounded-2xl border border-stone-200">
                <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider block mb-1">
                  Evaluated Room Type
                </span>
                <span className="font-editorial text-base font-bold text-stone-900 block">
                  {hotel.roomInfo.type}
                </span>
                <span className="text-stone-600 mt-1 block">
                  Max Occupancy: {hotel.roomInfo.maxOccupancy}
                </span>
              </div>

              <div className="bg-paper-100 p-4 rounded-2xl border border-stone-200">
                <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider block mb-1">
                  Connecting Room Status
                </span>
                <span className="font-semibold text-emerald-700 block flex items-center gap-1.5">
                  <Check className="w-4 h-4" />
                  {hotel.roomInfo.connectingRooms ? 'Connecting rooms available' : 'Adjoining upon request'}
                </span>
                <span className="text-stone-600 mt-1 block">
                  {hotel.roomInfo.connectingRoomGuarantee}
                </span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-paper-100/60 border border-stone-200 space-y-2 text-xs text-stone-700">
              <span className="font-bold text-stone-900 block">Family Layout Details:</span>
              <p className="leading-relaxed">{hotel.roomInfo.familyLayoutDescription}</p>
              <div className="pt-2 flex flex-wrap gap-4 text-[11px] text-stone-600">
                <span>🛏️ Extra bed: <strong>{hotel.roomInfo.extraBedCost}</strong></span>
                <span>🍼 Baby crib: <strong>{hotel.roomInfo.cribAvailable ? 'Free on request' : 'Subject to availability'}</strong></span>
              </div>
            </div>
          </section>

          {/* C. Kids Activities & Pool Complex */}
          <section className="bg-paper-50 rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-soft space-y-6">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-paper-200 flex items-center justify-center text-sage-700">
                <Waves className="w-5 h-5" />
              </div>
              <h2 className="font-editorial text-2xl font-bold text-stone-900">
                Kids Club, Pools &amp; Activities
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Kids Club Box */}
              <div className="bg-paper-100 p-5 rounded-2xl border border-stone-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-stone-900">{hotel.kidsClub.name}</span>
                  <span className="text-[10px] font-semibold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                    Ages {hotel.kidsClub.minAge}–{hotel.kidsClub.maxAge}
                  </span>
                </div>
                <div className="text-xs text-stone-500">
                  Hours: {hotel.kidsClub.hours} · {hotel.kidsClub.complimentary ? 'Complimentary' : 'Supplementary fee applies'}
                </div>
                <ul className="space-y-1.5 text-xs text-stone-700">
                  {hotel.kidsClub.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-sage-600 font-bold">•</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Pool & Splash Zone Box */}
              <div className="bg-paper-100 p-5 rounded-2xl border border-stone-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-stone-900">{hotel.pool.type}</span>
                  {hotel.pool.lifeguardOnDuty && (
                    <span className="text-[10px] font-semibold bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full">
                      Lifeguard on duty
                    </span>
                  )}
                </div>
                <p className="text-xs text-stone-600 leading-relaxed">
                  {hotel.pool.description}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {hotel.pool.waterslides && (
                    <span className="text-[10px] bg-paper-200 text-stone-800 px-2 py-0.5 rounded-md font-medium">✓ Waterslides</span>
                  )}
                  {hotel.pool.splashPad && (
                    <span className="text-[10px] bg-paper-200 text-stone-800 px-2 py-0.5 rounded-md font-medium">✓ Splash Pad</span>
                  )}
                  {hotel.pool.shallowArea && (
                    <span className="text-[10px] bg-paper-200 text-stone-800 px-2 py-0.5 rounded-md font-medium">✓ Zero-entry shallow</span>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* D. Things to Know (Radical Honesty & Trade-offs) */}
          <section className="bg-paper-50 rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-soft space-y-6">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-amber-100 flex items-center justify-center text-amber-700">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-editorial text-2xl font-bold text-stone-900">
                  Things to know (Honest Trade-offs)
                </h2>
                <p className="text-xs text-stone-500 mt-0.5">
                  We surface genuine pros and potential downsides so you can decide with total confidence.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              {/* Positives */}
              <div className="bg-emerald-50/70 rounded-2xl p-4 border border-emerald-200/80 space-y-2">
                <span className="font-bold text-emerald-900 block text-xs uppercase tracking-wider">
                  Standout Strengths:
                </span>
                <ul className="space-y-2 text-stone-700">
                  {hotel.familyHighlights.map((hl, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="leading-snug">{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Downsides */}
              <div className="bg-amber-50/70 rounded-2xl p-4 border border-amber-200/80 space-y-2">
                <span className="font-bold text-amber-900 block text-xs uppercase tracking-wider">
                  Considerations / Trade-offs:
                </span>
                <ul className="space-y-2 text-stone-700">
                  {hotel.downsides.map((ds, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <ShieldAlert className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                      <span className="leading-snug">{ds}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Sticky Rate & Concierge Action Card */}
        <div className="lg:col-span-1 space-y-6">
          <div className="sticky top-24 bg-paper-50 rounded-3xl p-6 border border-stone-200/90 shadow-soft space-y-6">
            <div>
              <span className="text-xs uppercase font-bold tracking-widest text-sage-700 block mb-1">
                Rate &amp; Availability Check
              </span>
              <div className="flex items-baseline gap-2">
                <span className="font-editorial text-3xl font-bold text-stone-900">
                  ₹{hotel.indicativeRate.toLocaleString('en-IN')}
                </span>
                <span className="text-xs text-stone-500">/ night</span>
              </div>
              <span className="text-[11px] text-stone-500 block mt-0.5">
                Indicative public rack rate
              </span>
            </div>

            {/* Illustrative Family Perks */}
            <div className="bg-amberGold-50 rounded-2xl p-4 border border-amberGold-200/80 space-y-2 text-xs">
              <div className="flex items-center gap-1.5 text-amberGold-800 font-bold">
                <Gift className="w-4 h-4 text-amberGold-600" />
                <span>Illustrative family perks:</span>
              </div>
              <ul className="space-y-1.5 text-stone-700 text-[11px]">
                {hotel.familyBenefits.map((ben, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="w-3 h-3 text-amberGold-600 shrink-0 mt-0.5" />
                    <span>{ben}</span>
                  </li>
                ))}
              </ul>
              <span className="text-[10px] text-stone-500 block pt-1 italic">
                * Example benefit notes are illustrative prototype data and should be treated as subject to confirmation.
              </span>
            </div>

            {/* Trip Context Card */}
            <div className="bg-paper-100 rounded-xl p-3.5 border border-stone-200 text-xs text-stone-600 space-y-1">
              <div>📍 <strong>{hotel.city}</strong> · {trip.dates.formatted}</div>
              <div>👨‍👩‍👧‍👦 {trip.adults} Adults, {trip.children.length} Children (ages {trip.children.map(c => c.age).join(', ')})</div>
            </div>

            {/* Primary Action Button */}
            <button
              onClick={handleAskBestRate}
              className="w-full py-4 rounded-full bg-stone-900 hover:bg-stone-800 text-paper-50 font-bold text-sm shadow-md transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
            >
              <span>Request concierge review</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="text-center">
              <span className="text-[11px] text-stone-500">
                Prototype interaction — no booking will be submitted.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Match Breakdown Modal */}
      {modalOpen && (
        <MatchBreakdownModal
          match={match}
          trip={trip}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  );
}
