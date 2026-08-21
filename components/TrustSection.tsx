'use client';

import React from 'react';
import { Heart, Sparkles } from 'lucide-react';

export default function TrustSection() {
  const points = [
    {
      title: 'Relevance',
      description: 'Do families perceive recommendations as more relevant when child ages and travel priorities are captured upfront?'
    },
    {
      title: 'Confidence',
      description: 'Does explaining why a hotel matches increase confidence compared with a generic filter-first experience?'
    },
    {
      title: 'Conversion',
      description: 'Does a context-first journey increase qualified concierge requests among families who are ready to compare options?'
    }
  ];

  return (
    <section className="py-20 bg-paper-100/40 border-b border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-paper-200 text-stone-700 text-xs font-semibold uppercase tracking-wider mb-3">
            <Heart className="w-3.5 h-3.5 text-terracotta-500 fill-terracotta-500" />
            <span>What this prototype is testing</span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight">
            Family context may change recommendation quality
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {points.map((point, idx) => (
            <div
              key={idx}
              className="bg-paper-50 rounded-2xl p-7 border border-stone-200 shadow-soft flex flex-col justify-between"
            >
              <div className="mb-4 flex items-center gap-2 text-sage-700">
                <Sparkles className="w-4 h-4" />
                <span className="text-[11px] font-bold uppercase tracking-wider">{point.title}</span>
              </div>

              <p className="text-stone-700 text-sm leading-relaxed font-normal">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
