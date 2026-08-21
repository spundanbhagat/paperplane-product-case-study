import { Destination, Hotel, PriorityOption, BudgetTier } from './types';

export const POPULAR_DESTINATIONS: Destination[] = [
  {
    id: 'singapore',
    name: 'Singapore',
    country: 'Singapore',
    tagline: 'World-class zoo, botanical gardens, and effortless stroller-friendly transit.',
    description: 'Ultra-safe, spotless, and incredibly seamless for families with toddlers and school-age kids. MRT stations have elevators everywhere and world-class attractions.',
    image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1200&q=80',
    indicativePrice: '₹22,000 / night',
    familyRatingNote: '9.4/10 Family Infrastructure',
    popularFor: ['Sentosa Beaches', 'Gardens by the Bay', 'Night Safari', 'Universal Studios']
  },
  {
    id: 'bali',
    name: 'Bali',
    country: 'Indonesia',
    tagline: 'Sprawling private pool villas, gentle surf lagoons, and warm Balinese hospitality.',
    description: 'Nusa Dua offers calm, swimmable shallow beaches while Ubud delivers lush nature walks. Exceptional value for multi-room villas and attentive family caretakers.',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
    indicativePrice: '₹18,000 / night',
    familyRatingNote: '9.2/10 Family Hospitality',
    popularFor: ['Nusa Dua Coves', 'Ubud Rice Terraces', 'Waterbom Bali', 'Beach Clubs']
  },
  {
    id: 'phuket',
    name: 'Phuket',
    country: 'Thailand',
    tagline: 'Expansive family resorts, dedicated waterparks, and gentle Andaman sunsets.',
    description: 'Bang Tao and Mai Khao are tranquil havens with sprawling lawns, kids clubs with marine biology workshops, and shallow beachfronts safe for young swimmers.',
    image: 'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=1200&q=80',
    indicativePrice: '₹16,000 / night',
    familyRatingNote: '9.0/10 Resort Amenities',
    popularFor: ['Bang Tao Lagoon', 'Elephant Sanctuaries', 'Phang Nga Boat Tours', 'Waterparks']
  },
  {
    id: 'dubai',
    name: 'Dubai',
    country: 'United Arab Emirates',
    tagline: 'Legendary waterparks, spotless beaches, and unmatched indoor family entertainment.',
    description: 'From Atlantis Aquaventure to the Museum of the Future, Dubai offers effortless luxury, immense family suites, and temperature-controlled pools year-round.',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
    indicativePrice: '₹28,000 / night',
    familyRatingNote: '9.5/10 Kid Entertainment',
    popularFor: ['Palm Jumeirah', 'Aquaventure Waterpark', 'Dubai Aquarium', 'Desert Safaris']
  },
  {
    id: 'bangkok',
    name: 'Bangkok',
    country: 'Thailand',
    tagline: 'Riverside tranquility, vibrant markets, and spacious urban luxury suites.',
    description: 'Choose a peaceful riverside sanctuary with private boat shuttles to avoid traffic, giving kids serene garden pools after a day exploring street food and temples.',
    image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=80',
    indicativePrice: '₹14,000 / night',
    familyRatingNote: '8.8/10 Culture & Cuisine',
    popularFor: ['Chao Phraya Boats', 'Iconsiam Playground', 'Safari World', 'Street Food']
  },
  {
    id: 'maldives',
    name: 'Maldives',
    country: 'Maldives',
    tagline: 'Pristine coral lagoons, overwater waterslides, and barefoot luxury family villas.',
    description: 'The new generation of family-first Maldivian resorts feature 2-bedroom lagoon villas, open-air stargazing observatories, and marine conservation for curious minds.',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80',
    indicativePrice: '₹75,000 / night',
    familyRatingNote: '9.8/10 Lagoon Bliss',
    popularFor: ['Manta Snorkeling', 'Overwater Slides', 'Outdoor Cinema', 'Coral Planting']
  }
];

export const BUDGET_TIERS: BudgetTier[] = [
  { id: 'under-15k', label: 'Under ₹15k', sublabel: 'Smart comfort & boutique stays', min: 0, max: 15000 },
  { id: '15k-25k', label: '₹15k – 25k', sublabel: 'High quality 4★ & 5★ family rooms', min: 15000, max: 25000 },
  { id: '25k-40k', label: '₹25k – 40k', sublabel: 'Premier 5★ luxury with premium perks', min: 25000, max: 40000 },
  { id: '40k-70k', label: '₹40k – 70k', sublabel: 'Sprawling suites & luxury resorts', min: 40000, max: 70000 },
  { id: '70k-plus', label: '₹70k+', sublabel: 'Ultra-luxury multi-bedroom villas', min: 70000, max: null },
  { id: 'flexible', label: 'Flexible', sublabel: 'Show best fit regardless of nightly price', min: 0, max: null }
];

export const PRIORITY_OPTIONS: PriorityOption[] = [
  { id: 'great_pool', label: 'Great pool & splash zone', description: 'Shallow zones, slides, or splash pads for active water play', category: 'activities' },
  { id: 'kids_club', label: 'Engaging kids club', description: 'Supervised activities, sensory play, and arts & crafts', category: 'activities' },
  { id: 'large_rooms', label: 'Large rooms (45+ sqm)', description: 'Extra breathing space for luggage, cribs, and play areas', category: 'comfort' },
  { id: 'connecting_rooms', label: 'Connecting room layout', description: 'A room setup that keeps family members close while preserving private sleep space', category: 'comfort' },
  { id: 'near_attractions', label: 'Near major attractions', description: 'Short taxi or walking distance to key family sights', category: 'location' },
  { id: 'beach', label: 'Direct calm beach access', description: 'Soft sand and gentle shallow water suitable for kids', category: 'location' },
  { id: 'walkable', label: 'Walkable neighbourhood', description: 'Easy foot access to cafes, groceries, and pharmacies', category: 'location' },
  { id: 'quiet_stay', label: 'Quiet & relaxing sanctuary', description: 'Peaceful evenings away from nightlife noise and traffic', category: 'comfort' },
  { id: 'breakfast', label: 'Exceptional family breakfast', description: 'Diverse spread with healthy toddler options & made-to-order dishes', category: 'amenities' },
  { id: 'luxury', label: 'High-touch 5★ luxury', description: 'Bespoke service, spa, concierge, and turndown amenities', category: 'comfort' },
  { id: 'good_value', label: 'High value per rupee', description: 'Generous room sizes and inclusive amenities for the rate', category: 'comfort' },
  { id: 'resort', label: 'All-inclusive resort feel', description: 'Multiple pools, grounds, sports, and all-day dining on site', category: 'activities' }
];

export const HOTELS: Hotel[] = [
  // --- SINGAPORE ---
  {
    id: 'shangri-la-singapore',
    name: 'Shangri-La Singapore',
    destination: 'singapore',
    country: 'Singapore',
    city: 'Singapore',
    area: 'Orange Grove / Orchard',
    indicativeRate: 32000,
    currency: 'INR',
    heroImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Nestled within 15 acres of lush tropical botanical gardens just 7 minutes from Orchard Road, this is widely regarded as the gold standard for luxury family accommodation in Southeast Asia.',
    roomScore: 96,
    locationScore: 92,
    kidsScore: 98,
    diningScore: 94,
    serviceScore: 95,
    valueScore: 89,
    roomInfo: {
      type: 'Tower Wing Deluxe Family / Themed Family Suite',
      sizeSqm: 52,
      maxOccupancy: '2 Adults + 2 Children',
      connectingRooms: true,
      connectingRoomGuarantee: 'Confirmed connecting rooms available upon booking confirmation',
      extraBedAvailable: true,
      extraBedCost: 'Complimentary for children under 12',
      cribAvailable: true,
      familyLayoutDescription: 'Dedicated 9th-floor family wing with built-in bunk beds, custom kid toiletries, child-height sinks, and dedicated family concierge pantry with sterilizers and strollers.'
    },
    kidsClub: {
      available: true,
      name: 'buds by Shangri-La & Splash Zone',
      minAge: 2,
      maxAge: 12,
      complimentary: false,
      hours: '09:00 - 18:30 daily',
      highlights: ['Interactive indoor playground with giant foam pits', 'Baking and art studio', 'Music studio with instruments', 'Outdoor pirate ship splash zone']
    },
    pool: {
      type: 'Freeform Lagoon Pool & Splash Park',
      shallowArea: true,
      waterslides: true,
      splashPad: true,
      lifeguardOnDuty: true,
      description: 'Huge outdoor resort pool with gentle sloping zero-entry zone, plus the 2,150 sqm Splash Zone featuring 6 water play areas and 3 aquatic slides.'
    },
    dining: {
      breakfastIncluded: true,
      kidsBuffet: true,
      highChairsAvailable: true,
      earlyFamilyDinner: true,
      description: 'The Line offers a legendary 16-theatre international buffet with a dedicated kid-friendly low counter featuring cut fruits, pancakes, and organic purees.'
    },
    connectingRooms: true,
    beachAccess: false,
    strollerFriendly: true,
    babysitting: true,
    walkableArea: true,
    familyHighlights: [
      'Incredible dedicated 9th floor family wing with family pantry (Stokke strollers, bottle warmers, diapers)',
      'World-class "buds" 572-sqm indoor play facility + outdoor waterpark',
      'Quiet botanical garden sanctuary only a 5-minute complimentary shuttle from Orchard MRT',
      'Free meals for children under 6 dining with paying adult at all hotel outlets'
    ],
    downsides: [
      'Located in a quiet residential enclave — requires a 10-minute walk or hotel shuttle to reach Orchard Road shops',
      'Access to buds play zone has a supplementary fee for non-family suite bookings',
      'Pool area can get energetic on weekend mornings during local staycations'
    ],
    bestFor: 'Best overall for families with children aged 2–11 wanting luxury resort vibes in the city',
    familyBenefits: [
      'Illustrative family rate context and a possible room-category upgrade example',
      'Example breakfast setup for 2 adults and 2 children',
      'Sample food-and-activities credit context for family stays',
      'Example early-arrival note subject to availability and hotel policy'
    ],
    publicComparisonNote: 'Direct booking usually charges $80+ extra per day for kids club and breakfast.'
  },
  {
    id: 'ritz-carlton-singapore',
    name: 'The Ritz-Carlton, Millenia Singapore',
    destination: 'singapore',
    country: 'Singapore',
    city: 'Singapore',
    area: 'Marina Bay',
    indicativeRate: 39000,
    currency: 'INR',
    heroImage: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Commanding panoramic views over Marina Bay, this iconic property combines world-renowned Ritz Kids glamping experiences with unmatched proximity to the Singapore Flyer and Gardens by the Bay.',
    roomScore: 97,
    locationScore: 98,
    kidsScore: 90,
    diningScore: 96,
    serviceScore: 97,
    valueScore: 86,
    roomInfo: {
      type: 'Grand Marina Room / Premier Suite',
      sizeSqm: 51,
      maxOccupancy: '2 Adults + 2 Children',
      connectingRooms: true,
      connectingRoomGuarantee: 'Confirmed connecting room configurations available',
      extraBedAvailable: true,
      extraBedCost: 'Complimentary rollaway for 1 child',
      cribAvailable: true,
      familyLayoutDescription: 'Extraordinarily spacious standard rooms (51 sqm) with the iconic hexagonal bathroom window overlooking the bay, plus in-room safari tent setup for young adventurers.'
    },
    kidsClub: {
      available: true,
      name: 'Ritz Kids Program',
      minAge: 4,
      maxAge: 12,
      complimentary: true,
      hours: '10:00 - 18:00 daily',
      highlights: ['In-room sleeping tent with glowing lantern and plush lion', 'Art discovery passport scavenger hunt', 'Complimentary ice cream passes']
    },
    pool: {
      type: 'Outdoor Lap & Lagoon Pool',
      shallowArea: true,
      waterslides: false,
      splashPad: false,
      lifeguardOnDuty: true,
      description: 'Lush 25-meter outdoor swimming pool surrounded by sun loungers and a dedicated shallow wading pool for little swimmers.'
    },
    dining: {
      breakfastIncluded: true,
      kidsBuffet: true,
      highChairsAvailable: true,
      earlyFamilyDinner: true,
      description: 'Colony restaurant features historic culinary stations representing Singapore heritage, with child-friendly noodle bar and dessert gallery.'
    },
    connectingRooms: true,
    beachAccess: false,
    strollerFriendly: true,
    babysitting: true,
    walkableArea: true,
    familyHighlights: [
      'Ritz Kids Night Safari with in-room camping tent, bedding, and activity books',
      'Prime Marina Bay location — walk via covered air-conditioned bridges to Marina Square & Science Museum',
      'Massive 51 sqm entry-level rooms with ample space for twin rollaways',
      'Exceptional personalized concierge service for family dinner reservations'
    ],
    downsides: [
      'No water slides or high-energy splash park compared to Shangri-La',
      'Premium price tier reflects prime waterfront location',
      'Club Lounge access restricted to guests aged 12 and above after 18:00'
    ],
    bestFor: 'Best for luxury urban exploration with older kids wanting walking access to Marina Bay sights',
    familyBenefits: [
      'Illustrative in-room family activity setup example',
      'Example breakfast context for 2 adults and 2 kids',
      'Example late-checkout note subject to availability',
      'Sample welcome amenity and child-friendly personalization idea'
    ],
    publicComparisonNote: 'Ritz Kids in-room tent package is normally charged as a steep add-on.'
  },
  {
    id: 'capella-singapore',
    name: 'Capella Singapore',
    destination: 'singapore',
    country: 'Singapore',
    city: 'Singapore',
    area: 'Sentosa Island',
    indicativeRate: 58000,
    currency: 'INR',
    heroImage: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Set amidst 30 acres of rolling green hills on Sentosa Island with cascading tier pools and heritage colonial architecture, offering tranquility minutes from Universal Studios.',
    roomScore: 98,
    locationScore: 88,
    kidsScore: 89,
    diningScore: 95,
    serviceScore: 99,
    valueScore: 84,
    roomInfo: {
      type: 'Premier Sea Facing / 2-Bedroom Garden Villa',
      sizeSqm: 77,
      maxOccupancy: '2 Adults + 2 Children (Rooms) / 6 Guests (Villas)',
      connectingRooms: true,
      connectingRoomGuarantee: 'Connecting villas and suites upon request',
      extraBedAvailable: true,
      extraBedCost: 'Complimentary',
      cribAvailable: true,
      familyLayoutDescription: 'Enormous 77 sqm standard suites with private outdoor hot tubs or 2-bedroom standalone private pool villas secluded under canopy trees.'
    },
    kidsClub: {
      available: true,
      name: 'Capella Curates & Kids Activities',
      minAge: 4,
      maxAge: 14,
      complimentary: true,
      hours: 'Scheduled daily sessions',
      highlights: ['Peacock spotting and nature walks', 'Little Chef cooking classes', 'Stargazing on Palawan Beach']
    },
    pool: {
      type: 'Three-tier cascading swimming pools',
      shallowArea: true,
      waterslides: false,
      splashPad: false,
      lifeguardOnDuty: true,
      description: 'Three spectacular cascading outdoor pools overlooking the South China Sea, including a dedicated family-friendly lower tier pool.'
    },
    dining: {
      breakfastIncluded: true,
      kidsBuffet: false,
      highChairsAvailable: true,
      earlyFamilyDinner: true,
      description: 'The Knolls offers a relaxed terrace breakfast where wild peacocks roam freely, featuring tailor-made à la carte dishes for children.'
    },
    connectingRooms: true,
    beachAccess: true,
    strollerFriendly: true,
    babysitting: true,
    walkableArea: false,
    familyHighlights: [
      'Direct private gated footpath down to Palawan Beach and suspension bridge',
      'Personal Capella Culturist to curate kid itineraries and reserve Universal VIP passes',
      'Private pool villas offer supreme peace for afternoon toddler naps',
      'Complimentary afternoon tea and living room snacks daily'
    ],
    downsides: [
      'Located on Sentosa — takes 20-25 mins by taxi to reach central city cultural districts',
      'More tranquil luxury retreat than energetic kids activity club',
      'High price point per night'
    ],
    bestFor: 'Best for luxury family relaxation & beach walks combined with Sentosa theme parks',
    familyBenefits: [
      'Illustrative room-upgrade example if available',
      'Sample breakfast context for the full family',
      'Example resort-credit idea for family dining or spa use',
      'Illustrative local-transfer and attraction access example'
    ],
    publicComparisonNote: 'Example family perk context and villa setup notes used for prototype comparison.'
  },

  // --- BALI ---
  {
    id: 'four-seasons-jimbaran',
    name: 'Four Seasons Resort Bali at Jimbaran Bay',
    destination: 'bali',
    country: 'Indonesia',
    city: 'Jimbaran',
    area: 'Jimbaran Bay',
    indicativeRate: 46000,
    currency: 'INR',
    heroImage: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Perched on the calm crescent of Jimbaran Bay, this all-villa haven features private plunge pools, authentic Balinese village architecture, and the incredible Umah Jimba kids club.',
    roomScore: 98,
    locationScore: 94,
    kidsScore: 97,
    diningScore: 96,
    serviceScore: 99,
    valueScore: 88,
    roomInfo: {
      type: '1-Bedroom Premier Ocean Villa / 2-Bedroom Family Villa',
      sizeSqm: 250,
      maxOccupancy: '2 Adults + 2 Children',
      connectingRooms: true,
      connectingRoomGuarantee: '2-Bedroom Family Villas offer dedicated kids bunk room',
      extraBedAvailable: true,
      extraBedCost: 'Complimentary',
      cribAvailable: true,
      familyLayoutDescription: 'Huge private walled sanctuary with infinity plunge pool (pool safety nets available on request), outdoor living pavilion, and plush indoor master bedroom.'
    },
    kidsClub: {
      available: true,
      name: 'Umah Jimba Family Club',
      minAge: 4,
      maxAge: 12,
      complimentary: true,
      hours: '09:00 - 18:00 daily',
      highlights: ['Balinese kite making and flying on the beach', 'Junior cooking academy with farm-to-table herbs', 'Marine biology turtle conservation center']
    },
    pool: {
      type: 'Oceanfront Infinity Pool & Waterfall Pool',
      shallowArea: true,
      waterslides: false,
      splashPad: true,
      lifeguardOnDuty: true,
      description: '57-meter beachfront pool and cascading garden pools plus shallow safe paddling zones for youngsters.'
    },
    dining: {
      breakfastIncluded: true,
      kidsBuffet: true,
      highChairsAvailable: true,
      earlyFamilyDinner: true,
      description: 'Taman Wantilan features interactive live cooking pavilions where chefs prepare personalized pastas, satays, and fruit smoothies for children.'
    },
    connectingRooms: true,
    beachAccess: true,
    strollerFriendly: true,
    babysitting: true,
    walkableArea: true,
    familyHighlights: [
      'Jimbaran beach has gentle waves safe for young children unlike rough western Bali surf',
      'Complimentary villa pool safety fences installed prior to arrival for toddlers',
      'Sundara Beach Club daybeds with zero-entry infinity pool right on the sand',
      'Short 15-minute airport transfer — no exhausted kids stuck in 2-hour Bali traffic'
    ],
    downsides: [
      'Steep hillside layout requires golf buggy transport around resort grounds',
      'High-end price point',
      'Beach can have occasional evening seafood barbecue smoke from nearby village restaurants'
    ],
    bestFor: 'Best overall for luxury family beach holidays with zero airport transit stress',
    familyBenefits: [
      'Guaranteed villa upgrade on arrival when available',
      'Daily à la carte family breakfast for up to 4 guests',
      'Complimentary 60-minute family photoshoot with 10 digital prints',
      '$100 resort dining credit per villa'
    ],
    publicComparisonNote: 'Free pool fence and kid club activities included; standard bookings incur extra fees.'
  },
  {
    id: 'padma-resort-ubud',
    name: 'Padma Resort Ubud',
    destination: 'bali',
    country: 'Indonesia',
    city: 'Ubud',
    area: 'Payangan Valley',
    indicativeRate: 21000,
    currency: 'INR',
    heroImage: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Overlooking the misty Payangan valley, Padma Resort Ubud boasts a heated 89-meter infinity pool, on-site animal agroforestry garden, and expansive family suites.',
    roomScore: 93,
    locationScore: 86,
    kidsScore: 95,
    diningScore: 91,
    serviceScore: 94,
    valueScore: 96,
    roomInfo: {
      type: 'Premier Family Room / 2-Bedroom Balcony Suite',
      sizeSqm: 66,
      maxOccupancy: '2 Adults + 2 Children',
      connectingRooms: true,
      connectingRoomGuarantee: 'Dedicated Family Rooms with custom bunk beds',
      extraBedAvailable: true,
      extraBedCost: 'Complimentary for child under 12',
      cribAvailable: true,
      familyLayoutDescription: 'Spacious 66 sqm family rooms with a master king bed and a partitioned twin bunk area for children, plus double vanity bathrooms and deep soaking tubs.'
    },
    kidsClub: {
      available: true,
      name: 'Wolly Kids Club & Animal Garden',
      minAge: 3,
      maxAge: 12,
      complimentary: true,
      hours: '09:00 - 20:00 daily',
      highlights: ['Feeding ducks, rabbits, and miniature otters at the animal garden', 'Archery lessons and guided jungle river trek', 'Treehouse playground with soft slides']
    },
    pool: {
      type: 'Heated Valley Infinity Pool & Kids Splash Pool',
      shallowArea: true,
      waterslides: true,
      splashPad: true,
      lifeguardOnDuty: true,
      description: 'Bali’s longest heated infinity pool (crucial for cooler Ubud mornings), plus a dedicated curved kids slide and mushroom water fountains.'
    },
    dining: {
      breakfastIncluded: true,
      kidsBuffet: true,
      highChairsAvailable: true,
      earlyFamilyDinner: true,
      description: 'The Puhu Restaurant offers sweeping valley views with an expansive breakfast buffet, fresh waffles station, and nutritious kids menu.'
    },
    connectingRooms: true,
    beachAccess: false,
    strollerFriendly: true,
    babysitting: true,
    walkableArea: false,
    familyHighlights: [
      'Heated swimming pool means children never get shivering cold in the mountain air',
      'Fabulous agroforestry animal garden where toddlers can interact with rescue farm animals',
      'Dedicated bunk bed family rooms offer great layout without needing two separate bookings',
      'Outstanding value for money compared to southern luxury resorts'
    ],
    downsides: [
      'Located 35 minutes north of central Ubud — requires scheduled shuttle for town visits',
      'No ocean or beach access',
      'Mountain weather can bring afternoon mist and light showers'
    ],
    bestFor: 'Best value for nature-loving families who want swimming, animals, and mountain air',
    familyBenefits: [
      'Complimentary upgrade to Premier Club Room upon availability',
      'Daily afternoon tea and evening cocktail hour included for adults',
      'Complimentary animal feeding sessions & guided botanical walks',
      'Flexible 24-hour cancellation policy'
    ],
    publicComparisonNote: 'Includes free daily afternoon tea and kids agroforestry activities.'
  },

  // --- PHUKET ---
  {
    id: 'jw-marriott-phuket',
    name: 'JW Marriott Phuket Resort & Spa',
    destination: 'phuket',
    country: 'Thailand',
    city: 'Mai Khao',
    area: 'Mai Khao Beach',
    indicativeRate: 23000,
    currency: 'INR',
    heroImage: 'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Set on 27 acres of tropical gardens bordering Sirinat National Park, this award-winning family haven features 3 massive swimming pools, turtle rescue shelter, and top-tier childcare.',
    roomScore: 94,
    locationScore: 90,
    kidsScore: 97,
    diningScore: 93,
    serviceScore: 94,
    valueScore: 95,
    roomInfo: {
      type: 'Deluxe Garden / 2-Bedroom Ocean Family Suite',
      sizeSqm: 51,
      maxOccupancy: '2 Adults + 2 Children',
      connectingRooms: true,
      connectingRoomGuarantee: 'Connecting-room layout examples may vary by room category and availability',
      extraBedAvailable: true,
      extraBedCost: 'Complimentary for child under 12',
      cribAvailable: true,
      familyLayoutDescription: '51 sqm rooms with authentic Thai daybeds that convert into full-size child beds, plus terrazzo tubs and private garden patios.'
    },
    kidsClub: {
      available: true,
      name: 'The Pavilion Kids Club & Turtle Center',
      minAge: 3,
      maxAge: 12,
      complimentary: true,
      hours: '09:00 - 19:00 daily',
      highlights: ['Mai Khao Marine Turtle Foundation education & feeding', 'Thai silk painting & batik crafts', 'Teen zone with PS5 consoles and billiards']
    },
    pool: {
      type: 'Main Lagoon Pool & Children’s Pool with Slide',
      shallowArea: true,
      waterslides: true,
      splashPad: true,
      lifeguardOnDuty: true,
      description: 'Massive multi-zone lagoon pool featuring water fountains, bubble beds, and a dedicated kids pool with a curving waterslide.'
    },
    dining: {
      breakfastIncluded: true,
      kidsBuffet: true,
      highChairsAvailable: true,
      earlyFamilyDinner: true,
      description: 'Marriott Cafe serves one of Phuket’s most comprehensive breakfasts with fresh coconut water, custom egg stations, and a dedicated kids pancake station.'
    },
    connectingRooms: true,
    beachAccess: true,
    strollerFriendly: true,
    babysitting: true,
    walkableArea: false,
    familyHighlights: [
      'Just 15 minutes from Phuket Airport — avoids long, nauseating drives down south with tired children',
      'On-site turtle rehabilitation sanctuary run by marine biologists',
      'Vast quiet beach free of jet skis and noisy vendors',
      'Kids eat free from the children’s menu with every paying adult'
    ],
    downsides: [
      'Mai Khao sea can have strong currents during monsoon months (May–October), swimming pool is preferred then',
      'Secluded location — 45 minutes to Phuket Old Town and southern night markets'
    ],
    bestFor: 'Best for convenient stress-free arrival, beach walks, and top-tier kids club facilities',
    familyBenefits: [
      'Guaranteed late check-out till 3:00 PM (essential for late evening departures)',
      'Free daily buffet breakfast for up to 2 children',
      'Complimentary turtle center tour and adoption certificate',
      '$60 food & beverage resort credit'
    ],
    publicComparisonNote: 'Sample family-buffet and room-layout notes used for prototype comparison.'
  },
  {
    id: 'saii-laguna-phuket',
    name: 'SAii Laguna Phuket',
    destination: 'phuket',
    country: 'Thailand',
    city: 'Bang Tao',
    area: 'Bang Tao Beach',
    indicativeRate: 17500,
    currency: 'INR',
    heroImage: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Flanked between a serene lagoon and 300 meters of pristine Bang Tao beachfront, featuring a legendary 55-meter spiral waterslide and walkability to Boat Avenue dining.',
    roomScore: 91,
    locationScore: 95,
    kidsScore: 94,
    diningScore: 89,
    serviceScore: 90,
    valueScore: 98,
    roomInfo: {
      type: 'Lagoon View Family Room / Oceanfront Suite',
      sizeSqm: 53,
      maxOccupancy: '2 Adults + 2 Children',
      connectingRooms: true,
      connectingRoomGuarantee: 'Confirmed connecting room configurations available',
      extraBedAvailable: true,
      extraBedCost: 'Complimentary for child under 12',
      cribAvailable: true,
      familyLayoutDescription: '53 sqm bright rooms with direct lagoon or sea breezes, deep bathtubs, and modular daybeds that comfortably sleep two young children.'
    },
    kidsClub: {
      available: true,
      name: 'Ma discrete Kids Club',
      minAge: 4,
      maxAge: 12,
      complimentary: true,
      hours: '09:00 - 18:00 daily',
      highlights: ['Lagoon kayak lessons for kids', 'Junior masterchef pizza workshops', 'Beach soccer tournaments']
    },
    pool: {
      type: 'Multi-tiered beachfront pools with 55m waterslide',
      shallowArea: true,
      waterslides: true,
      splashPad: true,
      lifeguardOnDuty: true,
      description: 'Features Phuket’s most celebrated 55-meter serpentine waterslide ending in a dedicated shallow splash zone.'
    },
    dining: {
      breakfastIncluded: true,
      kidsBuffet: true,
      highChairsAvailable: true,
      earlyFamilyDinner: true,
      description: 'Locavore serves farm-fresh Thai and Western breakfast, while Miss Olive Oyl provides casual beachfront Mediterranean dining.'
    },
    connectingRooms: true,
    beachAccess: true,
    strollerFriendly: true,
    babysitting: true,
    walkableArea: true,
    familyHighlights: [
      'Huge 55-meter waterslide is an absolute sensation for children aged 5–14',
      'Direct calm beach access with sunset beachfront seating',
      'Free Laguna shuttle boats connect to golf courses, canal villages, and supermarkets',
      'Unbeatable value for an upscale beachfront property'
    ],
    downsides: [
      'Property has older structural bones that have been renovated — standard bathrooms are cozy',
      'Waterslide queue can build up during school holiday peak afternoons'
    ],
    bestFor: 'Best high-value beachfront fun with energetic waterplay for kids aged 5+',
    familyBenefits: [
      'Complimentary category room upgrade subject to check-in availability',
      'Daily breakfast for entire family',
      'One complimentary pizza-making family masterclass',
      '20% off all spa and laundry services'
    ],
    publicComparisonNote: 'Exceptional price-to-amenity ratio on Bang Tao beachfront.'
  },

  // --- DUBAI ---
  {
    id: 'atlantis-the-palm',
    name: 'Atlantis, The Palm',
    destination: 'dubai',
    country: 'United Arab Emirates',
    city: 'Dubai',
    area: 'Palm Jumeirah',
    indicativeRate: 48000,
    currency: 'INR',
    heroImage: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'The ultimate entertainment mega-resort with complimentary unlimited access to Aquaventure Waterpark (world’s largest), Lost Chambers Aquarium, and Dolphin Bay.',
    roomScore: 95,
    locationScore: 92,
    kidsScore: 99,
    diningScore: 97,
    serviceScore: 93,
    valueScore: 90,
    roomInfo: {
      type: 'Ocean King / 2-Bedroom Family Executive Suite',
      sizeSqm: 47,
      maxOccupancy: '2 Adults + 2 Children',
      connectingRooms: true,
      connectingRoomGuarantee: 'Connecting-room layouts may be available depending on room type and timing',
      extraBedAvailable: true,
      extraBedCost: 'Rollaway bed provided',
      cribAvailable: true,
      familyLayoutDescription: 'Ocean and Palm view rooms with double queen beds or lavish suites with separate living quarters and direct access to Imperial Club amenities.'
    },
    kidsClub: {
      available: true,
      name: 'Atlantis Kids Club & The Zone Teen Lounge',
      minAge: 3,
      maxAge: 17,
      complimentary: false,
      hours: '10:00 - 22:00 daily',
      highlights: ['Underwater theater and marine biologist touch tanks', 'Climbing walls and interactive gaming stations', 'Wavehouse bowling alley and arcade']
    },
    pool: {
      type: 'Zero-Entry Royal Pool & Splashers Water Playground',
      shallowArea: true,
      waterslides: true,
      splashPad: true,
      lifeguardOnDuty: true,
      description: 'Multiple outdoor pools plus Splashers Island — a dedicated giant toddler and junior waterpark with tipping buckets and gentle mini slides.'
    },
    dining: {
      breakfastIncluded: true,
      kidsBuffet: true,
      highChairsAvailable: true,
      earlyFamilyDinner: true,
      description: 'Over 30 world-class restaurants including Gordon Ramsay’s Bread Street Kitchen and Saffron buffet with 20 live cooking stations.'
    },
    connectingRooms: true,
    beachAccess: true,
    strollerFriendly: true,
    babysitting: true,
    walkableArea: false,
    familyHighlights: [
      'Unlimited free access to Aquaventure Waterpark (saves ₹20,000+ per day for a family of 4)',
      'Free unlimited entry to The Lost Chambers Aquarium with 65,000 marine animals',
      'Massive 1.4km private white sand beach on the Palm',
      'Wavehouse family entertainment center with bowling, live music, and dining'
    ],
    downsides: [
      'Huge resort scale (1,500+ rooms) can feel bustling and busy during peak check-in times',
      'Food and beverage pricing across celebrity restaurants is on the premium tier',
      'Takes 30 minutes by taxi to reach Downtown Dubai / Burj Khalifa'
    ],
    bestFor: 'Best for maximum thrills, waterpark enthusiasts, and multi-generational family holidays',
    familyBenefits: [
      'Daily breakfast for 2 adults + 2 children included',
      'Imperial Club lounge access with afternoon tea & sunset drinks for suite requests',
      '$100 resort credit valid for Wavehouse bowling or dining',
      'Fast-track entry wristbands to Aquaventure rides'
    ],
    publicComparisonNote: 'Waterpark passes included for entire duration of stay.'
  },
  {
    id: 'jumeirah-beach-hotel',
    name: 'Jumeirah Beach Hotel',
    destination: 'dubai',
    country: 'United Arab Emirates',
    city: 'Dubai',
    area: 'Umm Suqeim / Jumeirah Beach',
    indicativeRate: 38000,
    currency: 'INR',
    heroImage: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Shaped like a breaking wave gazing at the Burj Al Arab, this iconic resort combines intimate five-star hospitality, unlimited Wild Wadi Waterpark entry, and calm private coves.',
    roomScore: 96,
    locationScore: 96,
    kidsScore: 96,
    diningScore: 95,
    serviceScore: 97,
    valueScore: 91,
    roomInfo: {
      type: 'Ocean Deluxe / 2-Bedroom Ocean Family Suite',
      sizeSqm: 50,
      maxOccupancy: '2 Adults + 2 Children',
      connectingRooms: true,
      connectingRoomGuarantee: 'Guaranteed connecting ocean view rooms',
      extraBedAvailable: true,
      extraBedCost: 'Complimentary rollaways for 2 kids',
      cribAvailable: true,
      familyLayoutDescription: 'Every single room has floor-to-ceiling windows facing the Arabian Gulf and Burj Al Arab, with spacious marble bathrooms and walk-in rain showers.'
    },
    kidsClub: {
      available: true,
      name: 'KiDS at Jumeirah Beach Hotel',
      minAge: 2,
      maxAge: 12,
      complimentary: true,
      hours: '08:00 - 19:00 daily',
      highlights: ['Over 1,000 sqm of play space with splash pad and jungle gym', 'Complimentary supervised activity schedule', 'Daily outdoor arts & crafts']
    },
    pool: {
      type: '5 Temperature-Controlled Swimming Pools',
      shallowArea: true,
      waterslides: true,
      splashPad: true,
      lifeguardOnDuty: true,
      description: 'Five distinct pools including an executive adults pool, a family pool with sunken bar, and a dedicated kids pool with fountains.'
    },
    dining: {
      breakfastIncluded: true,
      kidsBuffet: true,
      highChairsAvailable: true,
      earlyFamilyDinner: true,
      description: 'Kitchen Connection features dynamic cooking stations with tailor-made kid burgers, organic pastas, and freshly made ice creams.'
    },
    connectingRooms: true,
    beachAccess: true,
    strollerFriendly: true,
    babysitting: true,
    walkableArea: true,
    familyHighlights: [
      'Unlimited complimentary access to Wild Wadi Waterpark via private golf buggy',
      'Every single room features unobstructed Arabian Gulf and Burj Al Arab views',
      'KiDS club is completely complimentary for guests (unlike many other Dubai resorts)',
      'Direct beach access with soft gentle sand and shallow water'
    ],
    downsides: [
      'Wild Wadi undergoes annual maintenance for 3 weeks in winter (check dates)',
      'Waterfront promenade can have occasional buggy traffic between properties'
    ],
    bestFor: 'Best for luxury beachfront comfort with easy Wild Wadi access & warm service',
    familyBenefits: [
      'Room upgrade subject to availability on arrival',
      'Complimentary daily buffet breakfast for all occupants',
      '$80 dining credit per stay',
      'Early check-in from 11:00 AM'
    ],
    publicComparisonNote: 'Includes free kids club access and Wild Wadi tickets.'
  },

  // --- BANGKOK ---
  {
    id: 'anantara-riverside-bangkok',
    name: 'Anantara Riverside Bangkok Resort',
    destination: 'bangkok',
    country: 'Thailand',
    city: 'Bangkok',
    area: 'Riverside / Thonburi',
    indicativeRate: 16500,
    currency: 'INR',
    heroImage: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'A lush 11-acre riverside oasis set among century-old banyan trees, offering Bangkok’s largest outdoor swimming pool, private river shuttle boats, and serene family suites.',
    roomScore: 93,
    locationScore: 91,
    kidsScore: 94,
    diningScore: 94,
    serviceScore: 95,
    valueScore: 97,
    roomInfo: {
      type: 'Deluxe River View / 2-Bedroom Family Suite',
      sizeSqm: 46,
      maxOccupancy: '2 Adults + 2 Children',
      connectingRooms: true,
      connectingRoomGuarantee: 'Connecting rooms with shared foyer available',
      extraBedAvailable: true,
      extraBedCost: 'Complimentary for child under 12',
      cribAvailable: true,
      familyLayoutDescription: 'Authentic Thai teak wood finishes, private balconies overlooking lush tropical palms or the river, and spacious configurations for rollaways.'
    },
    kidsClub: {
      available: true,
      name: 'Chang Noi Kids Club',
      minAge: 3,
      maxAge: 12,
      complimentary: true,
      hours: '09:00 - 18:00 daily',
      highlights: ['Thai boxing (Muay Thai) intro for kids', 'Towel origami & traditional puppet making', 'Board games and outdoor garden lawn games']
    },
    pool: {
      type: 'Hydro-spa Outdoor Freeform Pool',
      shallowArea: true,
      waterslides: false,
      splashPad: false,
      lifeguardOnDuty: true,
      description: 'Bangkok’s largest hotel swimming pool surrounded by tropical gardens, swim-up bar, and shallow wading steps.'
    },
    dining: {
      breakfastIncluded: true,
      kidsBuffet: true,
      highChairsAvailable: true,
      earlyFamilyDinner: true,
      description: 'Riverside Terrace breakfast serves an incredible international spread right on the water edge where kids love watching longtail boats glide by.'
    },
    connectingRooms: true,
    beachAccess: false,
    strollerFriendly: true,
    babysitting: true,
    walkableArea: false,
    familyHighlights: [
      'Private complimentary shuttle boats connect directly to BTS Skytrain and Iconsiam mega mall',
      'Feels like an island resort right in the center of bustling Bangkok',
      'Huge swimming pool surrounded by palm trees provides afternoon respite from city heat',
      'Outstanding value for money for 5-star riverside luxury'
    ],
    downsides: [
      'Located on the west bank of the river — requires a 10-minute boat ride to reach central Skytrain stations',
      'Rooms have classic traditional Thai styling rather than ultra-modern minimalist design'
    ],
    bestFor: 'Best urban resort experience for families wanting calm gardens and boat rides',
    familyBenefits: [
      'Complimentary room upgrade to River View category',
      'Daily riverside breakfast for 2 adults + 2 children',
      'Complimentary sunset river cocktail for adults',
      'Late check-out guaranteed until 2:00 PM'
    ],
    publicComparisonNote: 'Free shuttle boat transfers and family breakfast included.'
  },

  // --- MALDIVES ---
  {
    id: 'soneva-fushi',
    name: 'Soneva Fushi',
    destination: 'maldives',
    country: 'Maldives',
    city: 'Baa Atoll',
    area: 'Kunfunadhoo Island',
    indicativeRate: 92000,
    currency: 'INR',
    heroImage: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'The pinnacle of barefoot sustainable luxury in the UNESCO Biosphere Reserve, featuring multi-story ocean villas with curving waterslides straight into the lagoon, and The Den (South Asia’s largest kids club).',
    roomScore: 99,
    locationScore: 97,
    kidsScore: 100,
    diningScore: 98,
    serviceScore: 99,
    valueScore: 87,
    roomInfo: {
      type: '2-Bedroom Crusoe Villa with Pool / Water Reserve with Slide',
      sizeSqm: 395,
      maxOccupancy: '2 Adults + 3 Children',
      connectingRooms: true,
      connectingRoomGuarantee: 'Multi-bedroom private villas with separate kids suites',
      extraBedAvailable: true,
      extraBedCost: 'Complimentary',
      cribAvailable: true,
      familyLayoutDescription: 'Expansive private villas with children’s fantasy treehouse bedrooms, open-air garden bathrooms, private pool with catamaran nets, and 24/7 dedicated Barefoot Butler (Mr./Ms. Friday).'
    },
    kidsClub: {
      available: true,
      name: 'The Den (World-Famous Family Wonder)',
      minAge: 2,
      maxAge: 17,
      complimentary: true,
      hours: '09:00 - 21:00 daily',
      highlights: ['Two family swimming pools with 14-meter waterslide', 'Lego room with 10,000+ pieces and music room with drumkits', 'Complimentary ice cream & chocolate parlors open 24/7', 'Stargazing at the high-tech island observatory']
    },
    pool: {
      type: 'Private Villa Saltwater Pools + The Den Water Playgrounds',
      shallowArea: true,
      waterslides: true,
      splashPad: true,
      lifeguardOnDuty: true,
      description: 'Private infinity pools in every villa plus The Den’s dedicated children’s pool complex with pirate ship water cannons and slides.'
    },
    dining: {
      breakfastIncluded: true,
      kidsBuffet: true,
      highChairsAvailable: true,
      earlyFamilyDinner: true,
      description: 'Out of the Blue dining perched overwater, Cinema Paradiso popcorn nights under the stars, and 60+ flavors of complimentary artisanal gelato.'
    },
    connectingRooms: true,
    beachAccess: true,
    strollerFriendly: true,
    babysitting: true,
    walkableArea: false,
    familyHighlights: [
      'The Den is widely ranked the most astonishing kids club on planet Earth',
      'Free unlimited homemade ice cream, chocolates, and charcuterie rooms 24/7',
      'Bikes with child seats and mini helmets provided for island exploration',
      'Snorkeling with manta rays in Hanifaru Bay (UNESCO reserve)'
    ],
    downsides: [
      'Ultra-luxury price bracket',
      'Requires a 30-minute scenic seaplane transfer from Male International Airport'
    ],
    bestFor: 'Best bucket-list barefoot luxury family holiday of a lifetime',
    familyBenefits: [
      'Complimentary upgrade to next villa category (subject to availability)',
      'Free full board dining for all children under 12',
      'One complimentary private Cinema Paradiso movie night with custom popcorn',
      '$200 wellness spa sanctuary credit'
    ],
    publicComparisonNote: 'Illustrative child-stay and dining note used in the prototype comparison.'
  }
];
