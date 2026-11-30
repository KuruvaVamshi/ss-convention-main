import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, Navigation, ExternalLink, ShieldCheck, Check, Copy, MessageSquare, ArrowRight } from 'lucide-react';
import { venueData } from '../data/venueData';
import { reviewsList, reviewsSummary, reviewCategories } from '../data/reviewsData';
import Reveal from './Reveal';
import ReviewCard, { GoogleIcon } from './ReviewCard';

const DISTRIBUTION_LEVELS = [5, 4, 3, 2, 1];

export default function GoogleReviewsMapSection({
  showReviewsBlock = true,
  showMapBlock = true,
  compact = true
}) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [copied, setCopied] = useState(false);
  const [helpfulMap, setHelpfulMap] = useState({});

  const handleCopyAddress = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(venueData.address.full);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleHelpfulClick = (id) => {
    setHelpfulMap((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const filteredReviews = selectedCategory === 'all'
    ? reviewsList
    : reviewsList.filter((r) => r.category === selectedCategory);

  const visibleReviews = compact ? filteredReviews.slice(0, 3) : filteredReviews;
  const dist = reviewsSummary.ratingDistribution || {};
  const googleReviewLink = reviewsSummary.googleMapsReviewUrl || venueData.googleMapsUrl;

  return (
    <section id="reviews-and-location" className="py-20 sm:py-28 bg-[#2A050D] text-white relative border-t border-b border-[#D4AF37]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showReviewsBlock && (
          <>
            {/* Header with Google Badge */}
            <Reveal className="text-center max-w-3xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#3D0A14] border border-[#D4AF37]/40 text-amber-300 text-xs font-bold tracking-widest uppercase mb-4 shadow-sm">
                <GoogleIcon className="w-4 h-4" />
                <span>Real-Time Google Maps Reviews &amp; Rating</span>
              </div>
              <h2 className="font-cinzel text-3xl sm:text-5xl font-bold text-white tracking-wide mb-4 uppercase">
                WHAT OUR GUESTS SAY
              </h2>
              <p className="text-amber-100/80 text-sm sm:text-base font-normal leading-relaxed">
                Rated {reviewsSummary.averageRating} out of 5.0 stars on Google Maps. Read experiences from wedding couples, reception hosts, and families who celebrated at S.S. Convention A/C, Meerpet.
              </p>
            </Reveal>

            {/* Google Trust & Overall Rating Summary Banner */}
            <Reveal className="mb-10">
              <div className="bg-gradient-to-r from-[#3D0A14] via-[#4E101E] to-[#3D0A14] rounded-3xl border-2 border-[#D4AF37]/45 p-6 sm:p-8 shadow-2xl">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  {/* Score & Stars */}
                  <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-center lg:items-start gap-4 lg:border-r border-[#D4AF37]/25 lg:pr-8 text-center sm:text-left">
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-14 rounded-2xl bg-white/10 border border-[#D4AF37]/50 flex items-center justify-center shadow-inner">
                        <GoogleIcon className="w-8 h-8" />
                      </div>
                      <div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="font-cinzel text-4xl sm:text-5xl font-extrabold text-white">
                            {reviewsSummary.averageRating}
                          </span>
                          <span className="text-amber-300 text-base font-semibold">/ 5.0</span>
                        </div>
                        <div className="flex items-center gap-1 text-amber-400 mt-1">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                          ))}
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="inline-flex items-center gap-1.5 text-xs text-emerald-300 font-semibold bg-emerald-950/60 border border-emerald-500/30 px-3 py-1 rounded-full">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Verified Google Business Profile</span>
                      </div>
                      <p className="text-xs text-amber-100/75 mt-1.5">
                        Based on {reviewsSummary.totalCount}+ customer reviews
                      </p>
                    </div>
                  </div>

                  {/* Rating Bars Distribution */}
                  <div className="lg:col-span-4 space-y-2 border-t lg:border-t-0 border-[#D4AF37]/20 pt-4 lg:pt-0">
                    {DISTRIBUTION_LEVELS.map((stars) => {
                      const pct = dist[stars] ?? 0;
                      const opacityClass =
                        stars === 5
                          ? 'bg-amber-400'
                          : stars === 4
                            ? 'bg-amber-400/80'
                            : stars === 3
                              ? 'bg-amber-400/60'
                              : stars === 2
                                ? 'bg-amber-400/40'
                                : 'bg-amber-400/20';
                      return (
                        <div key={stars} className="flex items-center gap-3 text-xs">
                          <span className="w-12 text-amber-200/90 font-medium">
                            {stars} {stars === 1 ? 'star' : 'stars'}
                          </span>
                          <div className="flex-1 h-2.5 bg-black/40 rounded-full overflow-hidden border border-[#D4AF37]/20">
                            <div className={`h-full ${opacityClass} rounded-full`} style={{ width: `${pct}%` }} />
                          </div>
                          <span className="w-8 text-right text-amber-300 font-bold">{pct}%</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Direct Google Actions */}
                  <div className="lg:col-span-4 flex flex-col gap-3 justify-center border-t lg:border-t-0 border-[#D4AF37]/20 pt-4 lg:pt-0">
                    <a
                      href={googleReviewLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#3D0A14] font-cinzel font-bold text-[11px] sm:text-xs uppercase tracking-wider flex items-center justify-center gap-2 whitespace-nowrap shadow-md hover:brightness-105 transition-all cursor-pointer"
                    >
                      <ExternalLink className="w-4 h-4 flex-shrink-0 text-[#3D0A14]" />
                      <span>Read more reviews on Google</span>
                    </a>
                    <a
                      href={googleReviewLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 px-4 rounded-xl bg-black/50 border border-[#D4AF37]/40 hover:border-amber-400 text-amber-200 hover:text-white font-cinzel font-semibold text-[11px] sm:text-xs uppercase tracking-wider flex items-center justify-center gap-2 whitespace-nowrap transition-all cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4 flex-shrink-0" />
                      <span>Write a Review on Google</span>
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Category Filters */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
              {reviewCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-amber-400 text-[#3D0A14] shadow-lg shadow-amber-400/20 font-bold'
                      : 'bg-[#3D0A14] text-amber-100/85 border border-[#D4AF37]/30 hover:border-amber-400 hover:text-white'
                  }`}
                >
                  {cat.id === 'all' ? `All Reviews (${reviewsSummary.totalCount}+)` : cat.label}
                </button>
              ))}
            </div>

            {/* Review Cards: Swipeable Horizontal Row on Mobile, Clean Grid on Desktop */}
            <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-3 md:pb-0 no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 mb-8">
              {visibleReviews.map((rev) => (
                <Reveal key={rev.id} className="w-[84vw] sm:w-[340px] md:w-auto flex-shrink-0 snap-center h-auto md:h-full">
                  <ReviewCard
                    review={rev}
                    helpful={Boolean(helpfulMap[rev.id])}
                    onToggleHelpful={handleHelpfulClick}
                  />
                </Reveal>
              ))}
            </div>

            {/* View All Reviews CTA */}
            {compact && (
              <div className="flex flex-wrap items-center justify-center gap-3 mb-16">
                <Link to="/reviews" className="btn-gold">
                  <span>View All {reviewsList.length} Guest Reviews</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={googleReviewLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-gold"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Read more reviews on Google</span>
                </a>
              </div>
            )}
          </>
        )}

        {/* Interactive Real-Time Map & Route */}
        {showMapBlock && (
          <Reveal>
            <div className="rounded-3xl overflow-hidden border-2 border-[#D4AF37]/45 shadow-2xl bg-[#24050B]">
              {/* Top Quick Actions Bar */}
              <div className="bg-[#1F0409] p-4 sm:p-5 border-b border-[#D4AF37]/30 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <span className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse shadow-sm" />
                  <div>
                    <span className="font-cinzel text-sm font-bold text-white tracking-wider block">
                      LIVE GOOGLE MAPS ROUTE — S.S CONVENTION
                    </span>
                    <span className="text-[11px] text-amber-200/70">
                      {venueData.address.line1}, {venueData.address.locality}, {venueData.address.city}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <a
                    href={venueData.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl bg-amber-400 text-[#3D0A14] text-xs font-bold tracking-wide flex items-center gap-1.5 hover:bg-amber-300 transition-colors shadow-md cursor-pointer"
                  >
                    <Navigation className="w-4 h-4 text-[#3D0A14]" />
                    <span>Start GPS Directions</span>
                  </a>
                  <a
                    href={venueData.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl bg-black/60 border border-[#D4AF37]/40 text-amber-200 text-xs font-bold tracking-wide flex items-center gap-1.5 hover:text-white hover:border-amber-400 transition-colors cursor-pointer"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Open in Google Maps App</span>
                  </a>
                </div>
              </div>

              {/* Google Maps Official Embed Iframe */}
              <div className="relative w-full h-[420px] sm:h-[480px] bg-[#1E0409]">
                <iframe
                  title="S.S. Convention A/C Meerpet Hyderabad Official Google Map"
                  src={venueData.googleMapsEmbedUrl}
                  className="w-full h-full border-0"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>

              {/* Bottom Quick Landmark Banner */}
              <div className="bg-[#1F0409] px-5 py-3.5 border-t border-[#D4AF37]/30 flex flex-wrap items-center justify-between gap-3 text-xs text-amber-200/80">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <span>Connected via smooth 60-ft wide roads. 5–7 mins from Karmanghat &amp; LB Nagar Ring Road.</span>
                </span>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-black/40 border border-[#D4AF37]/30 text-amber-300 text-xs font-semibold hover:border-amber-400 hover:text-white transition-all cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-300">Address Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-amber-300" />
                      <span>Copy Full Address</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
