import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, ShieldCheck, MessageSquare, ExternalLink, Calendar } from 'lucide-react';
import SEO from '../components/SEO';
import Reveal from '../components/Reveal';
import SectionHeader from '../components/SectionHeader';
import ResponsiveImage from '../components/ResponsiveImage';
import GoogleReviewsMapSection from '../components/GoogleReviewsMapSection';
import ReviewCard, { GoogleIcon } from '../components/ReviewCard';
import { WhatsAppButton, CallButton } from '../components/ContactButtons';
import { reviewsList, reviewsSummary, reviewCategories } from '../data/reviewsData';

const DISTRIBUTION_LEVELS = [5, 4, 3, 2, 1];

export default function ReviewsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [helpfulMap, setHelpfulMap] = useState({});

  const dist = reviewsSummary.ratingDistribution || {};
  const googleReviewLink = reviewsSummary.googleMapsReviewUrl;

  const filteredReviews = selectedCategory === 'all'
    ? reviewsList
    : reviewsList.filter((r) => r.category === selectedCategory);

  const toggleHelpful = (id) => {
    setHelpfulMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="bg-[#450B17] text-latte min-h-screen overflow-x-clip selection:bg-[#C5A059] selection:text-[#0D0204]">
      <SEO
        title="Guest Reviews & Google Ratings | S.S. Convention Meerpet, Hyderabad"
        description={`Rated ${reviewsSummary.averageRating} out of 5.0 stars on Google Maps based on ${reviewsSummary.totalCount}+ reviews. Read guest experiences across Hall Agasthya (Max 400 Guests), Hall Vasishta (Max 600 Guests), and Hall Koundinya (Max 250 Guests).`}
        keywords="S.S. Convention Reviews, SS Convention Meerpet Reviews, Wedding Hall Reviews Meerpet, Function Hall Feedback Hyderabad, Banquet Hall Reviews Jillelaguda"
        canonical="/reviews"
      />

      {/* Hero Banner */}
      <section className="relative min-h-[38vh] sm:min-h-[50vh] flex items-end pt-24 pb-10 sm:pt-32 sm:pb-14 border-b border-[#D4AF37]/30">
        <ResponsiveImage
          src="/assets/03_reception/reception_lord_balaji_buddha_foyer_10.jpeg"
          alt="S.S. Convention Grand Welcome Foyer and Guest Reception Lounge in Meerpet, Hyderabad"
          sizes="(max-width: 767px) 140vw, 100vw"
          priority
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2A060E] via-black/40 sm:via-black/25 to-black/20 sm:to-black/10" />
        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-[11px] tracking-[0.3em] uppercase text-amber-300 font-semibold mb-3">
              Google Business Profile · Meerpet, Hyderabad
            </p>
            <h1 className="font-cinzel text-3xl sm:text-5xl lg:text-6xl font-bold tracking-wide leading-[1.1] uppercase">
              WHAT OUR GUESTS SAY
              <span className="block normal-case text-transparent bg-clip-text bg-gradient-to-r from-[#EED9A6] to-[#C5A059] text-xl sm:text-3xl mt-2 font-normal">
                Reflections &amp; Stories from S.S. Convention, Hyderabad
              </span>
            </h1>
            <div className="mt-5 h-px w-24 bg-gradient-to-r from-[#C5A059] to-transparent" />
            <p className="mt-5 max-w-2xl text-base sm:text-lg text-mocha leading-relaxed">
              Rated {reviewsSummary.averageRating} / 5.0 stars across {reviewsSummary.totalCount}+ Google reviews from families who hosted weddings, receptions, and celebrations at S.S. Convention A/C.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Main Testimonials Section */}
      <section className="py-14 sm:py-20 bg-[#3D0A14] border-b border-[#D4AF37]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Guest Voices & Reflections" title="Verified Guest Testimonials">
            Explore authentic customer experiences from weddings, receptions, sangeets, and family celebrations.
          </SectionHeader>

          {/* Overall Rating Summary Banner */}
          <Reveal className="mb-10">
            <div className="bg-gradient-to-r from-[#2D060F] via-[#4A0E1B] to-[#2D060F] rounded-3xl border-2 border-[#D4AF37]/45 p-6 sm:p-8 shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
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
                      Based on {reviewsSummary.totalCount}+ Google Maps reviews
                    </p>
                  </div>
                </div>

                {/* Rating Distribution Bars */}
                <div className="lg:col-span-4 space-y-2 border-t lg:border-t-0 border-[#D4AF37]/20 pt-4 lg:pt-0">
                  {DISTRIBUTION_LEVELS.map((stars) => {
                    const pct = dist[stars] ?? 0;
                    const barOpacity =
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
                          <div className={`h-full ${barOpacity} rounded-full`} style={{ width: `${pct}%` }} />
                        </div>
                        <span className="w-8 text-right text-amber-300 font-bold">{pct}%</span>
                      </div>
                    );
                  })}
                </div>

                {/* Action Links */}
                <div className="lg:col-span-4 flex flex-col gap-3 justify-center border-t lg:border-t-0 border-[#D4AF37]/20 pt-4 lg:pt-0">
                  <a
                    href={googleReviewLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#3D0A14] font-cinzel font-bold text-[11px] sm:text-xs uppercase tracking-wider flex items-center justify-center gap-2 whitespace-nowrap shadow-md transition-all cursor-pointer"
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

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            {reviewCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-cinzel tracking-wider transition-colors cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-gradient-to-r from-[#B8860B] via-[#EED9A6] to-[#C5A059] text-[#1C0409] font-bold shadow-lg'
                    : 'bg-[#2A050D] text-mocha border border-[#D4AF37]/30 hover:border-amber-400/70 hover:text-latte'
                }`}
              >
                {cat.id === 'all' ? `All Reviews (${reviewsList.length})` : cat.label}
              </button>
            ))}
          </div>

          {/* Mobile: Horizontal Swipeable Track; Desktop: Clean 3-Column Grid */}
          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-3 md:pb-0 no-scrollbar -mx-4 px-4 md:mx-0 md:px-0">
            {filteredReviews.map((rev, i) => (
              <Reveal key={rev.id} delay={i * 0.05} className="w-[84vw] sm:w-[340px] md:w-auto flex-shrink-0 snap-center h-auto md:h-full">
                <ReviewCard
                  review={rev}
                  helpful={Boolean(helpfulMap[rev.id])}
                  onToggleHelpful={toggleHelpful}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Google Maps Business Location Reference */}
      <GoogleReviewsMapSection showReviewsBlock={false} showMapBlock={true} />

      {/* Closing CTA */}
      <section className="py-20 bg-gradient-to-br from-[#7A1F31] via-[#5F1524] to-[#450B17] text-center">
        <Reveal className="max-w-3xl mx-auto px-4">
          <h2 className="font-cinzel text-3xl sm:text-4xl font-bold tracking-wide">
            Celebrate With Us &amp; Share Your Story
          </h2>
          <p className="mt-4 text-mocha leading-relaxed">
            Visit S.S. Convention in Meerpet to tour Hall Agasthya, Hall Vasishta, and Hall Koundinya in person.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link to="/contact" className="btn-gold">
              <Calendar className="w-4 h-4" /> Schedule a venue tour
            </Link>
            <WhatsAppButton
              label="Chat on WhatsApp"
              message="Hello S.S. Convention Hall, I would like to share feedback or enquire about booking a hall visit."
            />
            <CallButton />
          </div>
        </Reveal>
      </section>
    </div>
  );
}
