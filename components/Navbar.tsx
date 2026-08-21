'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useTrip } from '@/lib/tripContext';
import { analytics } from '@/lib/analytics';
import { Compass, Menu, X, ArrowRight, BookOpen } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { trip, isCustomized, comparedHotelIds } = useTrip();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handlePlanClick = () => {
    analytics.track('homepage_cta_clicked', { source: 'navbar' });
    router.push('/trip-builder');
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'bg-[#FAF7F2]/90 backdrop-blur-md border-b border-stone-200/80 shadow-xs'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link
            href="/"
            className="flex items-center gap-2.5 group"
            onClick={() => analytics.track('homepage_cta_clicked', { source: 'logo' })}
          >
            <div className="w-10 h-10 rounded-full bg-sage-600 flex items-center justify-center text-paper-50 transition-transform group-hover:scale-105 duration-200 shadow-sm">
              <Compass className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-editorial text-2xl font-bold tracking-tight text-stone-900 leading-none">
                FamilyStay
              </span>
              <span className="text-[10px] uppercase tracking-widest text-stone-500 font-semibold mt-0.5">
                Family-first hotel discovery
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="/#destinations" className="text-sm font-medium text-stone-700 hover:text-sage-700 transition-colors">Destinations</Link>
            <Link href="/#how-it-works" className="text-sm font-medium text-stone-700 hover:text-sage-700 transition-colors">How it works</Link>
            <Link href="/#family-standard" className="text-sm font-medium text-stone-700 hover:text-sage-700 transition-colors">The Family Standard</Link>
            <Link href="/case-study" className="text-sm font-medium text-terracotta-600 hover:text-terracotta-700 flex items-center gap-1.5 transition-colors bg-terracotta-50 px-2.5 py-1 rounded-full border border-terracotta-200/60">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Product Thinking</span>
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            {comparedHotelIds.length > 0 && (
              <Link href="/compare" className="text-xs font-semibold text-stone-700 bg-stone-100 hover:bg-stone-200 px-3 py-1.5 rounded-full flex items-center gap-1.5 transition-colors border border-stone-200">
                <span>Compare</span>
                <span className="w-4 h-4 rounded-full bg-sage-600 text-white flex items-center justify-center text-[10px]">{comparedHotelIds.length}</span>
              </Link>
            )}

            {isCustomized && pathname !== '/trip-builder' && (
              <Link href="/results" className="text-xs text-stone-600 bg-paper-200/70 hover:bg-paper-300/80 px-3 py-1.5 rounded-full flex items-center gap-2 border border-stone-300/60 transition-colors">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="font-medium text-stone-900">{trip.destinationName}</span>
                <span className="text-stone-500">· {trip.adults}A, {trip.children.length}C</span>
              </Link>
            )}

            <button onClick={handlePlanClick} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-stone-900 hover:bg-stone-800 text-paper-50 text-sm font-semibold transition-all duration-200 shadow-sm hover:shadow hover:scale-[1.02] active:scale-[0.98]">
              <span>{isCustomized ? 'Update Trip' : 'Plan a Trip'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex md:hidden items-center gap-2">
            {comparedHotelIds.length > 0 && (
              <Link href="/compare" className="text-xs font-semibold text-stone-700 bg-stone-100 px-2.5 py-1 rounded-full flex items-center gap-1">
                <span>Compare</span>
                <span className="w-4 h-4 rounded-full bg-sage-600 text-white flex items-center justify-center text-[10px]">{comparedHotelIds.length}</span>
              </Link>
            )}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 rounded-lg text-stone-700 hover:text-stone-900 hover:bg-stone-200/60 focus:outline-none" aria-label="Toggle menu">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-paper-50 border-b border-stone-200 px-6 py-6 space-y-4 shadow-lg animate-fade-in">
          {isCustomized && (
            <div className="bg-paper-100 p-3 rounded-xl border border-stone-200 flex items-center justify-between text-xs">
              <div>
                <span className="font-semibold text-stone-900 block">{trip.destinationName}</span>
                <span className="text-stone-500">{trip.dates.formatted} · {trip.adults} Adults, {trip.children.length} Kids</span>
              </div>
              <Link href="/results" onClick={() => setMobileMenuOpen(false)} className="text-sage-700 font-semibold hover:underline">View Matches</Link>
            </div>
          )}

          <div className="flex flex-col space-y-3 pt-2 text-base font-medium text-stone-800">
            <Link href="/#destinations" onClick={() => setMobileMenuOpen(false)} className="hover:text-sage-700 py-1">Destinations</Link>
            <Link href="/#how-it-works" onClick={() => setMobileMenuOpen(false)} className="hover:text-sage-700 py-1">How it works</Link>
            <Link href="/#family-standard" onClick={() => setMobileMenuOpen(false)} className="hover:text-sage-700 py-1">The Family Standard</Link>
            <Link href="/case-study" onClick={() => setMobileMenuOpen(false)} className="text-terracotta-600 font-semibold py-1 flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              <span>Product Thinking (PM Case Study)</span>
            </Link>
          </div>

          <div className="pt-4 border-t border-stone-200">
            <button onClick={handlePlanClick} className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-stone-900 text-paper-50 font-semibold text-sm shadow-md">
              <span>{isCustomized ? 'Update Trip Builder' : 'Find My Family Stay'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
