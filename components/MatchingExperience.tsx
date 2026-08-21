'use client';

import React, { useState, useEffect } from 'react';
import { useTrip } from '@/lib/tripContext';
import { Plane, Check, Sparkles, Bed, Waves, Compass, Users } from 'lucide-react';

interface MatchingExperienceProps {
  onComplete: () => void;
}

export default function MatchingExperience({ onComplete }: MatchingExperienceProps) {
  const { trip } = useTrip();
  const [stageIndex, setStageIndex] = useState(0);

  const stages = [
    {
      title: 'Understanding your family composition...',
      detail: `Evaluating child-age suitability for ${trip.children.length > 0 ? `${trip.children.length} child(ren) (ages ${trip.children.map(c => c.age).join(', ')})` : 'your family'}`,
      icon: Users
    },
    {
      title: `Auditing ${trip.destinationName} properties...`,
      detail: `Checking room layouts, extra bed policies, and connecting doors for ${trip.adults} adults`,
      icon: Bed
    },
    {
      title: 'Comparing family amenities & pool safety...',
      detail: `Scoring ${trip.priorities.map(p => p.replace('_', ' ')).join(', ')}`,
      icon: Waves
    },
    {
      title: 'Finding your highest-fit matches...',
      detail: 'Calculating deterministic family match scores and exclusive perks',
      icon: Sparkles
    }
  ];

  useEffect(() => {
    const timer1 = setTimeout(() => setStageIndex(1), 700);
    const timer2 = setTimeout(() => setStageIndex(2), 1500);
    const timer3 = setTimeout(() => setStageIndex(3), 2300);
    const timer4 = setTimeout(() => {
      onComplete();
    }, 3100);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [onComplete]);

  const CurrentIcon = stages[stageIndex].icon;

  return (
    <div className="min-h-[65vh] flex flex-col items-center justify-center px-4 py-12 text-center max-w-lg mx-auto animate-fade-in">
      {/* Central Radar Pulse Icon */}
      <div className="relative mb-8">
        <div className="w-24 h-24 rounded-full bg-sage-100 flex items-center justify-center text-sage-700 shadow-md relative z-10">
          <CurrentIcon className="w-10 h-10 transition-all duration-300 transform scale-110" />
        </div>
        {/* Concentric Pulses */}
        <div className="absolute inset-0 rounded-full bg-sage-400/20 animate-ping" />
        <div className="absolute -inset-4 rounded-full bg-sage-300/20 animate-pulse-subtle" />
      </div>

      {/* Progress Message */}
      <div className="space-y-3 mb-10">
        <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-stone-900 leading-tight">
          {stages[stageIndex].title}
        </h3>
        <p className="text-sm text-stone-600 max-w-md mx-auto leading-relaxed">
          {stages[stageIndex].detail}
        </p>
      </div>

      {/* Staged Checklist */}
      <div className="w-full bg-paper-50 rounded-2xl p-5 border border-stone-200 shadow-soft space-y-3 text-left">
        {stages.map((stg, i) => {
          const isDone = i < stageIndex;
          const isCurrent = i === stageIndex;

          return (
            <div
              key={i}
              className={`flex items-center gap-3 text-xs transition-opacity duration-300 ${
                isDone ? 'text-sage-700 font-semibold' : isCurrent ? 'text-stone-900 font-bold' : 'text-stone-400'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                  isDone
                    ? 'bg-sage-600 text-white'
                    : isCurrent
                    ? 'bg-stone-900 text-white animate-pulse'
                    : 'bg-stone-200 text-stone-400'
                }`}
              >
                {isDone ? <Check className="w-3 h-3" /> : <span className="text-[10px]">{i + 1}</span>}
              </div>
              <span className="truncate">{stg.title}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
