'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Hotel, MatchResult } from '@/lib/types';
import { useTrip } from '@/lib/tripContext';
import { calculateFamilyMatch } from '@/lib/matchScoring';
import { analytics } from '@/lib/analytics';
import {
  Sparkles,
  Check,
  X,
  ArrowRight,
  ShieldAlert,
  Trash2,
  Bed,
  Waves,
  Utensils,
  MapPin,
  HelpCircle
} from 'lucide-react';

interface HotelComparisonProps {
  hotels: Hotel[];
}

export default function HotelComparison({ hotels }: HotelComparisonProps) {
  const router = useRouter();
  const { trip, removeFromCompare, clearCompare } = useTrip();

  const scoredHotels: MatchResult[] = hotels.map(h => calculateFamilyMatch(h, trip));

  const handleAskRate = (hotelId: string) => {
    analytics.track('concierge_started', { hotelId, source: 'comparison_table' });
    router.push(`/concierge?hotel=${hotelId}`);
  };

  if (hotels.length === 0) {
    return (
      <div className="text-center py-16 bg-paper-50 rounded-3xl border border-stone-200 p-8 max-w-xl mx-auto">
        <Sparkles className="w-10 h-10 text-stone-400 mx-auto mb-3" />
        <h3 className="font-editorial text-2xl font-bold text-stone-900">No hotels selected for comparison</h3>
        <p className="text-sm text-stone-600 mt-2 mb-6">
          Check the &quot;Compare&quot; box on any recommended hotel cards to evaluate room setups and trade-offs side by side.
        </p>
        <Link
          href="/results"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-stone-900 text-paper-50 text-xs font-bold"
        >
          <span>View Recommended Hotels</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  const comparisonRows = [
    {
      category: 'Match & Pricing',
      rows: [
        {
          label: 'Indicative Price / Night',
          render: (m: MatchResult) => (
            <div>
              <span className="font-editorial text-xl font-bold text-stone-900">
                ₹{m.hotel.indicativeRate.toLocaleString('en-IN')}
              </span>
              <span className="text-[11px] text-stone-500 block">per night</span>
            </div>
          )
        },
        {
          label: 'Family Match Score',
          render: (m: MatchResult) => (
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sage-50 border border-sage-200">
              <span className="font-editorial text-base font-bold text-sage-800">{m.overallScore}%</span>
              <span className="text-[10px] uppercase font-bold text-sage-700">Match</span>
            </div>
          )
        },
        {
          label: 'Product Recommendation',
          render: (m: MatchResult) => (
            <span className="text-xs font-bold text-amberGold-700 bg-amberGold-50 border border-amberGold-200/60 px-2.5 py-1 rounded-full inline-block">
              {m.badge || (m.overallScore >= 94 ? 'Best overall for your family' : 'Top family stay')}
            </span>
          )
        }
      ]
    },
    {
      category: 'Room & Sleeping Setup',
      rows: [
        {
          label: 'Room Size / Type',
          render: (m: MatchResult) => (
            <div>
              <span className="font-bold text-stone-900 block text-xs">{m.hotel.roomInfo.sizeSqm} sqm</span>
              <span className="text-[11px] text-stone-600">{m.hotel.roomInfo.type}</span>
            </div>
          )
        },
        {
          label: 'Connecting Rooms',
          render: (m: MatchResult) => (
            <div className="flex items-start gap-1.5 text-xs text-stone-700">
              {m.hotel.connectingRooms ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{m.hotel.roomInfo.connectingRoomGuarantee}</span>
                </>
              ) : (
                <>
                  <X className="w-4 h-4 text-stone-400 shrink-0 mt-0.5" />
                  <span>Adjoining rooms upon check-in request</span>
                </>
              )}
            </div>
          )
        },
        {
          label: 'Extra Bed / Crib Setup',
          render: (m: MatchResult) => (
            <div className="text-xs text-stone-700">
              <span className="font-semibold block mb-0.5">{m.hotel.roomInfo.extraBedCost}</span>
              <span className="text-[11px] text-stone-500">Cribs: {m.hotel.roomInfo.cribAvailable ? 'Free on request' : 'Subject to availability'}</span>
            </div>
          )
        }
      ]
    },
    {
      category: 'Kids & Facilities',
      rows: [
        {
          label: 'Kids Club',
          render: (m: MatchResult) => (
            <div className="text-xs text-stone-700 space-y-1">
              <span className="font-bold text-stone-900 block">{m.hotel.kidsClub.name}</span>
              <span className="text-[11px] text-stone-500 block">
                Ages {m.hotel.kidsClub.minAge}–{m.hotel.kidsClub.maxAge} · {m.hotel.kidsClub.complimentary ? 'Complimentary' : 'Supplementary fee'}
              </span>
            </div>
          )
        },
        {
          label: 'Pool Complex',
          render: (m: MatchResult) => (
            <div className="text-xs text-stone-700 space-y-1">
              <span className="font-semibold block">{m.hotel.pool.type}</span>
              <div className="flex flex-wrap gap-1">
                {m.hotel.pool.waterslides && (
                  <span className="text-[10px] bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded">Waterslides</span>
                )}
                {m.hotel.pool.splashPad && (
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded">Splash Pad</span>
                )}
                {m.hotel.pool.shallowArea && (
                  <span className="text-[10px] bg-paper-200 text-stone-700 px-1.5 py-0.5 rounded">Shallow entry</span>
                )}
              </div>
            </div>
          )
        },
        {
          label: 'Breakfast Quality',
          render: (m: MatchResult) => (
            <div className="text-xs text-stone-700">
              <span className="font-semibold text-emerald-700 block">
                {m.hotel.dining.breakfastIncluded ? '✓ Included in sample rate context' : 'Optional add-on'}
              </span>
              <span className="text-[11px] text-stone-500">{m.hotel.dining.kidsBuffet ? 'Dedicated kids buffet counter' : 'À la carte child options'}</span>
            </div>
          )
        },
        {
          label: 'Beach Access',
          render: (m: MatchResult) => (
            <div className="text-xs">
              {m.hotel.beachAccess ? (
                <span className="font-semibold text-emerald-700 flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" /> Direct calm beach
                </span>
              ) : (
                <span className="text-stone-500">City / Garden property (no beach)</span>
              )}
            </div>
          )
        }
      ]
    },
    {
      category: 'Editorial Verdicts & Trade-offs',
      rows: [
        {
          label: 'Best For',
          render: (m: MatchResult) => (
            <span className="text-xs font-semibold text-stone-800 block leading-snug">
              {m.hotel.bestFor}
            </span>
          )
        },
        {
          label: 'Potential Downside (Honest Trade-off)',
          render: (m: MatchResult) => (
            <div className="bg-amber-50/80 p-2.5 rounded-xl border border-amber-200/70 text-xs text-stone-700 flex items-start gap-1.5">
              <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span className="leading-snug text-[11px]">{m.hotel.downsides[0]}</span>
            </div>
          )
        }
      ]
    }
  ];

  return (
    <div className="w-full space-y-6">
      {/* Top action bar */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-stone-900">
            Comparing {hotels.length} Family Stays
          </h2>
          <p className="text-xs sm:text-sm text-stone-500 mt-0.5">
            Optimized for {trip.adults} adults &amp; {trip.children.length} child(ren) in {trip.destinationName}
          </p>
        </div>
        <button
          onClick={clearCompare}
          className="text-xs text-stone-500 hover:text-red-600 flex items-center gap-1.5 transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear comparison</span>
        </button>
      </div>

      {/* Comparison Matrix Table */}
      <div className="bg-paper-50 rounded-3xl border border-stone-200 shadow-soft overflow-x-auto">
        <table className="w-full min-w-[700px] text-left border-collapse">
          {/* Header Row with Hotel Image & Actions */}
          <thead>
            <tr className="border-b border-stone-200 bg-paper-100/50">
              <th className="p-5 w-1/4 text-xs font-bold uppercase tracking-wider text-stone-500">
                Property / Criteria
              </th>
              {scoredHotels.map((m) => (
                <th key={m.hotel.id} className="p-5 w-1/4 align-top">
                  <div className="space-y-3">
                    <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-stone-200">
                      <Image
                        src={m.hotel.heroImage}
                        alt={m.hotel.name}
                        fill
                        className="object-cover"
                      />
                      <button
                        onClick={() => removeFromCompare(m.hotel.id)}
                        className="absolute top-2 right-2 p-1.5 rounded-full bg-stone-900/80 text-white hover:bg-red-600 transition-colors"
                        title="Remove from comparison"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div>
                      <span className="text-[10px] text-stone-500 uppercase tracking-wider block font-semibold">
                        {m.hotel.area}
                      </span>
                      <h4 className="font-editorial text-base font-bold text-stone-900 leading-tight line-clamp-1">
                        {m.hotel.name}
                      </h4>
                    </div>

                    <button
                      onClick={() => handleAskRate(m.hotel.id)}
                      className="w-full py-2 px-3 rounded-full bg-stone-900 hover:bg-stone-800 text-paper-50 text-xs font-bold transition-all shadow-xs"
                    >
                      Request concierge review
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          {/* Body Sections */}
          <tbody>
            {comparisonRows.map((cat, catIdx) => (
              <React.Fragment key={catIdx}>
                {/* Category Divider Header */}
                <tr className="bg-paper-200/60 border-y border-stone-200/80">
                  <td
                    colSpan={hotels.length + 1}
                    className="py-2.5 px-5 text-[11px] font-bold uppercase tracking-widest text-stone-800"
                  >
                    {cat.category}
                  </td>
                </tr>

                {/* Category Rows */}
                {cat.rows.map((row, rowIdx) => (
                  <tr
                    key={rowIdx}
                    className="border-b border-stone-200/60 hover:bg-paper-100/40 transition-colors"
                  >
                    <td className="p-4 text-xs font-bold text-stone-700 bg-paper-50/50">
                      {row.label}
                    </td>
                    {scoredHotels.map((m) => (
                      <td key={m.hotel.id} className="p-4 align-top">
                        {row.render(m)}
                      </td>
                    ))}
                  </tr>
                ))}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
