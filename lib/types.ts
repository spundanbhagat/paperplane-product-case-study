export type AgeCategory = 'infant' | 'toddler' | 'child' | 'teen';

export interface ChildProfile {
  id: string;
  age: number;
  category: AgeCategory;
}

export type BudgetTierId = 'under-15k' | '15k-25k' | '25k-40k' | '40k-70k' | '70k-plus' | 'flexible';

export interface BudgetTier {
  id: BudgetTierId;
  label: string;
  sublabel: string;
  min: number;
  max: number | null;
}

export type PriorityTag = 
  | 'beach'
  | 'pool'
  | 'great_pool'
  | 'kids_club'
  | 'large_rooms'
  | 'connecting_rooms'
  | 'near_attractions'
  | 'quiet_stay'
  | 'breakfast'
  | 'luxury'
  | 'good_value'
  | 'walkable'
  | 'resort';

export interface PriorityOption {
  id: PriorityTag;
  label: string;
  description: string;
  category: 'comfort' | 'activities' | 'location' | 'amenities';
}

export interface TripPreferences {
  destination: string;
  destinationName: string;
  destinationCountry: string;
  dates: {
    startDate: string;
    endDate: string;
    formatted: string;
    nights: number;
  };
  adults: number;
  children: ChildProfile[];
  budgetTier: BudgetTierId;
  priorities: PriorityTag[];
  customNotes: string;
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  tagline: string;
  description: string;
  image: string;
  indicativePrice: string;
  familyRatingNote: string;
  popularFor: string[];
}

export interface HotelRoomConfig {
  type: string;
  sizeSqm: number;
  maxOccupancy: string;
  connectingRooms: boolean;
  connectingRoomGuarantee: string;
  extraBedAvailable: boolean;
  extraBedCost: string;
  cribAvailable: boolean;
  familyLayoutDescription: string;
  familyNote?: string;
}

export interface HotelKidsClub {
  available: boolean;
  name: string;
  minAge: number;
  maxAge: number;
  complimentary: boolean;
  hours: string;
  highlights: string[];
}

export interface HotelPoolInfo {
  type: string;
  shallowArea: boolean;
  waterslides: boolean;
  splashPad: boolean;
  lifeguardOnDuty: boolean;
  description: string;
}

export interface HotelDiningInfo {
  breakfastIncluded: boolean;
  kidsBuffet: boolean;
  highChairsAvailable: boolean;
  earlyFamilyDinner: boolean;
  description: string;
}

export interface Hotel {
  id: string;
  name: string;
  destination: string;
  country: string;
  city: string;
  area: string;
  indicativeRate: number; // in INR per night
  currency: string;
  heroImage: string;
  images: string[];
  description: string;
  
  // Scoring parameters (0-100)
  roomScore: number;
  locationScore: number;
  kidsScore: number;
  diningScore: number;
  serviceScore: number;
  valueScore: number;

  // Granular features
  roomInfo: HotelRoomConfig;
  kidsClub: HotelKidsClub;
  pool: HotelPoolInfo;
  dining: HotelDiningInfo;
  connectingRooms: boolean;
  beachAccess: boolean;
  strollerFriendly: boolean;
  babysitting: boolean;
  walkableArea: boolean;

  // Editorial Curations
  familyHighlights: string[];
  downsides: string[]; // Radical honesty / trade-offs
  bestFor: string;
  familyBenefits: string[];
  publicComparisonNote: string;
}

export interface MatchDimension {
  name: string;
  key: 'rooms' | 'location' | 'kids' | 'dining' | 'service' | 'value';
  weight: number;
  score: number;
  verdict: string;
  detail: string;
}

export interface MatchResult {
  hotel: Hotel;
  overallScore: number;
  dimensions: MatchDimension[];
  reasonsWhy: string[];
  personalizedFitSummary: string;
  badge?: 'Best overall for your family' | 'Best value' | 'Best resort experience' | 'Top pick for kids';
}

export interface ConciergeInquiry {
  id: string;
  hotelId: string;
  hotelName: string;
  trip: TripPreferences;
  guestName: string;
  whatsapp: string;
  email?: string;
  notes?: string;
  createdAt: string;
}
