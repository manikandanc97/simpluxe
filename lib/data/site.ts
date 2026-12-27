

import { cloudinaryImageUrl } from "@/lib/cloudinary";

/** Brand headline fragments are shared by the hero and footer. */
export const TAGLINE = {
  line1: "Keep It Simple.",
  line2Prefix: "Make It ",
  highlight: "Luxury.",
} as const;

// site
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://simpluxe.in").replace(/\/+$/, "");
const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "connect@simpluxe.in";
function formatPhoneDisplay(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  return raw.trim();
}

const contactPhone = formatPhoneDisplay(process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "+91 86757 48207");
const contactAddress =
  "5/227 A, Saradhamani Layout, Near KVS Colony, Kanakkampalayam, Udumalpet, Tamil Nadu 642126, India";
const linkedinUrl = "https://www.linkedin.com/company/simpluxe-technologies";
const instagramUrl = "https://www.instagram.com/simpluxetechnologies/";

function verifiedHttpsUrl(value: string | undefined) {
  const candidate = value?.trim();
  if (!candidate) return "";

  try {
    const url = new URL(candidate);
    return url.protocol === "https:" ? url.toString() : "";
  } catch {
    return "";
  }
}

export const BUSINESS_ENTITY = {
  name: "Simpluxe Technologies",
  alternateName: "Simpluxe",
  description:
    "Simpluxe Technologies is a software and digital product studio offering custom websites, web applications, mobile apps, SaaS products, e-commerce systems, UI/UX design and brand identity services.",
  url: siteUrl,
  email: contactEmail,
  telephone: contactPhone,
  address: {
    plusCode: "H7C2+3HP",
    streetAddress: "5/227 A, Saradhamani Layout, Near KVS Colony",
    city: "Udumalpet",
    locality: "Kanakkampalayam",
    region: "Tamil Nadu",
    postalCode: "642126",
    countryCode: "IN",
    countryName: "India",
    formatted: "5/227 A, Saradhamani Layout, Near KVS Colony, Kanakkampalayam, Udumalpet, Tamil Nadu 642126, India",
  },
  geo: {
    latitude: 10.5702125,
    longitude: 77.2514531,
  },
  mapUrl: "https://maps.app.goo.gl/32fMW3cbY1o16SKG9",
  serviceAreas: [
    { type: "City", name: "Udumalpet" },
    { type: "City", name: "Tiruppur" },
    { type: "City", name: "Coimbatore" },
    { type: "AdministrativeArea", name: "Tamil Nadu" },
    { type: "Country", name: "India", identifier: "IN" },
  ],
  languages: ["en"],
  socialProfiles: {
    twitter: verifiedHttpsUrl(process.env.NEXT_PUBLIC_TWITTER_URL),
    linkedin: verifiedHttpsUrl(process.env.NEXT_PUBLIC_LINKEDIN_URL) || linkedinUrl,
    instagram: verifiedHttpsUrl(process.env.NEXT_PUBLIC_INSTAGRAM_URL) || instagramUrl,
    youtube: verifiedHttpsUrl(process.env.NEXT_PUBLIC_YOUTUBE_URL),
    github: verifiedHttpsUrl(process.env.NEXT_PUBLIC_GITHUB_URL),
  },
} as const;

export const BRAND_LOGO = {
  src: cloudinaryImageUrl({
    publicId: "simpluxe/brand/simpluxe-logo.png",
    version: "1798364491",
  }),
  width: 720,
  height: 192,
} as const;

export const BRAND_MARK = {
  src: cloudinaryImageUrl({
    publicId: "simpluxe/brand/simpluxe-mark.png",
    version: "1798364492",
  }),
  width: 384,
  height: 384,
} as const;

export const BRAND_FAVICON = {
  src: cloudinaryImageUrl({
    publicId: "simpluxe/brand/favicon.png",
    version: "1798364493",
  }),
  width: 96,
  height: 96,
} as const;

export const SITE = {
  name: BUSINESS_ENTITY.alternateName,
  tagline: `${TAGLINE.line1} ${TAGLINE.line2Prefix}${TAGLINE.highlight}`,
  url: BUSINESS_ENTITY.url,
  email: BUSINESS_ENTITY.email,
  phone: BUSINESS_ENTITY.telephone,
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, ""),
  contactAddress,
  contactMapQuery: `${BUSINESS_ENTITY.name}, ${contactAddress}`,
  contactMapUrl: BUSINESS_ENTITY.mapUrl,
  location: "", // TODO(owner): e.g. "Based in Tamil Nadu, India · working worldwide"
  responseTime: "", // TODO(owner): e.g. "within one business day"
  availability: "",
  twitter: BUSINESS_ENTITY.socialProfiles.twitter,
  linkedin: BUSINESS_ENTITY.socialProfiles.linkedin,
  instagram: BUSINESS_ENTITY.socialProfiles.instagram,
  youtube: BUSINESS_ENTITY.socialProfiles.youtube,
  github: BUSINESS_ENTITY.socialProfiles.github,
} as const;
