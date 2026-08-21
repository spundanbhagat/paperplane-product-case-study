'use client';

import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Destination } from '@/lib/types';
import { useTrip } from '@/lib/tripContext';
import { analytics } from '@/lib/analytics';
import { ArrowUpRight, Sparkles, MapPin } from 'lucide-react';

interface DestinationCardProps {
  destination: Destination;
}

export default function DestinationCard({ destination }: DestinationCardProps) {
  const router = useRouter();
  const { setDestination } = useTrip();

  const handleSelect = () => {
    setDestination(destination.id, destination.name, destination.country);
    analytics.track('destination_selected', { destinationId: destination.id, name: destination.name });
    router.push('/trip-builder');
  };

  return (
    <div
      onClick={handleSelect}
      className="group relative bg-paper-50 rounded-2xl overflow-hidden border border-stone-200/90 shadow-soft hover:shadow-lift transition-all duration-300 cursor-pointer flex flex-col h-full hover:-translate-y-1"
    >
      {/* Destination Image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-200">
        <Image
          src={destination.image}
          alt={`Family holiday in ${destination.name}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-stone-950/20 to-transparent" />

        {/* Indicative Rate Pill */}
        <div className="absolute top-3.5 right-3.5 bg-stone-900/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-paper-50 border border-white/10">
          From {destination.indicativePrice}
        </div>

        {/* Name and Country Overlay */}
        <div className="absolute bottom-3.5 left-4 right-4">
          <div className="flex items-center gap-1 text-stone-300 text-xs font-medium uppercase tracking-wider mb-0.5">
            <MapPin className="w-3 h-3 text-sage-400" />
            <span>{destination.country}</span>
          </div>
          <h3 className="font-editorial text-2xl font-bold text-white tracking-tight leading-tight flex items-center justify-between">
            <span>{destination.name}</span>
            <div className="w-7 h-7 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </h3>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <p className="text-sm text-stone-600 font-normal leading-relaxed">
            {destination.tagline}
          </p>
        </div>

        {/* Family highlights tags */}
        <div className="pt-3 border-t border-stone-200/80">
          <div className="flex flex-wrap gap-1.5">
            {destination.popularFor.slice(0, 3).map((item, idx) => (
              <span
                key={idx}
                className="text-[11px] font-medium bg-paper-200/70 text-stone-700 px-2.5 py-0.5 rounded-full"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
