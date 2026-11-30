# S.S. Convention Hall Website — Change Guide

## How to Add a New Customer Review

All guest reviews and summary ratings live in **one single file**:
`src/data/reviewsData.js`

Every component across the website (`ReviewsPage`, `GoogleReviewsMapSection` on Homepage & Contact page, and category filters) reads automatically from this file.

### Step 1 — Add a review object to `reviewsList`

Open `src/data/reviewsData.js` and append (or prepend) a new object to the exported `reviewsList` array:

```js
{
  id: 'rev-7',                           // Unique ID string
  name: 'Guest Full Name',               // Customer name as shown on Google
  rating: 5,                             // Integer from 1 to 5
  text: 'Full genuine review text...',   // Quote shown inside the card
  date: 'Nov 2026',                      // Date or relative time string (e.g. "1 week ago")
  category: 'weddings',                  // One of: "weddings" | "receptions" | "facilities" | "dining"
  source: 'Google',                      // Source label (defaults to "Google")

  // Optional fields:
  avatarInitial: 'G',                    // Single letter in avatar circle (defaults to first letter of name)
  avatarBg: 'bg-amber-800',              // Tailwind color class for avatar circle
  badge: 'Verified Host',                // Small label under name (e.g. "Local Guide")
  reviewsCount: 12,                      // Reviewer total Google reviews count
  eventTag: 'Wedding Ceremony',          // Event / hall highlight pill
  helpfulCount: 0,                       // Initial helpful count
  verified: true,                        // Shows "Verified Visit" badge
  photoCount: 4,                         // Optional photo count badge
  reviewUrl: 'https://maps.app.goo.gl/...' // Optional direct link to the individual review
}
```

### Step 2 — Update the overall summary (optional)

In the same file (`src/data/reviewsData.js`), update `reviewsSummary`:
- `averageRating` (e.g., `4.8`)
- `totalCount` (e.g., `128`)
- `ratingDistribution` percentages (`5`, `4`, `3`, `2`, `1`)
- `googleMapsReviewUrl` (default venue Google Maps link)

Note: Keep `aggregateRating` in `index.html` synced if you change `averageRating` or `totalCount`.
