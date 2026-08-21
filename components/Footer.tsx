'use client';

import React from 'react';
import Link from 'next/link';
import { Compass, BookOpen, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-paper-100 pt-16 pb-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-stone-800">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-sage-600 flex items-center justify-center text-white shadow-sm">
                <Compass className="w-4 h-4" />
              </div>
              <span className="font-editorial text-2xl font-bold tracking-tight text-white">
                FamilyStay
              </span>
            </div>
            <p className="text-stone-400 text-xs sm:text-sm max-w-md leading-relaxed font-normal">
              A fictional family-hotel discovery prototype created for an independent Product Management case study.
            </p>
            <div className="pt-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-stone-800 text-stone-300 text-xs border border-stone-700">
                <ShieldCheck className="w-3.5 h-3.5 text-sage-400" />
                <span>Product case study by Spundan Bhagat</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-editorial text-base font-bold text-white mb-4">Links</h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li><Link href="/case-study" className="hover:text-white transition-colors">Product Thinking</Link></li>
              <li><a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">GitHub</a></li>
              <li><Link href="/case-study#disclaimer" className="hover:text-white transition-colors">Disclaimer</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-editorial text-base font-bold text-white mb-4">Case Study</h4>
            <div className="space-y-3 text-xs text-stone-400">
              <p className="leading-relaxed">
                An independent prototype exploring whether family context can make hotel discovery feel more relevant and easier to evaluate.
              </p>
              <Link href="/case-study" className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-terracotta-600 hover:bg-terracotta-700 text-white font-semibold transition-all">
                <BookOpen className="w-3.5 h-3.5" />
                <span>View Product Thinking</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>© {new Date().getFullYear()} FamilyStay prototype case study.</p>
          <div className="flex items-center gap-4">
            <Link href="/case-study" className="hover:text-stone-300 transition-colors">Product Thinking</Link>
            <span>·</span>
            <Link href="/trip-builder" className="hover:text-stone-300 transition-colors">Trip Builder</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
