'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTrip } from '@/lib/tripContext';
import { POPULAR_DESTINATIONS, BUDGET_TIERS, PRIORITY_OPTIONS } from '@/lib/mockData';
import { PriorityTag, BudgetTierId } from '@/lib/types';
import { analytics } from '@/lib/analytics';
import StepIndicator from './StepIndicator';
import {
  MapPin,
  Calendar,
  Users,
  Baby,
  Plus,
  Minus,
  Check,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  HelpCircle,
  MessageSquare,
  Search
} from 'lucide-react';

interface TripBuilderWizardProps {
  onComplete?: () => void;
}

export default function TripBuilderWizard({ onComplete }: TripBuilderWizardProps) {
  const router = useRouter();
  const {
    trip,
    setDestination,
    setDates,
    setAdults,
    addChild,
    removeChild,
    updateChildAge,
    setBudgetTier,
    togglePriority,
    setCustomNotes
  } = useTrip();

  const [step, setStep] = useState(1);
  const totalSteps = 6;
  const stepNames = [
    'Destination',
    'Travel Dates',
    'Family Composition',
    'Comfort Budget',
    'Family Priorities',
    'Special Requests'
  ];

  // Local state for Step 1 search
  const [destSearch, setDestSearch] = useState('');

  // Local state for Step 2 dates
  const [startDate, setStartDate] = useState(trip.dates.startDate || '2026-10-12');
  const [endDate, setEndDate] = useState(trip.dates.endDate || '2026-10-17');

  const filteredDestinations = POPULAR_DESTINATIONS.filter(d =>
    d.name.toLowerCase().includes(destSearch.toLowerCase()) ||
    d.country.toLowerCase().includes(destSearch.toLowerCase()) ||
    d.tagline.toLowerCase().includes(destSearch.toLowerCase())
  );

  const calculateNights = (start: string, end: string) => {
    try {
      const d1 = new Date(start);
      const d2 = new Date(end);
      const diffTime = Math.abs(d2.getTime() - d1.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays > 0 ? diffDays : 5;
    } catch {
      return 5;
    }
  };

  const formatDateRange = (start: string, end: string) => {
    try {
      const d1 = new Date(start);
      const d2 = new Date(end);
      const options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
      return `${d1.toLocaleDateString('en-US', options)} – ${d2.toLocaleDateString('en-US', options)}`;
    } catch {
      return '12 – 17 October';
    }
  };

  const handleNext = () => {
    if (step === 1) {
      analytics.track('trip_started', { destination: trip.destination });
    } else if (step === 2) {
      const nights = calculateNights(startDate, endDate);
      const formatted = formatDateRange(startDate, endDate);
      setDates(startDate, endDate, formatted, nights);
    } else if (step === 3) {
      analytics.track('family_details_completed', {
        adults: trip.adults,
        childrenCount: trip.children.length,
        ages: trip.children.map(c => c.age)
      });
    } else if (step === 5) {
      analytics.track('preferences_completed', { priorities: trip.priorities });
    }

    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      handleFinalSubmit();
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleFinalSubmit = () => {
    analytics.track('trip_submitted', {
      destination: trip.destination,
      adults: trip.adults,
      children: trip.children.map(c => c.age),
      budget: trip.budgetTier,
      priorities: trip.priorities
    });

    if (onComplete) {
      onComplete();
    } else {
      router.push('/results?matching=true');
    }
  };

  const promptSuggestions = [
    'My younger son is 4 and we’d prefer somewhere close to Universal Studios.',
    'Need guaranteed connecting rooms or a 2-bedroom suite so toddlers can sleep early.',
    'Grandparents are joining us, so ground floor or elevator access is essential.',
    'Looking for a quiet beachfront resort with shallow water and good kids club for ages 6 and 9.'
  ];

  return (
    <div className="w-full max-w-3xl mx-auto bg-paper-50 rounded-3xl border border-stone-200/90 shadow-soft p-6 sm:p-10">
      {/* Visual Step Indicator */}
      <StepIndicator
        currentStep={step}
        totalSteps={totalSteps}
        stepNames={stepNames}
        onStepClick={(s) => setStep(s)}
      />

      {/* STEP 1: DESTINATION */}
      {step === 1 && (
        <div className="space-y-6 animate-fade-in">
          <div className="text-center max-w-xl mx-auto mb-6">
            <span className="text-xs uppercase font-bold tracking-widest text-sage-700">Step 1</span>
            <h2 className="font-editorial text-3xl font-bold text-stone-900 mt-1">
              Where are you dreaming of taking the family?
            </h2>
            <p className="text-sm text-stone-600 mt-2">
              Select one of our evaluated family destinations or search for a specific city.
            </p>
          </div>

          {/* Search Box */}
          <div className="relative max-w-md mx-auto">
            <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              placeholder="Search Singapore, Bali, Phuket, Dubai..."
              value={destSearch}
              onChange={(e) => setDestSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-full bg-paper-100 border border-stone-300 focus:outline-none focus:ring-2 focus:ring-sage-500 text-stone-900 text-sm placeholder:text-stone-400 transition-all"
            />
          </div>

          {/* Destination Tiles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5 pt-2">
            {filteredDestinations.map((dest) => {
              const isSelected = trip.destination === dest.id;
              return (
                <div
                  key={dest.id}
                  onClick={() => setDestination(dest.id, dest.name, dest.country)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between text-left ${
                    isSelected
                      ? 'bg-sage-50/80 border-sage-600 ring-2 ring-sage-600/30 shadow-sm'
                      : 'bg-paper-100/70 border-stone-200 hover:border-stone-300 hover:bg-paper-100'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-[11px] font-semibold uppercase text-stone-500 tracking-wider">
                        {dest.country}
                      </div>
                      <div className="font-editorial text-lg font-bold text-stone-900">
                        {dest.name}
                      </div>
                    </div>
                    {isSelected && (
                      <div className="w-5 h-5 rounded-full bg-sage-600 text-white flex items-center justify-center">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </div>
                  <div className="mt-2 text-xs text-stone-600 line-clamp-2">
                    {dest.tagline}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* STEP 2: DATES */}
      {step === 2 && (
        <div className="space-y-6 animate-fade-in">
          <div className="text-center max-w-xl mx-auto mb-6">
            <span className="text-xs uppercase font-bold tracking-widest text-sage-700">Step 2</span>
            <h2 className="font-editorial text-3xl font-bold text-stone-900 mt-1">
              When are you travelling?
            </h2>
            <p className="text-sm text-stone-600 mt-2">
              Select your travel window. School holiday periods and seasonal weather are factored into matching.
            </p>
          </div>

          <div className="max-w-md mx-auto bg-paper-100/90 rounded-2xl p-6 border border-stone-200 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                  Check-in Date
                </label>
                <div className="relative">
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-paper-50 border border-stone-300 text-stone-900 text-sm font-medium focus:ring-2 focus:ring-sage-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                  Check-out Date
                </label>
                <div className="relative">
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-paper-50 border border-stone-300 text-stone-900 text-sm font-medium focus:ring-2 focus:ring-sage-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="bg-sage-50/90 rounded-xl p-3.5 border border-sage-200/80 flex items-center justify-between text-xs text-sage-800">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-sage-600" />
                <span>
                  <strong>{calculateNights(startDate, endDate)} Nights</strong> ({formatDateRange(startDate, endDate)})
                </span>
              </div>
              <span className="font-semibold text-sage-700">Flexible dates</span>
            </div>
          </div>

          {/* Quick preset vacation suggestions */}
          <div className="max-w-md mx-auto pt-2">
            <span className="text-xs text-stone-500 block mb-2 font-medium">Quick Holiday Presets:</span>
            <div className="flex flex-wrap gap-2">
              {[
                { label: 'Autumn Break (Oct 12–17)', start: '2026-10-12', end: '2026-10-17' },
                { label: 'Diwali Holiday (Nov 01–06)', start: '2026-11-01', end: '2026-11-06' },
                { label: 'Winter Holidays (Dec 22–28)', start: '2026-12-22', end: '2026-12-28' }
              ].map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setStartDate(preset.start);
                    setEndDate(preset.end);
                  }}
                  className="text-xs px-3 py-1.5 rounded-full bg-paper-200/80 hover:bg-paper-300 text-stone-700 transition-colors"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* STEP 3: FAMILY PROFILE (WHO IS COMING) */}
      {step === 3 && (
        <div className="space-y-6 animate-fade-in">
          <div className="text-center max-w-xl mx-auto mb-6">
            <span className="text-xs uppercase font-bold tracking-widest text-sage-700">Step 3</span>
            <h2 className="font-editorial text-3xl font-bold text-stone-900 mt-1">
              Who is travelling with you?
            </h2>
            <p className="text-sm text-stone-600 mt-2">
              Exact child ages are critical because hotel suitability changes dramatically from toddlers to teens.
            </p>
          </div>

          <div className="max-w-xl mx-auto space-y-6">
            {/* Adults Counter */}
            <div className="bg-paper-100/80 rounded-2xl p-5 border border-stone-200 flex items-center justify-between">
              <div>
                <span className="font-editorial text-lg font-bold text-stone-900 block">Adults</span>
                <span className="text-xs text-stone-500">Age 18 and older</span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setAdults(Math.max(1, trip.adults - 1))}
                  disabled={trip.adults <= 1}
                  className="w-9 h-9 rounded-full bg-paper-50 border border-stone-300 flex items-center justify-center text-stone-700 hover:bg-paper-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-editorial text-xl font-bold text-stone-900 w-6 text-center">
                  {trip.adults}
                </span>
                <button
                  onClick={() => setAdults(Math.min(6, trip.adults + 1))}
                  disabled={trip.adults >= 6}
                  className="w-9 h-9 rounded-full bg-paper-50 border border-stone-300 flex items-center justify-center text-stone-700 hover:bg-paper-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Children Section */}
            <div className="bg-paper-100/80 rounded-2xl p-5 border border-stone-200 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-editorial text-lg font-bold text-stone-900 block">Children</span>
                  <span className="text-xs text-stone-500">Ages 0 to 17</span>
                </div>
                <button
                  type="button"
                  onClick={() => addChild(trip.children.length === 0 ? 5 : 8)}
                  disabled={trip.children.length >= 4}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-sage-600 hover:bg-sage-700 text-white text-xs font-semibold shadow-xs disabled:opacity-50 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Child</span>
                </button>
              </div>

              {trip.children.length === 0 ? (
                <div className="text-center py-6 border-2 border-dashed border-stone-300 rounded-xl">
                  <Baby className="w-7 h-7 mx-auto text-stone-400 mb-1" />
                  <p className="text-xs text-stone-500 font-medium">No children added yet. Click &quot;Add Child&quot; to specify ages.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {trip.children.map((child, idx) => {
                    const getAgeBadge = (age: number) => {
                      if (age <= 2) return { label: 'Infant (Crib / Stroller)', color: 'bg-blue-100 text-blue-800' };
                      if (age <= 4) return { label: 'Toddler (Splash pool)', color: 'bg-amber-100 text-amber-800' };
                      if (age <= 11) return { label: 'Child (Kids Club / Slides)', color: 'bg-emerald-100 text-emerald-800' };
                      return { label: 'Teen (Space / Lounge)', color: 'bg-purple-100 text-purple-800' };
                    };
                    const badge = getAgeBadge(child.age);

                    return (
                      <div
                        key={child.id}
                        className="bg-paper-50 rounded-xl p-3.5 border border-stone-200 shadow-xs flex flex-col justify-between space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-stone-900">
                            Child #{idx + 1}
                          </span>
                          <button
                            onClick={() => removeChild(child.id)}
                            className="text-stone-400 hover:text-red-600 text-xs transition-colors"
                            title="Remove child"
                          >
                            Remove
                          </button>
                        </div>

                        <div className="flex items-center justify-between gap-3">
                          <span className="text-xs text-stone-600">Exact Age:</span>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateChildAge(child.id, Math.max(0, child.age - 1))}
                              className="w-7 h-7 rounded-full bg-paper-200 flex items-center justify-center text-stone-700 hover:bg-paper-300"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="font-bold text-stone-900 w-8 text-center text-sm">
                              {child.age} yr{child.age === 1 ? '' : 's'}
                            </span>
                            <button
                              onClick={() => updateChildAge(child.id, Math.min(17, child.age + 1))}
                              className="w-7 h-7 rounded-full bg-paper-200 flex items-center justify-center text-stone-700 hover:bg-paper-300"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>

                        <div className={`text-[10px] font-semibold px-2 py-0.5 rounded-md ${badge.color} text-center`}>
                          {badge.label}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* STEP 4: COMFORT BUDGET */}
      {step === 4 && (
        <div className="space-y-6 animate-fade-in">
          <div className="text-center max-w-xl mx-auto mb-6">
            <span className="text-xs uppercase font-bold tracking-widest text-sage-700">Step 4</span>
            <h2 className="font-editorial text-3xl font-bold text-stone-900 mt-1">
              What is comfortable for you per night?
            </h2>
            <p className="text-sm text-stone-600 mt-2">
              We focus on genuine value rather than upselling. Select your target nightly room comfort range.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5 max-w-2xl mx-auto">
            {BUDGET_TIERS.map((tier) => {
              const isSelected = trip.budgetTier === tier.id;
              return (
                <div
                  key={tier.id}
                  onClick={() => setBudgetTier(tier.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-sage-50/80 border-sage-600 ring-2 ring-sage-600/30 shadow-sm'
                      : 'bg-paper-100/70 border-stone-200 hover:border-stone-300 hover:bg-paper-100'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-editorial text-xl font-bold text-stone-900">
                      {tier.label}
                    </span>
                    {isSelected && (
                      <div className="w-5 h-5 rounded-full bg-sage-600 text-white flex items-center justify-center">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </div>
                  <span className="text-xs text-stone-500 font-medium">
                    {tier.sublabel}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* STEP 5: WHAT MATTERS MOST (UP TO 4) */}
      {step === 5 && (
        <div className="space-y-6 animate-fade-in">
          <div className="text-center max-w-xl mx-auto mb-4">
            <span className="text-xs uppercase font-bold tracking-widest text-sage-700">Step 5</span>
            <h2 className="font-editorial text-3xl font-bold text-stone-900 mt-1">
              What matters most to your family?
            </h2>
            <p className="text-sm text-stone-600 mt-2">
              Select up to <strong>4 priorities</strong> to help our deterministic model tailor property scores.
            </p>
            <div className="mt-2 text-xs font-semibold text-sage-700 bg-sage-50 inline-block px-3 py-1 rounded-full border border-sage-200">
              {trip.priorities.length} of 4 selected
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {PRIORITY_OPTIONS.map((opt) => {
              const isSelected = trip.priorities.includes(opt.id);
              return (
                <div
                  key={opt.id}
                  onClick={() => togglePriority(opt.id)}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-sage-600 text-white border-sage-700 shadow-sm'
                      : 'bg-paper-100/80 border-stone-200 hover:border-stone-300 text-stone-900'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-semibold text-sm leading-tight">{opt.label}</span>
                    {isSelected && <Check className="w-4 h-4 text-paper-50 shrink-0" />}
                  </div>
                  <p className={`text-[11px] leading-snug ${isSelected ? 'text-sage-100' : 'text-stone-500'}`}>
                    {opt.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* STEP 6: SPECIAL REQUESTS / FREE TEXT NOTES */}
      {step === 6 && (
        <div className="space-y-6 animate-fade-in">
          <div className="text-center max-w-xl mx-auto mb-6">
            <span className="text-xs uppercase font-bold tracking-widest text-sage-700">Step 6 (Optional)</span>
            <h2 className="font-editorial text-3xl font-bold text-stone-900 mt-1">
              Anything else we should know?
            </h2>
            <p className="text-sm text-stone-600 mt-2">
              Tell our match engine and human concierge about toddler nap schedules, theme park plans, or dietary needs.
            </p>
          </div>

          <div className="max-w-xl mx-auto space-y-4">
            <textarea
              rows={4}
              value={trip.customNotes}
              onChange={(e) => setCustomNotes(e.target.value)}
              placeholder="e.g. My younger son is 4 and we'd prefer somewhere close to Universal Studios with calm swimming areas..."
              className="w-full p-4 rounded-2xl bg-paper-100 border border-stone-300 focus:outline-none focus:ring-2 focus:ring-sage-500 text-stone-900 text-sm placeholder:text-stone-400"
            />

            <div>
              <span className="text-xs font-semibold text-stone-500 block mb-2">Click to add common family notes:</span>
              <div className="flex flex-col gap-2">
                {promptSuggestions.map((prompt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCustomNotes(prompt)}
                    className="text-left text-xs p-2.5 rounded-xl bg-paper-100/60 hover:bg-paper-200/90 text-stone-700 border border-stone-200 transition-colors flex items-start gap-2"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-sage-600 shrink-0 mt-0.5" />
                    <span>&ldquo;{prompt}&rdquo;</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER ACTIONS */}
      <div className="flex items-center justify-between pt-8 mt-8 border-t border-stone-200/80">
        {step > 1 ? (
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-stone-700 hover:text-stone-900 hover:bg-stone-200/60 text-sm font-semibold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
        ) : (
          <div />
        )}

        <button
          type="button"
          onClick={handleNext}
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-stone-900 hover:bg-stone-800 text-paper-50 font-bold text-sm transition-all duration-200 shadow-md hover:scale-[1.02] active:scale-[0.98]"
        >
          <span>{step === totalSteps ? 'Find Our Matches' : 'Continue'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
