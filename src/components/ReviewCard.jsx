import React, { useState } from 'react';
import { Star, ThumbsUp, Check, Camera, ExternalLink } from 'lucide-react';

// Official multi-color Google 'G' logo
export function GoogleIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
      />
    </svg>
  );
}

const LONG_REVIEW_THRESHOLD = 185;

export default function ReviewCard({ review, helpful = false, onToggleHelpful, className = '' }) {
  const [expanded, setExpanded] = useState(false);

  const starsCount = Math.min(5, Math.max(1, Number(review.rating) || 5));
  const initial = review.avatarInitial || review.name?.[0]?.toUpperCase() || 'G';
  const avatarBg = review.avatarBg || 'bg-amber-800';
  const isLong = typeof review.text === 'string' && review.text.length > LONG_REVIEW_THRESHOLD;
  const sourceLabel = review.source || 'Google';

  return (
    <article
      className={`bg-[#5E1628] p-6 rounded-2xl border border-[#D4AF37]/40 shadow-[0_12px_32px_rgba(0,0,0,0.45)] hover:border-amber-400/80 transition-colors flex flex-col justify-between h-full ${className}`}
    >
      <div>
        {/* Top Reviewer Row */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={`w-10 h-10 rounded-full ${avatarBg} text-amber-200 flex items-center justify-center font-bold text-sm border border-[#D4AF37]/50 shadow-sm flex-shrink-0`}
            >
              {initial}
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-white leading-tight truncate">
                {review.name}
              </h3>
              {(review.badge || review.reviewsCount !== undefined) && (
                <div className="flex items-center gap-1.5 mt-0.5 text-[10px]">
                  {review.badge && (
                    <span className="text-amber-300/95 font-medium truncate">{review.badge}</span>
                  )}
                  {review.badge && review.reviewsCount !== undefined && (
                    <span className="text-white/30">•</span>
                  )}
                  {review.reviewsCount !== undefined && (
                    <span className="text-amber-100/70 whitespace-nowrap">
                      {review.reviewsCount} reviews
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-black/35 border border-[#D4AF37]/30 text-[10px] text-amber-100/90 font-semibold flex-shrink-0">
            <GoogleIcon className="w-3.5 h-3.5" />
            <span>{sourceLabel}</span>
          </span>
        </div>

        {/* Rating Stars & Date */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-0.5" aria-label={`${starsCount} out of 5 stars`}>
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 ${
                  i < starsCount ? 'fill-amber-400 text-amber-400' : 'text-amber-400/30'
                }`}
              />
            ))}
          </div>
          {review.date && (
            <span className="text-[11px] text-amber-100/70 font-light">{review.date}</span>
          )}
        </div>

        {/* Optional Event Tag & Photo Count */}
        {(review.eventTag || review.photoCount > 0) && (
          <div className="flex flex-wrap items-center gap-1.5 mb-3">
            {review.eventTag && (
              <span className="inline-block px-2.5 py-0.5 rounded bg-black/40 border border-[#D4AF37]/30 text-[10px] text-amber-300 font-semibold">
                {review.eventTag}
              </span>
            )}
            {review.photoCount > 0 && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-black/35 border border-[#D4AF37]/25 text-[10px] text-amber-200/90">
                <Camera className="w-3 h-3 text-amber-300" />
                <span>{review.photoCount} photos</span>
              </span>
            )}
          </div>
        )}

        {/* Review Text with Read More support for long entries */}
        <p
          className={`text-xs sm:text-sm text-amber-100/90 leading-relaxed font-normal ${
            isLong && !expanded ? 'line-clamp-4' : ''
          }`}
        >
          &ldquo;{review.text}&rdquo;
        </p>

        {isLong && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="mt-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200 transition-colors cursor-pointer"
          >
            {expanded ? 'Show less' : 'Read more'}
          </button>
        )}
      </div>

      {/* Card Footer */}
      <div className="mt-5 pt-3 border-t border-[#D4AF37]/25 flex items-center justify-between gap-2 text-[11px]">
        <button
          type="button"
          onClick={() => onToggleHelpful?.(review.id)}
          className="inline-flex items-center gap-1.5 text-amber-200/85 hover:text-amber-300 transition-colors cursor-pointer"
        >
          <ThumbsUp className={`w-3.5 h-3.5 ${helpful ? 'fill-amber-400 text-amber-400' : ''}`} />
          <span>Helpful ({(review.helpfulCount || 0) + (helpful ? 1 : 0)})</span>
        </button>

        <div className="flex items-center gap-2.5">
          {review.reviewUrl && (
            <a
              href={review.reviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-amber-300 hover:text-white transition-colors"
            >
              <span>View</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
          {review.verified !== false && (
            <span className="text-emerald-400 font-medium flex items-center gap-1 text-[10px]">
              <Check className="w-3 h-3" /> Verified Visit
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
