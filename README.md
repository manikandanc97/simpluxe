# Simpluxe

Keep It Simple. Make It Luxury.

A Next.js website for Simpluxe, with services, portfolio, about, contact, ideas, and policy pages.

## Stack

- Next.js 16 App Router, React 19, and TypeScript
- Tailwind CSS v4 with shared tokens and utilities in app/globals.css
- Base UI primitives and @animateicons/react icons
- Motion for interactions and animation
- Local Satoshi, Inter, Manrope, and Caveat fonts
- Cloudinary for image delivery
- Zod validation and direct Zoho SMTP / Resend email delivery for lead capture
- Consent-gated Google Analytics 4, Vercel Analytics, and Speed Insights in production

## Setup

Use Node.js 20.9 or newer and npm.

```powershell
npm.cmd ci
Copy-Item .env.example .env.local
npm.cmd run dev
```

On shells without the PowerShell script restriction, npm can be used directly.
Open http://localhost:3000.

Set NEXT_PUBLIC_SITE_URL to the public site origin (http://localhost:3000 for local metadata). The default production origin is https://simpluxe.in.
The example includes the Cloudinary cloud serving the brand mark, favicon, technology logos, and work-page screenshots. Change `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` only when the matching public IDs exist in another cloud. The shared `lib/cloudinary.ts` module builds asset URLs, while `lib/cloudinary-loader.ts` applies responsive width, `f_auto`, and `q_auto` delivery transformations to every `next/image`. Public image delivery does not require `CLOUDINARY_API_KEY` or `CLOUDINARY_API_SECRET`; keep those server-only credentials unset unless an upload feature is added.
Set NEXT_PUBLIC_CONTACT_EMAIL and NEXT_PUBLIC_CONTACT_PHONE for direct contact. LinkedIn and Instagram use the official Simpluxe profiles by default and can be overridden with NEXT_PUBLIC_LINKEDIN_URL and NEXT_PUBLIC_INSTAGRAM_URL. Optional NEXT_PUBLIC_TWITTER_URL, NEXT_PUBLIC_YOUTUBE_URL, and NEXT_PUBLIC_GITHUB_URL configure additional social profiles; blank values hide their links. NEXT_PUBLIC_WHATSAPP_NUMBER is optional and should include the country code; leave it blank to hide WhatsApp links.

Form submissions deliver directly to the team inbox via Zoho SMTP (with optional Resend customer acknowledgements). Cloudinary credentials configure images and cannot deliver form submissions. Without Zoho SMTP and Turnstile credentials, submissions return an error with direct contact options; they are never reported as accepted.

### Google Reviews setup

Reviews are loaded server-side from the Google Business Profile Reviews API. No OAuth value is sent to the browser or exposed through an application API route. Configure these server-only values in Vercel Production:

```dotenv
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GOOGLE_REFRESH_TOKEN=
GOOGLE_BUSINESS_ACCOUNT_ID=
GOOGLE_BUSINESS_LOCATION_ID=
```

The adapter exchanges the refresh token for a short-lived access token, loads the selected location's title and public Google URLs, and retrieves up to 50 reviews per page in newest-updated order. It displays at most 10 written reviews, while the aggregate rating and count come directly from Google's full-location summary. Rating-only reviews remain part of that aggregate but are not rendered as empty cards.

Review data is cached for six hours with stale content available for one hour and a seven-day expiry. OAuth and Google requests run only when that cache regenerates. Requests time out after eight seconds; failed refreshes are logged without credentials or Google response bodies. If credentials are absent outside production or Google is unavailable before a cache exists, the validated `MANUAL_GOOGLE_REVIEWS` collection in `lib/data/google-reviews.ts` is used and retried after one minute.

An optional public URL can support that fallback:

```dotenv
GOOGLE_REVIEW_URL=
```

Production builds fail when any of the five OAuth/account/location variables are missing. Preview and local builds may omit them and exercise the fallback state. `GOOGLE_REVIEW_URL` is optional because the Business Information API normally provides both Maps and write-review URLs. The integration does not use `GOOGLE_PLACES_API_KEY` or `GOOGLE_PLACE_ID`; those legacy Places values can be removed from local and Vercel environments.

The manual fallback must contain only genuine reviews. Multiple reviews enable accessible keyboard, touch, dot, and arrow navigation; a single review displays without carousel controls. `npm.cmd run check:google-reviews` validates the integration guardrails without making an external request.

### Production form setup

The enquiry form delivers directly to the configured team inbox through Zoho SMTP. It does not store enquiries in a database. Set `ZOHO_SMTP_HOST`, `ZOHO_SMTP_PORT`, `ZOHO_SMTP_USER`, `ZOHO_SMTP_PASSWORD`, and `ZOHO_TEAM_EMAIL` in `.env.local` and the Vercel Production environment. Team delivery must be accepted before the form reports success or emits the GA4 `generate_lead` event.

Customer acknowledgement emails are optional and use Resend after the team notification succeeds. Configure `RESEND_API_KEY`, `LEAD_EMAIL_FROM`, and `LEAD_REPLY_TO_EMAIL` to enable them. A customer acknowledgement failure is logged without changing an already accepted team enquiry into a failed submission.

For bot protection, create a [Cloudflare Turnstile widget](https://developers.cloudflare.com/turnstile/get-started/widget-management/dashboard/) with `simpluxe.in` and `www.simpluxe.in` allowed. Add `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` to `.env.local` and the hosting environment, then rebuild. Keep the secret server-side. The shared form verifies each token through Siteverify before delivering the enquiry, checks the `lead` action and production hostname, and renews the widget after failed submissions. Local development uses the same real keys. In Cloudflare, choose a Managed widget and authorize `localhost` and `127.0.0.1` when testing locally. The widget displays Cloudflare's original light theme and standard size, with compact size on narrow screens. Managed mode decides whether a visitor needs to click the human-verification checkbox or can be verified automatically. Every environment verifies the `lead` action and canonical hostname from `NEXT_PUBLIC_SITE_URL`; development additionally accepts localhost and loopback hostnames.

Production requires both Turnstile keys and the Zoho team-delivery variables; missing values fail the production build. Both development and production call Siteverify with the configured real secret and reject test keys. The form retains schema validation, an explicit enquiry-processing consent checkbox, a honeypot, a minimum completion time, single-use Turnstile verification, and a 64 KB Server Action request limit. Turnstile or email-provider outages return a retryable error with direct contact options available on the page. No form data is sent to GA4.

## Structure

- app/: routes, root layout, global CSS, metadata, sitemap, and robots
- components/layout/: navigation, footer, and floating contact actions
- components/providers/: motion and scroll restoration
- components/pages/: page views
- components/sections/: homepage sections and their visuals
- components/services/, work/, about/, contact/: page-specific components
- components/leads/: shared lead form, dialog, and provider
- components/ui/: shared UI primitives
- lib/data/: site identity, navigation, services, projects, and section copy
- lib/visuals/: background patterns and floating badge positioning
- lib/leads/: validation and submission Server Action
- hooks/: shared hooks
- types/: shared content types
- lib/cloudinary.ts and lib/cloudinary-loader.ts: Cloudinary asset mapping and responsive delivery transformations

All website copy lives in lib/data/, with one file per area. Edit services.ts for service descriptions, headings, and mockup text; about.ts for About; contact.ts for Contact; projects.ts for project cards and details. The content directory's [editing guide](lib/data/README.md) lists every file.

Edit common.ts for shared buttons, page names, and technology labels. Page files reference these values, so a shared wording change applies everywhere. Edit site.ts for identity, headline fragments, contact settings, availability, and response time. SEO lives in metadata.ts; legal policies in legal.ts; form options and messages in leads.ts.

Content modules export data and pure text formatters usable by server and client components. Preserve intentional spaces beside highlighted spans and links. Background patterns and badge positioning live in lib/visuals/. Run npm.cmd run check:copy after editing to catch inline presentation strings and repeated shared labels.
Process scenes share Tailwind utilities in components/sections/how-we-work/visuals/step-visual-classes.ts.

## Verification

```powershell
npm.cmd run check
npm.cmd run build
```

Pages are statically prerendered; lead capture still requires a server runtime for the Server Action. This is not a static-export deployment.

`check` runs Next.js/React/TypeScript lint rules with zero warnings, centralized copy checks, file and asset consistency checks, TypeScript, and Knip's unused file/export/dependency scan. Individual commands are `lint`, `check:copy`, `check:consistency`, `typecheck`, and `check:unused`.

Use lowercase kebab-case for source and asset filenames, PascalCase for React components, and explicit type-only imports. Keep local fonts named by family and weight (for example, `inter-400.woff2`). Use semicolons and double quotes in JavaScript and TypeScript. Keep Tailwind class strings free of bracket syntax; use standard utilities or shared tokens in `app/globals.css`. Every file in `public/` must have a source reference, and duplicate assets fail the consistency check. Private environment files and generated build/cache files stay ignored by Git.

Private and proprietary - Simpluxe.
