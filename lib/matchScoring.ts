import { Hotel, TripPreferences, MatchResult, MatchDimension, ChildProfile } from './types';

export function calculateFamilyMatch(hotel: Hotel, trip: TripPreferences): MatchResult {
  // 1. Room & Sleeping Setup (Weight: 25%)
  let roomScoreRaw = hotel.roomScore;
  const childCount = trip.children.length;
  const hasMultipleKids = childCount >= 2;
  const hasToddler = trip.children.some(c => c.age <= 4);
  const hasOlderChild = trip.children.some(c => c.age >= 5 && c.age <= 12);
  const hasTeen = trip.children.some(c => c.age >= 13);

  // Preference boosters
  if (trip.priorities.includes('connecting_rooms') && hotel.connectingRooms) {
    roomScoreRaw = Math.min(100, roomScoreRaw + 6);
  }
  if (trip.priorities.includes('large_rooms') && hotel.roomInfo.sizeSqm >= 50) {
    roomScoreRaw = Math.min(100, roomScoreRaw + 5);
  }

  // 2. Location & Convenience (Weight: 20%)
  let locationScoreRaw = hotel.locationScore;
  if (trip.priorities.includes('near_attractions') && hotel.locationScore >= 90) {
    locationScoreRaw = Math.min(100, locationScoreRaw + 5);
  }
  if (trip.priorities.includes('walkable') && hotel.walkableArea) {
    locationScoreRaw = Math.min(100, locationScoreRaw + 6);
  } else if (trip.priorities.includes('walkable') && !hotel.walkableArea) {
    locationScoreRaw = Math.max(70, locationScoreRaw - 8);
  }
  if (trip.priorities.includes('beach') && hotel.beachAccess) {
    locationScoreRaw = Math.min(100, locationScoreRaw + 6);
  }
  if (trip.priorities.includes('quiet_stay') && (hotel.destination === 'bali' || hotel.destination === 'maldives' || hotel.area.includes('Orchard') || hotel.area.includes('Mai Khao'))) {
    locationScoreRaw = Math.min(100, locationScoreRaw + 5);
  }

  // 3. Kids & Activities (Weight: 20%)
  let kidsScoreRaw = hotel.kidsScore;
  if (trip.priorities.includes('kids_club') && hotel.kidsClub.available) {
    kidsScoreRaw = Math.min(100, kidsScoreRaw + 5);
  }
  if (trip.priorities.includes('great_pool') && hotel.pool.waterslides) {
    kidsScoreRaw = Math.min(100, kidsScoreRaw + 6);
  }
  if (trip.priorities.includes('resort') && hotel.pool.type.includes('Lagoon') || hotel.kidsClub.available) {
    kidsScoreRaw = Math.min(100, kidsScoreRaw + 4);
  }

  // Age alignment adjustments
  if (hasToddler && hotel.pool.splashPad) {
    kidsScoreRaw = Math.min(100, kidsScoreRaw + 4);
  }
  if (hasToddler && !hotel.strollerFriendly) {
    kidsScoreRaw = Math.max(70, kidsScoreRaw - 6);
  }
  if (hasOlderChild && hotel.pool.waterslides) {
    kidsScoreRaw = Math.min(100, kidsScoreRaw + 5);
  }

  // 4. Dining & Breakfast (Weight: 10%)
  let diningScoreRaw = hotel.diningScore;
  if (trip.priorities.includes('breakfast') && hotel.dining.breakfastIncluded) {
    diningScoreRaw = Math.min(100, diningScoreRaw + 6);
  }
  if (hotel.dining.kidsBuffet) {
    diningScoreRaw = Math.min(100, diningScoreRaw + 3);
  }

  // 5. Service & Family Care (Weight: 10%)
  let serviceScoreRaw = hotel.serviceScore;
  if (hotel.babysitting) {
    serviceScoreRaw = Math.min(100, serviceScoreRaw + 3);
  }
  if (trip.priorities.includes('luxury')) {
    serviceScoreRaw = Math.min(100, serviceScoreRaw + 4);
  }

  // 6. Value & Budget Alignment (Weight: 15%)
  let valueScoreRaw = hotel.valueScore;
  if (trip.budgetTier === 'under-15k') {
    if (hotel.indicativeRate <= 18000) valueScoreRaw = Math.min(100, valueScoreRaw + 8);
    else valueScoreRaw = Math.max(65, valueScoreRaw - 15);
  } else if (trip.budgetTier === '15k-25k') {
    if (hotel.indicativeRate >= 14000 && hotel.indicativeRate <= 26000) valueScoreRaw = Math.min(100, valueScoreRaw + 7);
  } else if (trip.budgetTier === '25k-40k') {
    if (hotel.indicativeRate >= 24000 && hotel.indicativeRate <= 42000) valueScoreRaw = Math.min(100, valueScoreRaw + 7);
  } else if (trip.budgetTier === '40k-70k') {
    if (hotel.indicativeRate >= 38000 && hotel.indicativeRate <= 75000) valueScoreRaw = Math.min(100, valueScoreRaw + 6);
  }

  if (trip.priorities.includes('good_value')) {
    valueScoreRaw = Math.min(100, valueScoreRaw + 5);
  }

  // Calculate Weighted Composite
  const weightedTotal =
    roomScoreRaw * 0.25 +
    locationScoreRaw * 0.20 +
    kidsScoreRaw * 0.20 +
    diningScoreRaw * 0.10 +
    serviceScoreRaw * 0.10 +
    valueScoreRaw * 0.15;

  const overallScore = Math.round(Math.min(99, Math.max(78, weightedTotal)));

  // Build Dimensions
  const dimensions: MatchDimension[] = [
    {
      name: 'Room & Sleeping Setup',
      key: 'rooms',
      weight: 25,
      score: Math.round(roomScoreRaw),
      verdict: roomScoreRaw >= 94 ? 'Exceptional layout' : 'Good family fit',
      detail: hotel.roomInfo.connectingRooms 
        ? `${hotel.roomInfo.sizeSqm} sqm with connecting options and ${hotel.roomInfo.extraBedCost.toLowerCase()}`
        : `${hotel.roomInfo.sizeSqm} sqm spacious suite layout for ${trip.adults} adults & ${childCount} children.`
    },
    {
      name: 'Location & Convenience',
      key: 'location',
      weight: 20,
      score: Math.round(locationScoreRaw),
      verdict: locationScoreRaw >= 94 ? 'Prime location' : 'Strategic base',
      detail: hotel.walkableArea 
        ? `Walkable neighborhood with easy stroller access to transit and dining.`
        : `Tranquil retreat setting with dedicated resort transport shuttles.`
    },
    {
      name: 'Kids & Activities',
      key: 'kids',
      weight: 20,
      score: Math.round(kidsScoreRaw),
      verdict: kidsScoreRaw >= 94 ? 'Top-tier kid facilities' : 'Family friendly',
      detail: hotel.pool.waterslides 
        ? `${hotel.kidsClub.name} + resort pools with waterslides and shallow wading zones.`
        : `${hotel.kidsClub.name} featuring age-appropriate creative programs.`
    },
    {
      name: 'Dining & Breakfast',
      key: 'dining',
      weight: 10,
      score: Math.round(diningScoreRaw),
      verdict: diningScoreRaw >= 94 ? 'Extensive kid menus' : 'Family friendly',
      detail: hotel.dining.kidsBuffet
        ? `Comprehensive breakfast buffet with low kid-friendly counters and highchairs.`
        : `Made-to-order family breakfast options and all-day flexible room service.`
    },
    {
      name: 'Service & Hospitality',
      key: 'service',
      weight: 10,
      score: Math.round(serviceScoreRaw),
      verdict: serviceScoreRaw >= 95 ? 'High-touch 5-star' : 'Attentive family care',
      detail: hotel.babysitting
        ? `Verified on-site babysitting services, bottle warmers, and family concierge.`
        : `Attentive hospitality trained in accommodating family schedules.`
    },
    {
      name: 'Value & FamilyStay Perks',
      key: 'value',
      weight: 15,
      score: Math.round(valueScoreRaw),
      verdict: valueScoreRaw >= 92 ? 'High value package' : 'Balanced rate',
      detail: `Preferred rate with family breakfast, potential upgrades, and dedicated concierge assistance.`
    }
  ];

  // Dynamic Personalized Bullet Points (tailored to specific family composition)
  const reasonsWhy: string[] = [];

  // Child ages bullet
  if (trip.children.length > 0) {
    const ageStrings = trip.children.map(c => c.age).join(' and ');
    if (hasToddler && hasOlderChild) {
      reasonsWhy.push(`Comfortable dual-age setup for children aged ${ageStrings}, with shallow splash pads for toddlers and active club play for older kids`);
    } else if (hasToddler) {
      reasonsWhy.push(`Safe, toddler-friendly environment for age ${ageStrings} with zero-entry wading pool and stroller-friendly pathways`);
    } else if (hasOlderChild) {
      reasonsWhy.push(`Engaging activities tailored for age ${ageStrings} including pool slides and supervised sports & crafts`);
    } else if (hasTeen) {
      reasonsWhy.push(`Spacious room configuration and high-speed amenities suitable for teenagers aged ${ageStrings}`);
    } else {
      reasonsWhy.push(`Thoughtful room configuration tailored for your family of ${trip.adults} adults and ${childCount} children`);
    }
  } else {
    reasonsWhy.push(`Generous room layouts designed for stress-free family stays`);
  }

  // Room / sleeping bullet
  if (hotel.roomInfo.connectingRooms) {
    reasonsWhy.push(`Guaranteed connecting room possibilities for privacy and peace of mind`);
  } else {
    reasonsWhy.push(`Spacious ${hotel.roomInfo.sizeSqm} sqm rooms with comfortable extra bedding setup`);
  }

  // Pool / activities bullet
  if (hotel.pool.waterslides || hotel.pool.splashPad) {
    reasonsWhy.push(`Excellent resort pool complex with dedicated children's splash zones`);
  } else if (hotel.kidsClub.available) {
    reasonsWhy.push(`Complimentary access to ${hotel.kidsClub.name} with curated daily workshops`);
  }

  // Priority specific bullet
  if (trip.priorities.includes('walkable') && hotel.walkableArea) {
    reasonsWhy.push(`Walkable area with safe sidewalks, nearby pharmacies, and casual family dining`);
  } else if (trip.priorities.includes('beach') && hotel.beachAccess) {
    reasonsWhy.push(`Direct access to calm, swimmable beach waters ideal for family sandcastles`);
  } else if (trip.priorities.includes('breakfast')) {
    reasonsWhy.push(`Celebrated family breakfast buffet with dedicated options for picky eaters`);
  } else {
    reasonsWhy.push(`Convenient access to major destination attractions and family experiences`);
  }

  // Personalized summary
  let personalizedFitSummary = `Based on your trip to ${hotel.city} for ${trip.adults} adults`;
  if (childCount > 0) {
    const ageList = trip.children.map(c => c.age).join(' & ');
    personalizedFitSummary += ` and ${childCount} child${childCount > 1 ? 'ren' : ''} (aged ${ageList})`;
  }
  personalizedFitSummary += `, we selected ${hotel.name} for its ${hotel.roomInfo.sizeSqm} sqm room configuration, high-touch family service, and standout children amenities.`;

  return {
    hotel,
    overallScore,
    dimensions,
    reasonsWhy: reasonsWhy.slice(0, 4),
    personalizedFitSummary
  };
}

export function rankHotelsForTrip(hotels: Hotel[], trip: TripPreferences): MatchResult[] {
  // Filter by destination first
  const destMatches = hotels.filter(
    h => h.destination.toLowerCase() === trip.destination.toLowerCase()
  );

  const pool = destMatches.length > 0 ? destMatches : hotels;

  const scored = pool.map(hotel => calculateFamilyMatch(hotel, trip));

  // Sort descending by overall match score
  scored.sort((a, b) => b.overallScore - a.overallScore);

  // Assign distinct editorial badges
  if (scored.length > 0) {
    scored[0].badge = 'Best overall for your family';
  }
  if (scored.length > 1) {
    const second = scored[1];
    second.badge = second.hotel.valueScore >= 94 ? 'Best value' : 'Best resort experience';
  }
  if (scored.length > 2) {
    const third = scored[2];
    third.badge = third.hotel.kidsScore >= 96 ? 'Top pick for kids' : 'Best resort experience';
  }

  return scored;
}
