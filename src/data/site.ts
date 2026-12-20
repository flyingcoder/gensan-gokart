// Confirmed product facts (see PRODUCT.md). Every surface reads from here so the
// FAQ, its JSON-LD, the hero and the booking checklist can't drift apart.
// Do not add claims here that the owner hasn't confirmed.

// Stable JSON-LD ids. BaseLayout declares the business and website once; pages
// (FAQ, contact, blog posts) refer to them by id instead of redeclaring them.
export const BUSINESS_ID = 'https://gensan-gokart.com/#business';
export const WEBSITE_ID = 'https://gensan-gokart.com/#website';

export const MESSENGER_URL = 'https://m.me/gensangokart';

// The rider app (PWA, repo: gsgk-pwa). Riders book a heat and keep their logbook there.
// Installing only works on the app's own origin, so every install step links here first.
export const APP_URL = 'https://app.gensan-gokart.com';
export const APP_NAME = 'GSGK app';

export const ride = {
  price: '₱550',
  priceNote: 'per rider',
  laps: 8,
  includes: ['Helmet', 'Safety briefing', '8 laps'],
};

// From the owner's track poster (src/assets/images/GenSan-Go-Kart-Race-Track-Poster.png).
export const track = {
  lengthM: 600, // approximate: the poster says "~600 m"
  surface: 'Dirt',
  corners: 8,
};

// From the owner's Google Business Profile (https://maps.app.goo.gl/BER2kKtz41ofMwtv7),
// confirmed by the owner on 2026-12-21.
export const location = {
  googleName: 'GenSan Go-Kart Leisure Hub', // the business name on Google Maps
  street: 'Purok Spring Mudia',
  barangay: 'Labangal',
  city: 'General Santos City',
  province: 'South Cotabato',
  region: 'SOCCSKSARGEN',
  postalCode: '9500',
  country: 'PH',
  lat: 6.1107947,
  lng: 125.1272385,
  mapsUrl: 'https://maps.app.goo.gl/BER2kKtz41ofMwtv7',
  // Keyless Google Maps embed centred on the listing.
  embedUrl: 'https://maps.google.com/maps?q=6.1107947,125.1272385&z=16&output=embed',
};

export const PHONE = {
  display: '0906 836 0163',
  tel: '+639068360163', // E.164, for tel: links and schema
};

// Open every day. Confirmed by the owner on 2026-12-21 (was 9 PM before).
export const hours = '9AM–10PM, Mon–Sun';
export const hoursLong = '9:00 AM to 10:00 PM, Monday to Sunday';
// schema.org openingHoursSpecification values
export const openingHours = { opens: '09:00', closes: '22:00' };

export const rules = [
  'Minors must ride with an adult present.',
  'Every rider signs a waiver before riding.',
];

export type PackageId = 'family' | 'barkadahan' | 'team-building';

export const packages: {
  id: PackageId;
  label: string;
  min: number;
  max: number | null;
  paxLabel: string;
  bestFor: string;
}[] = [
  { id: 'family', label: 'Family', min: 3, max: 6, paxLabel: '3–6', bestFor: 'Parents and kids out for the day. Minors ride with an adult present.' },
  { id: 'barkadahan', label: 'Barkadahan', min: 7, max: 10, paxLabel: '7–10', bestFor: 'Your whole barkada on the track at once, racing each other.' },
  { id: 'team-building', label: 'Team Building', min: 10, max: null, paxLabel: '10+', bestFor: 'Companies, schools and organizations looking for a group activity.' },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: 'How much is a ride?',
    a: `A regular ride is ${ride.price} per rider and includes a helmet, a safety briefing, and ${ride.laps} laps. For group packages, message us on Messenger for a group rate.`,
  },
  {
    q: 'Is it safe?',
    a: 'Every rider wears a helmet and gets a safety briefing before riding, and every rider signs a waiver before going on the track.',
  },
  {
    q: 'Is it beginner-friendly?',
    a: 'Yes. No experience needed. The safety briefing covers how to drive the kart and the track rules before you start.',
  },
  {
    q: 'Can kids ride?',
    a: 'Minors must be accompanied by an adult. Bringing young kids? Message us first and we will tell you if they can ride.',
  },
  {
    q: 'What should riders wear?',
    a: "Comfortable clothes you don't mind getting dusty, since it's a dirt track. We provide the helmet.",
  },
  {
    q: 'Is booking required?',
    a: 'Booking ahead secures your slot, especially for groups. To check same-day availability, message us on Messenger.',
  },
  {
    q: 'What are your hours?',
    a: `We're open ${hoursLong}.`,
  },
];
