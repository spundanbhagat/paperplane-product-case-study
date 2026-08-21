'use client';

import React from 'react';
import TripBuilderWizard from '@/components/TripBuilder/TripBuilderWizard';
import { ShieldCheck, Sparkles } from 'lucide-react';

export default function TripBuilderPage() {
  return (
    <div className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 min-h-[80vh] flex flex-col justify-center">
      <div className="max-w-4xl mx-auto w-full">
        {/* Header summary */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sage-50 text-sage-700 text-xs font-semibold uppercase tracking-wider mb-2 border border-sage-200">
            <Sparkles className="w-3.5 h-3.5 text-sage-600" />
            <span>Conversational Trip Builder</span>
          </div>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight">
            Tell us about your family’s upcoming trip
          </h1>
          <p className="text-stone-600 text-xs sm:text-sm mt-1 max-w-lg mx-auto">
            Step-by-step discovery designed to match hotels to your exact child ages and room layout needs.
          </p>
        </div>

        {/* Multi-step Form Wizard */}
        <TripBuilderWizard />
      </div>
    </div>
  );
}
