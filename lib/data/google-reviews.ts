type GoogleReviewRating = 1 | 2 | 3 | 4 | 5;

export interface NormalizedGoogleReview {
  id: string;
  source: "google";
  reviewer: {
    name: string;
    profileImageUrl?: string;
  };
  rating: GoogleReviewRating;
  text: string;
  reviewedAt: string;
  reviewUrl: string;
}

interface VerifiedGoogleRatingSummary {
  rating: number;
  reviewCount: number;
  verifiedAt: string;
}

export interface GoogleReviewCollection {
  source: "google";
  businessName: string;
  businessProfileUrl?: string;
  writeReviewUrl?: string;
  ratingSummary?: VerifiedGoogleRatingSummary;
  reviews: readonly NormalizedGoogleReview[];
}

/**
 * Validated fallback used when the Business Profile API is unavailable. Add only
 * genuine reviews and keep ratingSummary absent unless it is verified as a whole.
 */
// TODO(owner): Optionally add verified real Google review entries (name, rating, text, date, reviewUrl)
// as a fallback when live Business Profile API credentials are unavailable. Do not invent aggregate ratings.
export const MANUAL_GOOGLE_REVIEWS: GoogleReviewCollection = {
  source: "google",
  businessName: "Simpluxe Technologies",
  reviews: [],
};

export const GOOGLE_REVIEWS_COPY = {
  eyebrow: "Client perspectives",
  title: "Good work. Genuine feedback.",
  description: "What our clients share about working with us.",
  viewAll: "View on Google",
  writeReview: "Share your experience",
  viewReview: "View on Google Maps",
  verificationNotice: "Reviews and the aggregate rating are retrieved from Simpluxe Technologies' Google Business Profile.",
  reviewPolicy: "Review policy",
  sliderLabel: "Google client reviews",
  slideToExplore: "Client reviews",
  previousReview: "Show previous review",
  nextReview: "Show next review",
  goToReview: (position: number, total: number) => `Show review ${position} of ${total}`,
  noWrittenReviewsTitle: "Google reviews are temporarily unavailable",
  noWrittenReviewsBody: "You can still view the current business profile or share your experience directly on Google.",
  attribution: "Google Maps",
  starsLabel: (rating: number) => `${rating} out of 5 stars`,
  reviewsLabel: (count: number) => `${count} ${count === 1 ? "review" : "reviews"}`,
  overallLabel: (rating: number, count: number) => `Google rating: ${rating} out of 5 from ${count} ${count === 1 ? "review" : "reviews"}`,
  reviewCardLabel: (position: number, total: number, reviewer: string) => `Review ${position} of ${total} by ${reviewer}`,
} as const;
