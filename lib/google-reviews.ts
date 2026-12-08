import "server-only";

import {
  MANUAL_GOOGLE_REVIEWS,
  type GoogleReviewCollection,
  type NormalizedGoogleReview,
} from "@/lib/data/google-reviews";
import { cacheLife, cacheTag } from "next/cache";
import { z } from "zod";

const TOKEN_ENDPOINT = "https://oauth2.googleapis.com/token";
const REVIEWS_ENDPOINT = "https://mybusiness.googleapis.com/v4";
const BUSINESS_INFORMATION_ENDPOINT =
  "https://mybusinessbusinessinformation.googleapis.com/v1";
const REQUEST_TIMEOUT_MS = 8_000;
const MAX_VISIBLE_REVIEWS = 10;
const MAX_REVIEW_PAGES = 3;

const httpsUrl = z.string().url().refine((value) => value.startsWith("https://"));
const imageUrl = z.string().refine(
  (value) => value.startsWith("/") || httpsUrl.safeParse(value).success,
  "Profile images must use a local path or HTTPS URL."
);
const isoDate = z.iso.date();

const reviewSchema = z.object({
  id: z.string().trim().min(1),
  source: z.literal("google"),
  reviewer: z.object({
    name: z.string().trim().min(1).max(100),
    profileImageUrl: imageUrl.optional(),
  }),
  rating: z.union([
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
  ]),
  text: z.string().trim().min(1).max(5000),
  reviewedAt: isoDate,
  reviewUrl: httpsUrl,
});

const collectionSchema = z.object({
  source: z.literal("google"),
  businessName: z.string().trim().min(1).max(150),
  businessProfileUrl: httpsUrl.optional(),
  writeReviewUrl: httpsUrl.optional(),
  ratingSummary: z
    .object({
      rating: z.number().min(1).max(5),
      reviewCount: z.number().int().positive(),
      verifiedAt: isoDate,
    })
    .optional(),
  reviews: z.array(reviewSchema),
});

const credentialsSchema = z.object({
  clientId: z.string().trim().min(1),
  clientSecret: z.string().trim().min(1),
  refreshToken: z.string().trim().min(1),
  accountId: z.string().trim().min(1),
  locationId: z.string().trim().min(1),
});

const tokenResponseSchema = z.object({
  access_token: z.string().min(1),
});

const googleReviewSchema = z.object({
  name: z.string().optional(),
  reviewId: z.string().min(1),
  reviewer: z
    .object({
      profilePhotoUrl: z.string().optional(),
      displayName: z.string().optional(),
      isAnonymous: z.boolean().optional(),
    })
    .optional(),
  starRating: z.string(),
  comment: z.string().optional(),
  createTime: z.string(),
});

const reviewsResponseSchema = z.object({
  reviews: z.array(googleReviewSchema).optional().default([]),
  averageRating: z.number().min(1).max(5).optional(),
  totalReviewCount: z.number().int().nonnegative().optional(),
  nextPageToken: z.string().optional(),
});

const locationResponseSchema = z.object({
  title: z.string().trim().min(1).optional(),
  metadata: z
    .object({
      mapsUri: httpsUrl.optional(),
      newReviewUri: httpsUrl.optional(),
    })
    .optional(),
});

const ratingMap = {
  ONE: 1,
  TWO: 2,
  THREE: 3,
  FOUR: 4,
  FIVE: 5,
} as const;

type GoogleReview = z.infer<typeof googleReviewSchema>;

class GoogleBusinessProfileError extends Error {
  constructor(
    message: string,
    readonly operation: "credentials" | "token" | "reviews" | "location",
    readonly status?: number
  ) {
    super(message);
    this.name = "GoogleBusinessProfileError";
  }
}

interface FallbackLogDetails {
  operation?: GoogleBusinessProfileError["operation"];
  status?: number;
  name?: string;
  message: string;
}

function fallbackLogDetails(error: unknown): FallbackLogDetails {
  if (error instanceof GoogleBusinessProfileError) {
    return {
      operation: error.operation,
      ...(error.status !== undefined ? { status: error.status } : {}),
      message: error.message,
    };
  }

  if (error instanceof Error) {
    return { name: error.name, message: error.message };
  }

  return { message: "Unknown Google Business Profile integration failure." };
}

function logFallback(error: unknown) {
  const details = fallbackLogDetails(error);
  const message = `Google Business Profile reviews fallback activated: ${JSON.stringify(details)}`;

  if (process.env.NODE_ENV === "production" && details.operation !== "credentials") {
    console.error(message);
    return;
  }

  console.warn(message);
}

function optionalHttpsUrl(value: string | undefined) {
  const result = httpsUrl.safeParse(value?.trim());
  return result.success ? result.data : undefined;
}

function resourceId(value: string, prefix: "accounts" | "locations") {
  const normalized = value.trim().replace(/^\/+|\/+$/g, "");
  const id = normalized.startsWith(`${prefix}/`)
    ? normalized.slice(prefix.length + 1)
    : normalized;

  if (!/^[A-Za-z0-9_-]+$/.test(id)) {
    throw new GoogleBusinessProfileError(
      `Invalid Google Business Profile ${prefix} identifier.`,
      "credentials"
    );
  }

  return id;
}

function getCredentials() {
  const parsed = credentialsSchema.safeParse({
    clientId: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    refreshToken: process.env.GOOGLE_REFRESH_TOKEN,
    accountId: process.env.GOOGLE_BUSINESS_ACCOUNT_ID,
    locationId: process.env.GOOGLE_BUSINESS_LOCATION_ID,
  });

  if (!parsed.success) {
    throw new GoogleBusinessProfileError(
      "Google Business Profile credentials are incomplete.",
      "credentials"
    );
  }

  return {
    ...parsed.data,
    accountId: resourceId(parsed.data.accountId, "accounts"),
    locationId: resourceId(parsed.data.locationId, "locations"),
  };
}

async function fetchJson(
  url: string,
  init: RequestInit,
  operation: GoogleBusinessProfileError["operation"]
) {
  let response: Response;

  try {
    response = await fetch(url, {
      ...init,
      cache: "no-store",
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch {
    throw new GoogleBusinessProfileError(
      `Google Business Profile ${operation} request failed.`,
      operation
    );
  }

  if (!response.ok) {
    throw new GoogleBusinessProfileError(
      `Google Business Profile ${operation} request returned HTTP ${response.status}.`,
      operation,
      response.status
    );
  }

  try {
    return await response.json();
  } catch {
    throw new GoogleBusinessProfileError(
      `Google Business Profile ${operation} response was not valid JSON.`,
      operation,
      response.status
    );
  }
}

async function getAccessToken(credentials: ReturnType<typeof getCredentials>) {
  const body = new URLSearchParams({
    client_id: credentials.clientId,
    client_secret: credentials.clientSecret,
    refresh_token: credentials.refreshToken,
    grant_type: "refresh_token",
  });
  const payload = await fetchJson(
    TOKEN_ENDPOINT,
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
    },
    "token"
  );
  const parsed = tokenResponseSchema.safeParse(payload);

  if (!parsed.success) {
    throw new GoogleBusinessProfileError(
      "Google OAuth token response did not include an access token.",
      "token"
    );
  }

  return parsed.data.access_token;
}

function authorizationHeaders(accessToken: string) {
  return {
    Accept: "application/json",
    Authorization: `Bearer ${accessToken}`,
  };
}

async function getLocation(locationId: string, accessToken: string) {
  const url = new URL(`${BUSINESS_INFORMATION_ENDPOINT}/locations/${locationId}`);
  url.searchParams.set("readMask", "title,metadata");
  const payload = await fetchJson(
    url.toString(),
    { headers: authorizationHeaders(accessToken) },
    "location"
  );
  const parsed = locationResponseSchema.safeParse(payload);

  if (!parsed.success) {
    throw new GoogleBusinessProfileError(
      "Google Business Profile location response was invalid.",
      "location"
    );
  }

  return parsed.data;
}

async function getReviewPages(
  accountId: string,
  locationId: string,
  accessToken: string
) {
  const reviews: GoogleReview[] = [];
  let summary: Pick<
    z.infer<typeof reviewsResponseSchema>,
    "averageRating" | "totalReviewCount"
  > = {};
  let pageToken: string | undefined;

  for (let page = 0; page < MAX_REVIEW_PAGES; page += 1) {
    const url = new URL(
      `${REVIEWS_ENDPOINT}/accounts/${accountId}/locations/${locationId}/reviews`
    );
    url.searchParams.set("pageSize", "50");
    url.searchParams.set("orderBy", "updateTime desc");
    if (pageToken) url.searchParams.set("pageToken", pageToken);

    const payload = await fetchJson(
      url.toString(),
      { headers: authorizationHeaders(accessToken) },
      "reviews"
    );
    const parsed = reviewsResponseSchema.safeParse(payload);

    if (!parsed.success) {
      throw new GoogleBusinessProfileError(
        "Google Business Profile reviews response was invalid.",
        "reviews"
      );
    }

    summary = {
      averageRating: parsed.data.averageRating ?? summary.averageRating,
      totalReviewCount: parsed.data.totalReviewCount ?? summary.totalReviewCount,
    };
    reviews.push(...parsed.data.reviews);
    pageToken = parsed.data.nextPageToken;

    const writtenReviewCount = reviews.filter((review) => review.comment?.trim()).length;
    if (!pageToken || writtenReviewCount >= MAX_VISIBLE_REVIEWS) break;
  }

  return { reviews, ...summary };
}

function normalizeReview(
  review: GoogleReview,
  reviewUrl: string
): NormalizedGoogleReview | null {
  const text = review.comment?.trim();
  const rating = ratingMap[review.starRating as keyof typeof ratingMap];
  const reviewedAt = new Date(review.createTime);

  if (!text || !rating || Number.isNaN(reviewedAt.getTime())) return null;

  const anonymous = review.reviewer?.isAnonymous;
  const displayName = review.reviewer?.displayName?.trim();
  const profileImageUrl = optionalHttpsUrl(review.reviewer?.profilePhotoUrl);

  return {
    id: review.name ?? review.reviewId,
    source: "google",
    reviewer: {
      name: anonymous || !displayName ? "Google user" : displayName.slice(0, 100),
      ...(!anonymous && profileImageUrl ? { profileImageUrl } : {}),
    },
    rating,
    text: text.slice(0, 5000),
    reviewedAt: reviewedAt.toISOString().slice(0, 10),
    reviewUrl,
  };
}

/**
 * Returns cached Business Profile data and degrades to the validated manual
 * collection when credentials are absent or Google is temporarily unavailable.
 */
export async function getGoogleReviews(): Promise<GoogleReviewCollection> {
  "use cache";

  cacheTag("google-business-reviews");
  try {
    const credentials = getCredentials();
    const accessToken = await getAccessToken(credentials);
    const [location, reviewData] = await Promise.all([
      getLocation(credentials.locationId, accessToken),
      getReviewPages(credentials.accountId, credentials.locationId, accessToken),
    ]);
    const businessProfileUrl =
      location.metadata?.mapsUri ?? optionalHttpsUrl(process.env.GOOGLE_REVIEW_URL);
    const reviewUrl = businessProfileUrl ?? "https://www.google.com/maps";
    const normalizedReviews = reviewData.reviews
      .map((review) => normalizeReview(review, reviewUrl))
      .filter((review): review is NormalizedGoogleReview => review !== null)
      .slice(0, MAX_VISIBLE_REVIEWS);

    const collection: GoogleReviewCollection = {
      source: "google",
      businessName:
        location.title?.slice(0, 150) ?? MANUAL_GOOGLE_REVIEWS.businessName,
      businessProfileUrl,
      writeReviewUrl:
        location.metadata?.newReviewUri ?? optionalHttpsUrl(process.env.GOOGLE_REVIEW_URL),
      ratingSummary:
        reviewData.averageRating !== undefined &&
        reviewData.totalReviewCount !== undefined &&
        reviewData.totalReviewCount > 0
          ? {
              rating: reviewData.averageRating,
              reviewCount: reviewData.totalReviewCount,
              verifiedAt: new Date().toISOString().slice(0, 10),
            }
          : undefined,
      reviews: normalizedReviews,
    };

    const parsed = collectionSchema.safeParse(collection);
    if (!parsed.success) {
      throw new GoogleBusinessProfileError(
        "Normalized Google Business Profile review data was invalid.",
        "reviews"
      );
    }

    cacheLife({
      stale: 60 * 60,
      revalidate: 6 * 60 * 60,
      expire: 7 * 24 * 60 * 60,
    });
    return parsed.data;
  } catch (error) {
    cacheLife({ stale: 60, revalidate: 60, expire: 5 * 60 });
    logFallback(error);
    return getFallbackReviews();
  }
}

function getFallbackReviews(): GoogleReviewCollection {
  const parsed = collectionSchema.safeParse(MANUAL_GOOGLE_REVIEWS);

  if (!parsed.success) {
    throw new Error("Manual Google review fallback data failed validation.");
  }

  const fallbackUrl = optionalHttpsUrl(process.env.GOOGLE_REVIEW_URL);
  return {
    ...parsed.data,
    businessProfileUrl: parsed.data.businessProfileUrl ?? fallbackUrl,
    writeReviewUrl: parsed.data.writeReviewUrl ?? fallbackUrl,
  };
}
