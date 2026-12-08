const fs = require("node:fs");
const path = require("node:path");

const read = (file) => fs.readFileSync(path.join(process.cwd(), file), "utf8");
const data = read("lib/data/google-reviews.ts");
const adapter = read("lib/google-reviews.ts");
const section = read("components/sections/google-reviews.tsx");
const slider = read("components/sections/google-reviews/reviews-slider.tsx");
const envExample = read(".env.example");
const reviewSource = [data, adapter, section, slider].join("\n");

const failures = [];
const assert = (condition, message) => {
  if (!condition) failures.push(message);
};

assert(/import "server-only"/.test(adapter), "Review credentials are not protected by a server-only boundary.");
assert(/oauth2\.googleapis\.com\/token/.test(adapter), "Google OAuth refresh-token exchange is missing.");
assert(/mybusiness\.googleapis\.com\/v4/.test(adapter), "Business Profile Reviews API endpoint is missing.");
assert(/mybusinessbusinessinformation\.googleapis\.com\/v1/.test(adapter), "Business Profile location metadata endpoint is missing.");
assert(/"use cache"/.test(adapter) && /cacheLife\(/.test(adapter), "Review responses are not cached with an explicit lifetime.");
assert(/cache: "no-store"/.test(adapter), "OAuth and upstream requests must be owned by the review cache.");
assert(/AbortSignal\.timeout/.test(adapter), "Upstream review requests do not have a timeout.");
assert(/MAX_VISIBLE_REVIEWS/.test(adapter), "The rendered review collection is not bounded.");
assert(/getFallbackReviews/.test(adapter), "Validated outage fallback is missing.");
assert(/console\.warn\(message\)/.test(adapter), "Expected development fallback must not trigger a console error overlay.");
assert(/export interface NormalizedGoogleReview/.test(data), "Normalized review type is missing.");
assert(/export const MANUAL_GOOGLE_REVIEWS/.test(data), "Manual outage fallback collection is missing.");
assert(/reviews: \[\]/.test(data), "Unverified review content was added to the default fallback.");
assert(!/places\.googleapis\.com/.test(reviewSource), "A Google Places endpoint remains in review rendering code.");
assert(!/GOOGLE_PLACES_API_KEY|GOOGLE_PLACE_ID/.test(reviewSource), "Legacy Google Places credentials remain in review code.");
assert(/if \(!hasMultiple\)/.test(slider), "Single-review navigation suppression is missing.");
assert(/reviewerInitials/.test(slider), "Initials avatar fallback is missing.");
assert(/await getGoogleReviews\(\)/.test(section), "The server component does not await live reviews.");

for (const name of [
  "GOOGLE_CLIENT_ID",
  "GOOGLE_CLIENT_SECRET",
  "GOOGLE_REFRESH_TOKEN",
  "GOOGLE_BUSINESS_ACCOUNT_ID",
  "GOOGLE_BUSINESS_LOCATION_ID",
]) {
  assert(new RegExp(`^${name}=`, "m").test(envExample), `${name} is missing from .env.example.`);
}

if (failures.length) {
  console.error(failures.map((failure) => `- ${failure}`).join("\n"));
  process.exit(1);
}

console.log("Google Reviews checks passed: server-only OAuth, Business Profile API, bounded normalization, caching, and fallback.");
