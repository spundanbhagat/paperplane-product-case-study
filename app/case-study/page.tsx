'use client';

import React from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Target,
  Lightbulb,
  Sparkles,
  TrendingUp,
  ShieldCheck,
  ArrowRight,
  BarChart2,
  Compass,
  Layers,
  Users,
  MessageSquareText,
  CheckCircle2
} from 'lucide-react';

export default function CaseStudyPage() {
  return (
    <div className="py-12 sm:py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 animate-fade-in text-stone-800">
      <div className="space-y-4 border-b border-stone-200 pb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-terracotta-50 text-terracotta-700 text-xs font-semibold uppercase tracking-wider border border-terracotta-200">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Product Thinking &amp; UX Exploration</span>
        </div>

        <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-stone-900 tracking-tight leading-tight">
          Exploring Family-First Hotel Discovery for Paperplane
        </h1>

        <p className="text-base sm:text-lg text-stone-600 leading-relaxed max-w-3xl">
          What interested me about Paperplane was the idea of reducing hotel-search complexity for families. Rather than simply showing more options, it raised a more interesting product question for me: how do you help a family arrive at a smaller set of genuinely relevant stays?
        </p>

        <p className="text-base sm:text-lg text-stone-600 leading-relaxed max-w-3xl">
          That made me wonder what the discovery experience might look like if family context became part of the recommendation process from the beginning.
        </p>

        <p className="text-base sm:text-lg text-stone-600 leading-relaxed max-w-3xl">
          FamilyStay is a fictional working prototype I built to explore that question.
        </p>

        <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          <strong>Independent case study — not affiliated with, commissioned by, or endorsed by Paperplane.</strong>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-6 text-xs">
          <div>
            <div className="font-bold text-stone-900 mb-2 uppercase tracking-wider">Role</div>
            <p className="text-stone-600">Product exploration · UX thinking · Prototyping</p>
          </div>
          <div>
            <div className="font-bold text-stone-900 mb-2 uppercase tracking-wider">Project type</div>
            <p className="text-stone-600">Independent PM case study</p>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <div className="font-bold text-stone-900 mb-2 uppercase tracking-wider">Platform</div>
            <p className="text-stone-600">Web / mobile prototype</p>
          </div>
        </div>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sage-700">
          <Target className="w-4 h-4" />
          <span>01 — Observation</span>
        </div>
        <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-stone-900">
          The observation
        </h2>
        <div className="bg-paper-100/90 rounded-2xl p-6 border border-stone-200 space-y-3 text-sm leading-relaxed text-stone-700">
          <p>
            Traditional hotel search is excellent at filtering large inventories by price, location, rating and amenities. But family suitability can depend on additional context — such as children&apos;s ages, sleeping arrangements, stroller accessibility, pool suitability and how the family actually intends to spend the trip.
          </p>
          <p>
            This made me wonder whether a destination-first search can still leave families with substantial comparison work, even when they already know what matters to them.
          </p>
          <p>
            Could capturing some of that context earlier produce a smaller, more explainable set of recommendations?
          </p>
          <p>
            That question led to the product hypothesis below.
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sage-700">
          <Lightbulb className="w-4 h-4" />
          <span>02 — Product Hypothesis</span>
        </div>
        <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-stone-900">
          Product hypothesis
        </h2>
        <div className="bg-sage-50/80 rounded-2xl p-6 border border-sage-200/80 text-sm leading-relaxed text-stone-800 space-y-3">
          <p className="font-medium text-sage-950 text-base">
            If family context — including children&apos;s ages, room requirements, budget and travel priorities — is captured before hotel recommendations are shown, and each recommendation explains why it fits that particular family, users may feel more confident evaluating a smaller set of properties and may be more likely to continue to a concierge conversation.
          </p>
          <p className="text-sm text-stone-700">
            This is a hypothesis, not a measured result. It would need to be validated using real user behaviour and qualitative research.
          </p>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sage-700">
          <Layers className="w-4 h-4" />
          <span>03 — What I Built</span>
        </div>
        <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-stone-900">
          What I built
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-paper-50 p-5 rounded-2xl border border-stone-200 shadow-soft space-y-2">
            <span className="font-bold text-stone-900 text-sm block">Conversational Trip Builder</span>
            <p className="text-xs text-stone-600 leading-relaxed">
              Captures destination, dates, adults, exact child ages, budget and family priorities progressively rather than forcing a larger booking form upfront.
            </p>
          </div>

          <div className="bg-paper-50 p-5 rounded-2xl border border-stone-200 shadow-soft space-y-2">
            <span className="font-bold text-stone-900 text-sm block">Explainable Family Match</span>
            <p className="text-xs text-stone-600 leading-relaxed">
              Shows a transparent prototype framework for room, location, kids suitability, value, dining and service rather than hiding the recommendation behind a black box.
            </p>
          </div>

          <div className="bg-paper-50 p-5 rounded-2xl border border-stone-200 shadow-soft space-y-2">
            <span className="font-bold text-stone-900 text-sm block">Honest Trade-offs</span>
            <p className="text-xs text-stone-600 leading-relaxed">
              Surfaces reasons not to choose a hotel as well as reasons to choose it, so the decision feels more grounded and less inflated.
            </p>
          </div>

          <div className="bg-paper-50 p-5 rounded-2xl border border-stone-200 shadow-soft space-y-2">
            <span className="font-bold text-stone-900 text-sm block">Family Comparison</span>
            <p className="text-xs text-stone-600 leading-relaxed">
              Compares properties around decision criteria that matter for travel with kids, not only price or star rating.
            </p>
          </div>

          <div className="bg-paper-50 p-5 rounded-2xl border border-stone-200 shadow-soft space-y-2 sm:col-span-2">
            <span className="font-bold text-stone-900 text-sm block">Human Concierge Handoff</span>
            <p className="text-xs text-stone-600 leading-relaxed">
              Moves high-intent users naturally from recommendation into a human conversation, while making it clear this is a prototype interaction and not a live booking flow.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sage-700">
          <Compass className="w-4 h-4" />
          <span>04 — User Journey</span>
        </div>
        <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-stone-900">
          User journey
        </h2>
        <div className="bg-stone-900 text-paper-100 rounded-3xl p-6 sm:p-8 shadow-xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-stone-300">
            <span>Discover</span>
            <ArrowRight className="w-3.5 h-3.5" />
            <span>Tell us about your family</span>
            <ArrowRight className="w-3.5 h-3.5" />
            <span>Set priorities</span>
            <ArrowRight className="w-3.5 h-3.5" />
            <span>Receive matches</span>
            <ArrowRight className="w-3.5 h-3.5" />
            <span>Understand why</span>
            <ArrowRight className="w-3.5 h-3.5" />
            <span>Compare</span>
            <ArrowRight className="w-3.5 h-3.5" />
            <span>Concierge</span>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sage-700">
          <CheckCircle2 className="w-4 h-4" />
          <span>05 — Assumptions</span>
        </div>
        <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-stone-900">
          Assumptions
        </h2>
        <ul className="space-y-2 text-sm leading-relaxed text-stone-700 list-disc pl-5">
          <li>Families may value relevance over very large inventories.</li>
          <li>Child age may materially change what &ldquo;family friendly&rdquo; means.</li>
          <li>Explainable recommendations may increase trust.</li>
          <li>Users may accept a slightly longer onboarding flow if the resulting recommendations feel meaningfully more relevant.</li>
        </ul>
        <p className="text-sm font-semibold text-stone-900">
          These assumptions require validation.
        </p>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sage-700">
          <BarChart2 className="w-4 h-4" />
          <span>06 — Experiment</span>
        </div>
        <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-stone-900">
          Experiment
        </h2>

        <div className="space-y-6">
          <div className="bg-paper-50 p-5 rounded-2xl border border-stone-200">
            <div className="text-xs uppercase tracking-wider font-bold text-stone-500 mb-2">Control</div>
            <p className="text-sm text-stone-700">Standard destination/property-first discovery.</p>
          </div>

          <div className="bg-paper-50 p-5 rounded-2xl border border-stone-200">
            <div className="text-xs uppercase tracking-wider font-bold text-stone-500 mb-2">Variant</div>
            <p className="text-sm text-stone-700">Family-context-first discovery.</p>
          </div>

          <div className="bg-sage-50/80 p-5 rounded-2xl border border-sage-200">
            <div className="text-xs uppercase tracking-wider font-bold text-sage-800 mb-2">Primary metric</div>
            <p className="text-sm text-stone-800">Completed trip brief → concierge request rate</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-stone-700">
            <div className="bg-paper-100 p-5 rounded-2xl border border-stone-200">
              <div className="text-xs uppercase tracking-wider font-bold text-stone-500 mb-2">Secondary metrics</div>
              <ul className="list-disc pl-5 space-y-1">
                <li>Trip Builder start rate</li>
                <li>Trip Builder completion rate</li>
                <li>Recommendation engagement</li>
                <li>Hotel-detail CTR</li>
              </ul>
            </div>
            <div className="bg-paper-100 p-5 rounded-2xl border border-stone-200">
              <div className="text-xs uppercase tracking-wider font-bold text-stone-500 mb-2">Secondary metrics</div>
              <ul className="list-disc pl-5 space-y-1">
                <li>Comparison usage</li>
                <li>Concierge-request rate</li>
                <li>Time to recommendation</li>
              </ul>
            </div>
          </div>

          <div className="bg-paper-50 p-5 rounded-2xl border border-stone-200">
            <div className="text-xs uppercase tracking-wider font-bold text-stone-500 mb-2">Guardrails</div>
            <ul className="list-disc pl-5 space-y-1 text-sm text-stone-700">
              <li>Form abandonment</li>
              <li>Time required to complete preferences</li>
              <li>Recommendation dissatisfaction</li>
              <li>Users returning to generic browsing</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sage-700">
          <Users className="w-4 h-4" />
          <span>07 — Qualitative Validation</span>
        </div>
        <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-stone-900">
          Qualitative validation
        </h2>
        <p className="text-sm text-stone-700 leading-relaxed">
          I would conduct 5–10 family-traveller interviews, usability testing, post-recommendation relevance rating, abandonment interviews and concierge-team feedback. The goal would be to understand whether the added context felt helpful and whether the final matches felt more relevant than self-directed search.
        </p>
        <div className="bg-paper-50 p-5 rounded-2xl border border-stone-200 space-y-3 text-sm text-stone-700">
          <p><strong>Did these recommendations feel more relevant than searching yourself?</strong></p>
          <p><strong>Was any question unnecessary?</strong></p>
          <p><strong>What information was still missing before you could make a decision?</strong></p>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sage-700">
          <TrendingUp className="w-4 h-4" />
          <span>08 — What I Would Learn Next</span>
        </div>
        <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-stone-900">
          What I would learn next
        </h2>
        <ul className="space-y-2 text-sm leading-relaxed text-stone-700 list-disc pl-5">
          <li>Which preference inputs actually change hotel selection?</li>
          <li>Do exact child ages improve perceived relevance?</li>
          <li>How many recommendations should be shown?</li>
          <li>Does showing downsides increase or decrease trust?</li>
          <li>At what point should a human concierge enter the journey?</li>
          <li>Is the additional onboarding effort justified by higher-quality leads?</li>
        </ul>
      </section>

      <section className="space-y-4" id="disclaimer">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sage-700">
          <ShieldCheck className="w-4 h-4" />
          <span>09 — Limitations</span>
        </div>
        <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-stone-900">
          Limitations
        </h2>
        <div className="bg-paper-100/90 rounded-2xl p-6 border border-stone-200 text-sm leading-relaxed text-stone-700 space-y-3">
          <p>
            This case study was created without access to Paperplane&apos;s internal analytics, customer research, conversion data, hotel inventory or commercial agreements. The product decisions shown here are hypotheses based on publicly observable product behaviour and should not be interpreted as conclusions about Paperplane&apos;s actual users or business performance.
          </p>
          <p>
            Hotel data, rates and recommendation scores in this prototype are illustrative and meant to test product thinking rather than reflect real commercial offers or live hotel inventory.
          </p>
        </div>
      </section>

      <div className="pt-8 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-stone-700 hover:text-stone-900"
        >
          <span>← Back to FamilyStay prototype homepage</span>
        </Link>

        <Link
          href="/trip-builder"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-stone-900 hover:bg-stone-800 text-paper-50 text-xs font-bold shadow-sm transition-all"
        >
          <span>Experience the Trip Builder</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
