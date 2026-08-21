'use client';

import React from 'react';
import { Sparkles, BadgePercent, MessageSquareHeart, CheckCircle2 } from 'lucide-react';

export default function BenefitCard() {
  const pillars = [
    {
      icon: Sparkles,
      iconBg: 'bg-sage-100 text-sage-700',
      title: 'Family-first recommendations',
      description: 'This prototype explores how child ages, room setup, and travel priorities could be captured earlier so recommendations feel more relevant than a generic hotel list.',
      points: ['Child-age-aware scoring', 'More transparent room-fit reasoning', 'Trade-offs explained rather than hidden']
    },
    {
      icon: BadgePercent,
      iconBg: 'bg-amberGold-100 text-amberGold-600',
      title: 'Illustrative hotel benefits',
      description: 'Sample perks and rate examples are shown to test how families might react to clearer property value framing, without implying real commercial terms.',
      points: ['Example rate context', 'Illustrative perk notes', 'Prototype-only benefit framing']
    },
    {
      icon: MessageSquareHeart,
      iconBg: 'bg-terracotta-100 text-terracotta-600',
      title: 'Human concierge handoff',
      description: 'A high-intent user can move from discovery into a human conversation when the trip is complex enough that direct review would help.',
      points: ['Concierge review request', 'Simplified context handoff', 'No booking claim built into the flow']
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-paper-100/60 border-y border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase font-bold tracking-widest text-sage-700">FamilyStay perspective</span>
          <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-stone-900 tracking-tight mt-2">
            Could family context improve hotel discovery?
          </h2>
          <p className="text-base sm:text-lg text-stone-600 mt-4 leading-relaxed">
            Traditional search is excellent at filtering large inventories, but family suitability often depends on context that generic filters miss.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={idx}
                className="bg-paper-50 rounded-2xl p-8 border border-stone-200 shadow-soft hover:shadow-lift transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className={`w-12 h-12 rounded-xl ${p.iconBg} flex items-center justify-center mb-6`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-editorial text-2xl font-bold text-stone-900 tracking-tight mb-3">
                    {p.title}
                  </h3>
                  <p className="text-stone-600 text-sm leading-relaxed mb-6">
                    {p.description}
                  </p>
                </div>

                <div className="space-y-2.5 pt-4 border-t border-stone-200/80">
                  {p.points.map((pt, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-stone-700">
                      <CheckCircle2 className="w-4 h-4 text-sage-600 shrink-0" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
