'use client';

import React, { useState, useEffect } from 'react';
import { analytics, AnalyticsEvent } from '@/lib/analytics';
import { Activity, X, Trash2, ChevronRight, BarChart3 } from 'lucide-react';

export default function DevAnalyticsDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const [events, setEvents] = useState<AnalyticsEvent[]>([]);

  useEffect(() => {
    setEvents(analytics.getEvents());
    const unsubscribe = analytics.subscribe((updated) => {
      setEvents(updated);
    });
    return () => unsubscribe();
  }, []);

  return (
    <>
      {/* Floating Trigger Pill */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 z-40 bg-stone-900/90 hover:bg-stone-900 text-paper-100 text-xs font-semibold px-3 py-2 rounded-full border border-stone-700 shadow-lg backdrop-blur-md flex items-center gap-2 transition-all hover:scale-105"
        title="View live tracked product events"
      >
        <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
        <span>Analytics ({events.length})</span>
      </button>

      {/* Drawer Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-stone-950/40 backdrop-blur-xs animate-fade-in">
          <div
            className="w-full max-w-md bg-stone-900 text-paper-100 h-full p-6 shadow-2xl flex flex-col justify-between border-l border-stone-800"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-stone-800">
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-sage-400" />
                  <h3 className="font-editorial text-lg font-bold text-white">
                    Live Funnel Events
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => analytics.clear()}
                    className="p-1.5 rounded-lg text-stone-400 hover:text-red-400 hover:bg-stone-800 transition-colors"
                    title="Clear events"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-1.5 rounded-lg text-stone-400 hover:text-white hover:bg-stone-800 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="py-2 text-[11px] text-stone-400">
                Events instrumented across the user journey. Also logged to browser console.
              </div>
            </div>

            {/* Event List */}
            <div className="flex-1 overflow-y-auto space-y-2 py-4 pr-1">
              {events.length === 0 ? (
                <div className="text-center py-12 text-stone-500 text-xs">
                  No events logged yet. Navigate the prototype to trigger funnel events.
                </div>
              ) : (
                events.map((evt) => (
                  <div
                    key={evt.id}
                    className="bg-stone-800/80 rounded-xl p-3 border border-stone-700/60 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-emerald-400 font-semibold text-[11px]">
                        {evt.eventName}
                      </span>
                      <span className="text-[10px] text-stone-400 font-mono">
                        {evt.timestamp}
                      </span>
                    </div>

                    {evt.properties && Object.keys(evt.properties).length > 0 && (
                      <pre className="text-[10px] font-mono text-stone-300 bg-stone-950/60 p-2 rounded-lg overflow-x-auto">
                        {JSON.stringify(evt.properties, null, 2)}
                      </pre>
                    )}
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="pt-4 border-t border-stone-800 text-[11px] text-stone-400 flex items-center justify-between">
              <span>Prototype instrumentation</span>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white hover:underline"
              >
                Close Drawer
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
