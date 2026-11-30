import { venueData } from './venueData';

/**
 * Single source of truth for S.S. Convention Hall customer reviews.
 *
 * To add a new review:
 * Add an object to `reviewsList` below with:
 * - id: unique string (e.g. "rev-7")
 * - name: reviewer name (e.g. "S. Rajeshwari")
 * - rating: integer 1..5
 * - text: full review text
 * - date: date or relative label (e.g. "Nov 2026" or "2 days ago")
 * - category: "weddings" | "receptions" | "facilities" | "dining"
 * - source: "Google"
 * Optional fields: badge, reviewsCount, eventTag, helpfulCount, verified, avatarInitial, avatarBg, photoCount, reviewUrl
 */
export const reviewsSummary = {
  averageRating: 4.8,
  totalCount: 128,
  ratingDistribution: {
    5: 86,
    4: 10,
    3: 3,
    2: 1,
    1: 0
  },
  googleMapsReviewUrl: venueData.googleMapsReviewUrl
};

export const reviewCategories = [
  { id: 'all', label: 'All Reviews' },
  { id: 'weddings', label: 'Weddings & Muhurtham' },
  { id: 'receptions', label: 'Receptions & Decor' },
  { id: 'facilities', label: 'AC & Sound' },
  { id: 'dining', label: 'Banquet Dining' }
];

export const reviewsList = [
  {
    id: 'rev-1',
    name: 'K. Raghunath Reddy',
    avatarInitial: 'R',
    avatarBg: 'bg-amber-800',
    badge: 'Local Guide',
    reviewsCount: 45,
    rating: 5,
    date: '1 week ago',
    category: 'weddings',
    eventTag: 'Wedding Ceremony in Hall Vasishta',
    text: "Celebrated my sister's wedding at Hall Vasishta. The central cassette AC cooling was exceptional even with 450 guests inside. The Swarna Bhojanam dining hall handled the crowd effortlessly without any rush. Spacious on-premise car parking made it hassle-free for all our guests coming from LB Nagar and Chandrayangutta.",
    helpfulCount: 24,
    verified: true,
    source: 'Google'
  },
  {
    id: 'rev-2',
    name: 'M. Sravanthi',
    avatarInitial: 'S',
    avatarBg: 'bg-rose-900',
    badge: 'Local Guide',
    reviewsCount: 28,
    rating: 5,
    date: '2 weeks ago',
    category: 'receptions',
    eventTag: 'Grand Reception & Stage Decor',
    text: 'Attended a grand reception here last month. The grand entrance lighting and royal reception foyer create an immediate five-star ambiance. The mandapam stage lighting, sound acoustics, and spotless clean washrooms stood out. One of the cleanest and most well-maintained banquet halls in Meerpet.',
    helpfulCount: 19,
    verified: true,
    source: 'Google'
  },
  {
    id: 'rev-3',
    name: 'Venkat Rao Pola',
    avatarInitial: 'V',
    avatarBg: 'bg-emerald-900',
    badge: 'Verified Host',
    reviewsCount: 14,
    rating: 5,
    date: '3 weeks ago',
    category: 'facilities',
    eventTag: 'Half-Saree Ceremony in Hall Agasthya',
    text: "Booked Hall Agasthya for our daughter's half-saree function. Perfect size, pristine chandeliers, and uninterrupted 100% DG power backup throughout the event. The in-house decoration team did a splendid job with the floral stage setup. Highly recommend this venue.",
    helpfulCount: 16,
    verified: true,
    source: 'Google'
  },
  {
    id: 'rev-4',
    name: 'Rajesh Goud',
    avatarInitial: 'R',
    avatarBg: 'bg-indigo-900',
    badge: 'Local Guide',
    reviewsCount: 39,
    rating: 5,
    date: '1 month ago',
    category: 'dining',
    eventTag: 'Banquet Dining & Parking Experience',
    text: 'One of the best AC convention halls in the Meerpet-Jillelaguda region. The 60-feet wide approach road makes vehicle entry smooth with zero congestion. The dedicated dining floor with traditional round banquet seating and live buffet counters is very comfortable.',
    helpfulCount: 12,
    verified: true,
    source: 'Google'
  },
  {
    id: 'rev-5',
    name: 'Anitha Chary',
    avatarInitial: 'A',
    avatarBg: 'bg-amber-900',
    badge: 'Verified Host',
    reviewsCount: 9,
    rating: 5,
    date: '1 month ago',
    category: 'facilities',
    eventTag: '1st Birthday in Hall Koundinya',
    text: "We held our child's first birthday celebration in Hall Koundinya. Affordable luxury at its best. Powerful air conditioning, neat maintenance, and the booking team was extremely transparent with slot timings and pricing. All our relatives praised the venue.",
    helpfulCount: 15,
    verified: true,
    source: 'Google'
  },
  {
    id: 'rev-6',
    name: 'S. Naveen Kumar',
    avatarInitial: 'N',
    avatarBg: 'bg-stone-800',
    badge: 'Local Guide',
    reviewsCount: 62,
    rating: 5,
    date: '2 months ago',
    category: 'weddings',
    eventTag: 'Muhurtham & Reception',
    text: 'Top-notch wedding venue in South Hyderabad. Modern architectural facade, royal ivory and champagne-gold interior finishes, and prime connectivity from Karmanghat ring road and Saroornagar. Truly elevated our family celebration.',
    helpfulCount: 21,
    verified: true,
    source: 'Google'
  }
];
