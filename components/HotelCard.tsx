'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { MatchResult } from '@/lib/types';
import { useTrip } from '@/lib/tripContext';
import { analytics } from '@/lib/analytics';
import {
  Sparkles,
  CheckCircle2,
  Bed,
  MapPin,
  ArrowRight,
  ShieldCheck,
  CheckSquare,
  Square,
  Gift,
  HelpCircle,
  Clock
} from 'lucide-react';

interface HotelCardProps {
  match: MatchResult;
  onOpenBreakdown: (match: MatchResult) => void;
}

export default function HotelCard({ match, onOpenBreakdown }: HotelCardProps) {
  const router = useRouter();
  const { hotel, overallScore, reasonsWhy, badge } = match;
  const { comparedHotelIds, toggleCompareHotel } = useTrip();

  const isCompared = comparedHotelIds.includes(hotel.id);

  const handleAskRate = (e: React.MouseEvent) => {
    e.stopPropagation();
    analytics.track('concierge_started', { hotelId: hotel.id, hotelName: hotel.name, source: 'hotel_card' });
    router.push(`/concierge?hotel=${hotel.id}`);
  };

  const handleCardClick = () => {
    analytics.track('hotel_viewed', { hotelId: hotel.id, hotelName: hotel.name });
    router.push(`/hotel/${hotel.id}`);
  };

  return (
    <div
      onClick={handleCardClick}
      className="group bg-paper-50 rounded-3xl border border-stone-200/90 shadow-soft hover:shadow-lift transition-all duration-300 overflow-hidden cursor-pointer flex flex-col md:flex-row hover:-translate-y-0.5"
    >
      {/* Hotel Image Container */}
      <div className="relative w-full md:w-5/12 lg:w-4/12 h-64 md:h-auto min-h-[280px] overflow-hidden bg-stone-200">
        <Image
          src={hotel.heroImage}
          alt={hotel.name}
          fill
          sizes="(max-width: 768px) 100vw, 40vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-stone-950/10 to-transparent md:hidden" />

        {/* Editorial Badge (e.g. Best overall, Best value) */}
        {badge && (
          <div className="absolute top-4 left-4 z-10 bg-stone-900/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-amberGold-400 border border-amberGold-500/30 flex items-center gap-1.5 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{badge}</span>
          </div>
        )}

        {/* Compare Checkbox */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleCompareHotel(hotel.id);
          }}
          className={`absolute top-4 right-4 z-10 px-2.5 py-1 rounded-full text-xs font-semibold backdrop-blur-md border transition-all flex items-center gap-1.5 ${
            isCompared
              ? 'bg-sage-600 text-white border-sage-500 shadow-md'
              : 'bg-stone-900/70 text-paper-50 border-white/20 hover:bg-stone-900/90'
          }`}
        >
          {isCompared ? <CheckSquare className="w-3.5 h-3.5" /> : <Square className="w-3.5 h-3.5" />}
          <span>{isCompared ? 'Compared' : 'Compare'}</span>
        </button>

        {/* Mobile Title Overlay */}
        <div className="absolute bottom-3 left-4 right-4 md:hidden text-white">
          <div className="text-xs text-stone-300 uppercase tracking-wider">{hotel.area}</div>
          <h3 className="font-editorial text-xl font-bold leading-tight">{hotel.name}</h3>
        </div>
      </div>

      {/* Hotel Content */}
      <div className="p-6 md:p-8 flex-1 flex flex-col justify-between space-y-6">
        <div>
          {/* Header Row */}
          <div className="hidden md:flex items-start justify-between gap-4 mb-2">
            <div>
              <div className="flex items-center gap-1.5 text-xs text-stone-500 font-medium">
                <MapPin className="w-3.5 h-3.5 text-sage-600" />
                <span>{hotel.area}, {hotel.city}</span>
              </div>
              <h3 className="font-editorial text-2xl font-bold text-stone-900 leading-snug mt-0.5">
                {hotel.name}
              </h3>
            </div>

            {/* Match Score Badge (Clickable) */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenBreakdown(match);
              }}
              className="group/score bg-sage-50 hover:bg-sage-100 border border-sage-200/90 px-3.5 py-1.5 rounded-2xl flex items-center gap-2 transition-all shrink-0 text-left shadow-xs"
              title="Click to view explainable score breakdown"
            >
              <div className="flex flex-col items-end">
                <span className="font-editorial text-xl font-bold text-sage-800 leading-none">
                  {overallScore}%
                </span>
                <span className="text-[9px] font-bold uppercase tracking-wider text-sage-700 mt-0.5">
                  Family Match
                </span>
              </div>
              <HelpCircle className="w-4 h-4 text-sage-600 group-hover/score:text-sage-800 transition-colors" />
            </button>
          </div>

          {/* Mobile Match Score Row */}
          <div className="flex md:hidden items-center justify-between py-2 border-b border-stone-200/80 mb-3">
            <span className="text-xs text-stone-500">{hotel.area}, {hotel.city}</span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenBreakdown(match);
              }}
              className="inline-flex items-center gap-1.5 bg-sage-50 border border-sage-200 px-2.5 py-1 rounded-xl text-xs font-bold text-sage-800"
            >
              <span>{overallScore}% Match</span>
              <HelpCircle className="w-3.5 h-3.5 text-sage-600" />
            </button>
          </div>

          {/* Short Description */}
          <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed mb-4">
            {hotel.description}
          </p>

          {/* Why this property fits THIS specific family */}
          <div className="bg-paper-100/80 rounded-2xl p-4 border border-stone-200/80 space-y-2 mb-4">
            <span className="text-[11px] font-bold uppercase tracking-wider text-stone-700 block">
              Why it fits your family:
            </span>
            <ul className="space-y-1.5 text-xs text-stone-700">
              {reasonsWhy.map((reason, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sage-600 shrink-0 mt-0.5" />
                  <span className="leading-snug">{reason}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-amberGold-50/80 border border-amberGold-200/70 rounded-xl px-3.5 py-2 flex items-center gap-2 text-xs text-stone-800">
            <Gift className="w-4 h-4 text-amberGold-600 shrink-0" />
            <div className="truncate">
              <span className="font-semibold text-amberGold-800">Illustrative perk: </span>
              <span className="text-stone-600">{hotel.familyBenefits[0]}</span>
            </div>
          </div>
        </div>

        {/* Footer Rate & Actions */}
        <div className="pt-4 border-t border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] text-stone-500 uppercase tracking-wider block font-semibold">
              Indicative Nightly Rate
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="font-editorial text-2xl font-bold text-stone-900">
                ₹{hotel.indicativeRate.toLocaleString('en-IN')}
              </span>
              <span className="text-xs text-stone-500">/ night</span>
            </div>
            <span className="text-[10px] text-stone-400 block mt-0.5">
              Taxes included · Subject to dates
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href={`/hotel/${hotel.id}`}
              onClick={(e) => e.stopPropagation()}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-paper-200/80 hover:bg-paper-300 text-stone-900 text-xs font-bold border border-stone-300 transition-colors"
            >
              View why it matches
            </Link>

            <button
              type="button"
              onClick={handleAskRate}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-stone-900 hover:bg-stone-800 text-paper-50 text-xs font-bold shadow-sm transition-all hover:scale-105 active:scale-95"
            >
              <span>Request concierge review</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
