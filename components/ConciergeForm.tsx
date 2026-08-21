'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Hotel, TripPreferences } from '@/lib/types';
import { useTrip } from '@/lib/tripContext';
import { analytics } from '@/lib/analytics';
import confetti from 'canvas-confetti';
import {
  MessageSquare,
  Sparkles,
  CheckCircle2,
  Calendar,
  Users,
  ShieldCheck,
  ArrowRight,
  Phone,
  Mail,
  User,
  Clock,
  ExternalLink
} from 'lucide-react';

interface ConciergeFormProps {
  hotel: Hotel;
  trip: TripPreferences;
}

export default function ConciergeForm({ hotel, trip }: ConciergeFormProps) {
  const [guestName, setGuestName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState(trip.customNotes || '');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName || !whatsapp) return;

    setIsSubmitting(true);
    analytics.track('lead_submitted', {
      hotelId: hotel.id,
      hotelName: hotel.name,
      guestName,
      hasEmail: !!email,
      destination: trip.destinationName
    });

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);

      // Trigger celebratory confetti
      try {
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.6 }
        });
      } catch {}
    }, 600);
  };

  // WhatsApp text message template
  const encodedText = encodeURIComponent(
    `Hi FamilyStay Team! I'm planning a family trip to ${trip.destinationName} (${trip.dates.formatted}) for ${trip.adults} adults and ${trip.children.length} kids (ages: ${trip.children.map(c => c.age).join(', ')}). We are interested in ${hotel.name}. Could you review whether this property matches our family priorities and share any example rate context or room-fit notes? Thanks!`
  );
  const whatsappUrl = `https://wa.me/919999999999?text=${encodedText}`;

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto bg-paper-50 rounded-3xl border border-stone-200/90 shadow-modal p-8 sm:p-12 text-center animate-fade-in space-y-6">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-sm">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sage-50 text-sage-700 text-xs font-semibold uppercase tracking-wider mb-2 border border-sage-200">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Prototype Demo State</span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight">
            Your trip request is ready!
          </h2>
          <p className="text-stone-600 text-sm sm:text-base mt-2 max-w-lg mx-auto leading-relaxed">
            Thank you, <strong>{guestName}</strong>. Our human concierge has prepared your family inquiry for <strong>{hotel.name}</strong>.
          </p>
        </div>

        {/* Trip Recap Pill */}
        <div className="bg-paper-100 rounded-2xl p-4 border border-stone-200 text-left text-xs text-stone-700 space-y-2">
          <div className="font-bold text-stone-900 text-sm">{hotel.name}</div>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-stone-600">
            <span>📍 {trip.destinationName}</span>
            <span>📅 {trip.dates.formatted} ({trip.dates.nights} nights)</span>
            <span>👨‍👩‍👧‍👦 {trip.adults} Adults, {trip.children.length} Children (ages {trip.children.map(c => c.age).join(', ')})</span>
          </div>
          <div className="text-sage-800 font-semibold pt-1">
            ✓ Priority: Checking connecting room confirmation &amp; complimentary breakfast rates
          </div>
        </div>

        {/* WhatsApp Button */}
        <div className="space-y-3 pt-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => analytics.track('concierge_started', { channel: 'whatsapp_mock', hotelId: hotel.id })}
            className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base transition-all shadow-md hover:scale-[1.02] active:scale-[0.98]"
          >
            <MessageSquare className="w-5 h-5" />
            <span>Continue on WhatsApp</span>
            <ExternalLink className="w-4 h-4 opacity-75" />
          </a>

          <p className="text-xs text-stone-500 max-w-md mx-auto leading-snug">
            * Prototype interaction — no booking will be submitted, and no real hotel booking or rate confirmation is being made here.
          </p>
        </div>

        <div className="pt-6 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/results"
            className="text-xs font-semibold text-stone-700 hover:text-stone-900 underline underline-offset-4"
          >
            ← Return to recommended stays
          </Link>
          <span className="text-stone-300 hidden sm:inline">·</span>
          <Link
            href="/case-study"
            className="text-xs font-semibold text-terracotta-600 hover:text-terracotta-700 underline underline-offset-4"
          >
            View Product Thinking Case Study
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto bg-paper-50 rounded-3xl border border-stone-200/90 shadow-soft overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-5">
        {/* Left column: Selected Hotel & Trip Recap */}
        <div className="md:col-span-2 bg-paper-100/90 p-6 sm:p-8 border-b md:border-b-0 md:border-r border-stone-200 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <span className="text-xs uppercase font-bold tracking-widest text-sage-700 block">
              Selected Property
            </span>

            <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-stone-200 shadow-xs">
              <Image
                src={hotel.heroImage}
                alt={hotel.name}
                fill
                className="object-cover"
              />
            </div>

            <div>
              <h3 className="font-editorial text-2xl font-bold text-stone-900 leading-tight">
                {hotel.name}
              </h3>
              <p className="text-xs text-stone-500 mt-0.5">
                {hotel.area}, {hotel.city}
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t border-stone-200 text-xs text-stone-700">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-sage-600 shrink-0" />
                <span>{trip.dates.formatted} ({trip.dates.nights} Nights)</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-sage-600 shrink-0" />
                <span>{trip.adults} Adults · {trip.children.length} Children (ages {trip.children.map(c => c.age).join(', ')})</span>
              </div>
            </div>

            <div className="bg-sage-50 rounded-xl p-3 border border-sage-200/70 text-xs text-sage-800 space-y-1">
              <span className="font-bold block">Prototype concierge review:</span>
              <ul className="text-[11px] space-y-0.5 list-disc list-inside">
                <li>Example room-fit notes</li>
                <li>Sample rate context</li>
                <li>Family-priority follow-up</li>
              </ul>
            </div>
          </div>

          <div className="text-[11px] text-stone-500 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-sage-600 shrink-0" />
            <span>Zero booking obligations · 100% human support</span>
          </div>
        </div>

        {/* Right column: Lead Form */}
        <div className="md:col-span-3 p-6 sm:p-8 flex flex-col justify-between">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-stone-900 leading-tight">
                Want a family-specific review of this stay?
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 mt-1 leading-relaxed">
                Leave your details below. A family travel specialist can review the stay against your room, budget and child-priority needs.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                  Your Full Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Meera Sharma"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-paper-100 border border-stone-300 text-stone-900 text-sm focus:ring-2 focus:ring-sage-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                  WhatsApp Number <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +91 98765 43210"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-paper-100 border border-stone-300 text-stone-900 text-sm focus:ring-2 focus:ring-sage-500 focus:outline-none"
                  />
                </div>
                <span className="text-[10px] text-stone-500 mt-0.5 block">
                  We use WhatsApp for quick, asynchronous communication—no spam calls.
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                  Email Address <span className="text-stone-400 font-normal">(Optional)</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    placeholder="e.g. meera@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-paper-100 border border-stone-300 text-stone-900 text-sm focus:ring-2 focus:ring-sage-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                  Additional Requests &amp; Notes <span className="text-stone-400 font-normal">(Optional)</span>
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Please check if baby cot fits with an extra bed for the 9-year-old..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full p-3 rounded-xl bg-paper-100 border border-stone-300 text-stone-900 text-xs focus:ring-2 focus:ring-sage-500 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-stone-900 hover:bg-stone-800 text-paper-50 font-bold text-sm transition-all shadow-md hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
            >
              <span>{isSubmitting ? 'Preparing Your Trip Request...' : 'Send My Trip to FamilyStay'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
