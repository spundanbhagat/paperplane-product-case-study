'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { TripPreferences, ChildProfile, BudgetTierId, PriorityTag } from './types';
import { analytics } from './analytics';

const DEFAULT_TRIP: TripPreferences = {
  destination: 'singapore',
  destinationName: 'Singapore',
  destinationCountry: 'Singapore',
  dates: {
    startDate: '2026-10-12',
    endDate: '2026-10-17',
    formatted: '12 – 17 October',
    nights: 5
  },
  adults: 2,
  children: [
    { id: 'child-1', age: 5, category: 'child' },
    { id: 'child-2', age: 9, category: 'child' }
  ],
  budgetTier: '25k-40k',
  priorities: ['great_pool', 'kids_club', 'connecting_rooms'],
  customNotes: 'We have two kids (5 and 9) and would love a room layout where we can keep an eye on them while having separate sleeping spaces.'
};

const TRIP_STORAGE_KEY = 'familystay_active_trip';
const COMPARE_STORAGE_KEY = 'familystay_compare_hotels';

interface TripContextType {
  trip: TripPreferences;
  updateTrip: (partial: Partial<TripPreferences>) => void;
  setDestination: (id: string, name: string, country: string) => void;
  setDates: (startDate: string, endDate: string, formatted: string, nights: number) => void;
  setAdults: (count: number) => void;
  setChildren: (children: ChildProfile[]) => void;
  addChild: (age?: number) => void;
  removeChild: (id: string) => void;
  updateChildAge: (id: string, age: number) => void;
  setBudgetTier: (tier: BudgetTierId) => void;
  togglePriority: (tag: PriorityTag) => void;
  setCustomNotes: (notes: string) => void;
  resetTrip: () => void;
  
  // Comparison
  comparedHotelIds: string[];
  toggleCompareHotel: (hotelId: string) => void;
  removeFromCompare: (hotelId: string) => void;
  clearCompare: () => void;

  // Selected hotel for concierge
  selectedHotelId: string | null;
  setSelectedHotelId: (id: string | null) => void;

  // State flags
  isCustomized: boolean;
}

const TripContext = createContext<TripContextType | undefined>(undefined);

export function TripProvider({ children }: { children: React.ReactNode }) {
  const [trip, setTrip] = useState<TripPreferences>(DEFAULT_TRIP);
  const [isCustomized, setIsCustomized] = useState<boolean>(false);
  const [comparedHotelIds, setComparedHotelIds] = useState<string[]>([]);
  const [selectedHotelId, setSelectedHotelId] = useState<string | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const storedTrip = localStorage.getItem(TRIP_STORAGE_KEY);
      if (storedTrip) {
        setTrip(JSON.parse(storedTrip));
        setIsCustomized(true);
      }
      const storedCompare = localStorage.getItem(COMPARE_STORAGE_KEY);
      if (storedCompare) {
        setComparedHotelIds(JSON.parse(storedCompare));
      }
    } catch (e) {
      console.warn('LocalStorage load error', e);
    }
  }, []);

  // Save changes
  const saveTrip = (newTrip: TripPreferences) => {
    setTrip(newTrip);
    setIsCustomized(true);
    try {
      localStorage.setItem(TRIP_STORAGE_KEY, JSON.stringify(newTrip));
    } catch (e) {}
  };

  const updateTrip = (partial: Partial<TripPreferences>) => {
    saveTrip({ ...trip, ...partial });
  };

  const setDestination = (destination: string, destinationName: string, destinationCountry: string) => {
    analytics.track('destination_selected', { destination, destinationName });
    saveTrip({ ...trip, destination, destinationName, destinationCountry });
  };

  const setDates = (startDate: string, endDate: string, formatted: string, nights: number) => {
    saveTrip({
      ...trip,
      dates: { startDate, endDate, formatted, nights }
    });
  };

  const setAdults = (adults: number) => {
    saveTrip({ ...trip, adults });
  };

  const setChildren = (children: ChildProfile[]) => {
    analytics.track('family_details_completed', { adults: trip.adults, childrenCount: children.length, ages: children.map(c => c.age) });
    saveTrip({ ...trip, children });
  };

  const addChild = (age: number = 6) => {
    const category: import('./types').AgeCategory = age <= 2 ? 'infant' : age <= 4 ? 'toddler' : age <= 12 ? 'child' : 'teen';
    const newChild: ChildProfile = {
      id: `child-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
      age,
      category
    };
    const updated = [...trip.children, newChild];
    setChildren(updated);
  };

  const removeChild = (id: string) => {
    const updated = trip.children.filter(c => c.id !== id);
    setChildren(updated);
  };

  const updateChildAge = (id: string, age: number) => {
    const category: import('./types').AgeCategory = age <= 2 ? 'infant' : age <= 4 ? 'toddler' : age <= 12 ? 'child' : 'teen';
    const updated: ChildProfile[] = trip.children.map(c => c.id === id ? { ...c, age, category } : c);
    setChildren(updated);
  };

  const setBudgetTier = (budgetTier: BudgetTierId) => {
    saveTrip({ ...trip, budgetTier });
  };

  const togglePriority = (tag: PriorityTag) => {
    let updated: PriorityTag[];
    if (trip.priorities.includes(tag)) {
      updated = trip.priorities.filter(p => p !== tag);
    } else {
      if (trip.priorities.length >= 4) {
        // limit to 4
        updated = [...trip.priorities.slice(1), tag];
      } else {
        updated = [...trip.priorities, tag];
      }
    }
    analytics.track('preferences_completed', { priorities: updated });
    saveTrip({ ...trip, priorities: updated });
  };

  const setCustomNotes = (customNotes: string) => {
    saveTrip({ ...trip, customNotes });
  };

  const resetTrip = () => {
    saveTrip(DEFAULT_TRIP);
    setIsCustomized(false);
  };

  // Compare functions
  const toggleCompareHotel = (hotelId: string) => {
    let next: string[];
    if (comparedHotelIds.includes(hotelId)) {
      next = comparedHotelIds.filter(id => id !== hotelId);
    } else {
      if (comparedHotelIds.length >= 3) {
        next = [...comparedHotelIds.slice(1), hotelId];
      } else {
        next = [...comparedHotelIds, hotelId];
      }
      analytics.track('hotel_compared', { hotelId, count: next.length });
    }
    setComparedHotelIds(next);
    try {
      localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(next));
    } catch (e) {}
  };

  const removeFromCompare = (hotelId: string) => {
    const next = comparedHotelIds.filter(id => id !== hotelId);
    setComparedHotelIds(next);
    try {
      localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(next));
    } catch (e) {}
  };

  const clearCompare = () => {
    setComparedHotelIds([]);
    try {
      localStorage.removeItem(COMPARE_STORAGE_KEY);
    } catch (e) {}
  };

  return (
    <TripContext.Provider
      value={{
        trip,
        updateTrip,
        setDestination,
        setDates,
        setAdults,
        setChildren,
        addChild,
        removeChild,
        updateChildAge,
        setBudgetTier,
        togglePriority,
        setCustomNotes,
        resetTrip,
        comparedHotelIds,
        toggleCompareHotel,
        removeFromCompare,
        clearCompare,
        selectedHotelId,
        setSelectedHotelId,
        isCustomized
      }}
    >
      {children}
    </TripContext.Provider>
  );
}

export function useTrip() {
  const context = useContext(TripContext);
  if (!context) {
    throw new Error('useTrip must be used within a TripProvider');
  }
  return context;
}
