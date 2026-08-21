'use client';

import React from 'react';
import { MatchResult, TripPreferences } from '@/lib/types';
import { X, Sparkles, HelpCircle, Check, Info, ShieldCheck } from 'lucide-react';

interface MatchBreakdownModalProps {
  match: MatchResult | null;
  trip: TripPreferences;
  onClose: () => void;
}

export default function MatchBreakdownModal({ match, trip, onClose }: MatchBreakdownModalProps) {
  if (!match) return null;

  const { hotel, overallScore, dimensions, personalizedFitSummary } = match;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/60 backdrop-blur-sm animate-fade-in">
      <div
        className="relative w-full max-w-2xl bg-paper-50 rounded-3xl border border-stone-200 shadow-modal p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-4 border-b border-stone-200">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-sage-50 text-sage-700 text-xs font-semibold uppercase tracking-wider mb-2 border border-sage-200">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Transparent Match Scoring</span>
            </div>
            <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-stone-900 leading-tight">
              Why this is a {overallScore}% Family Match
            </h3>
            <p className="text-xs sm:text-sm text-stone-500 mt-1">
              {hotel.name} · {hotel.city}, {hotel.country}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-stone-400 hover:text-stone-900 hover:bg-stone-200/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Personalized Fit Note */}
        <div className="my-6 p-4 rounded-2xl bg-sage-50/90 border border-sage-200/80 text-xs text-stone-700 leading-relaxed">
          <span className="font-bold text-sage-900 block mb-1">Tailored for your family:</span>
          {personalizedFitSummary}
        </div>

        {/* Dimension by Dimension Breakdown */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">
            6-Dimension Family Audit:
          </h4>

          {dimensions.map((dim, idx) => {
            const barColor =
              dim.score >= 94
                ? 'bg-sage-600'
                : dim.score >= 88
                ? 'bg-amberGold-500'
                : 'bg-terracotta-500';

            return (
              <div
                key={idx}
                className="bg-paper-100/70 p-4 rounded-2xl border border-stone-200 space-y-2"
              >
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-stone-900">{dim.name}</span>
                    <span className="text-[10px] text-stone-500 font-semibold bg-paper-200 px-2 py-0.5 rounded-full">
                      Weight: {dim.weight}%
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-editorial text-sm font-bold text-stone-900">
                      {dim.score}/100
                    </span>
                    <span className="text-[11px] font-semibold text-sage-700 bg-sage-100 px-2 py-0.5 rounded-md">
                      {dim.verdict}
                    </span>
                  </div>
                </div>

                {/* Progress Meter Bar */}
                <div className="w-full h-2 bg-stone-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${barColor} rounded-full transition-all duration-500`}
                    style={{ width: `${dim.score}%` }}
                  />
                </div>

                <p className="text-[11px] text-stone-600 leading-snug">
                  {dim.detail}
                </p>
              </div>
            );
          })}
        </div>

        {/* Explainability footer note */}
        <div className="mt-6 pt-4 border-t border-stone-200 text-[11px] text-stone-500 flex items-start gap-2">
          <Info className="w-4 h-4 text-stone-400 shrink-0 mt-0.5" />
          <span>
            This score is an illustrative prototype framework for exploring family-fit logic. It is not Paperplane&apos;s actual recommendation algorithm and should be treated as a design hypothesis.
          </span>
        </div>

        {/* Close CTA */}
        <div className="mt-6 text-right">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-full bg-stone-900 hover:bg-stone-800 text-paper-50 text-xs font-bold shadow-sm"
          >
            Got it, close
          </button>
        </div>
      </div>
    </div>
  );
}
