import { createHash } from "node:crypto";

const INDEXNOW_HOST = "simpluxe.in";
export const INDEXNOW_ORIGIN = `https://${INDEXNOW_HOST}`;
export const INDEXNOW_KEY = "2323d31fba0f4792880ca570c95450b9";
export const INDEXNOW_KEY_LOCATION = `${INDEXNOW_ORIGIN}/${INDEXNOW_KEY}.txt`;
const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
const INDEXNOW_MAX_BATCH_SIZE = 10_000;

const EXCLUDED_PREFIXES = ["/api", "/_next", "/admin"] as const;
const EXCLUDED_EXACT_PATHS = new Set([
  "/BingSiteAuth.xml",
  `/${INDEXNOW_KEY}.txt`,
  "/robots.txt",
  "/sitemap.xml",
]);
const STATIC_ASSET_EXTENSION =
  /\.(?:png|jpe?g|webp|gif|svg|ico|css|js|mjs|cjs|map|woff2?|ttf|eot|xml|txt|json|pdf|zip)$/i;

type IndexNowPayload = {
  host: string;
  key: string;
  keyLocation: string;
  urlList: string[];
};

type IndexNowBatchResult = {
  ok: boolean;
  status: number | null;
  submittedCount: number;
  attempts: number;
  retryable: boolean;
  message: string;
};

export type IndexNowSubmissionSummary = {
  ok: boolean;
  totalUrls: number;
  batches: IndexNowBatchResult[];
  failedUrls: string[];
};

export type SubmitOptions = {
  fetchImpl?: typeof fetch;
  timeoutMs?: number;
  maxRetries?: number;
  baseDelayMs?: number;
  sleep?: (ms: number) => Promise<void>;
  endpoint?: string;
};

export type FingerprintDiff = {
  added: string[];
  updated: string[];
  removed: string[];
};

/**
 * Normalizes a URL or relative path to the canonical HTTPS non-www simpluxe.in format.
 * Returns null for non-production hosts, admin/API paths, static assets, and verification files.
 */
export function normalizeIndexNowUrl(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  let parsed: URL;
  try {
    parsed = trimmed.startsWith("/")
      ? new URL(trimmed, INDEXNOW_ORIGIN)
      : new URL(trimmed);
  } catch {
    return null;
  }

  if (parsed.protocol !== "https:") return null;
  if (parsed.hostname.toLowerCase() !== INDEXNOW_HOST) return null;
  if (parsed.port && parsed.port !== "443") return null;

  const cleanPath = parsed.pathname.replace(/\/+$/, "") || "/";
  if (EXCLUDED_EXACT_PATHS.has(cleanPath)) return null;
  if (EXCLUDED_PREFIXES.some((prefix) => cleanPath === prefix || cleanPath.startsWith(`${prefix}/`))) {
    return null;
  }
  if (cleanPath !== "/" && STATIC_ASSET_EXTENSION.test(cleanPath)) return null;

  return cleanPath === "/" ? INDEXNOW_ORIGIN : `${INDEXNOW_ORIGIN}${cleanPath}`;
}

/**
 * Normalizes, filters, and deduplicates a list of candidate URLs while preserving order.
 */
export function sanitizeUrlList(urls: readonly string[]): string[] {
  const seen = new Set<string>();
  const sanitized: string[] = [];

  for (const raw of urls) {
    const normalized = normalizeIndexNowUrl(raw);
    if (normalized && !seen.has(normalized)) {
      seen.add(normalized);
      sanitized.push(normalized);
    }
  }

  return sanitized;
}

/**
 * Splits a URL list into IndexNow-compliant batches of at most 10,000 URLs.
 */
export function chunkUrls(
  urls: readonly string[],
  batchSize = INDEXNOW_MAX_BATCH_SIZE
): string[][] {
  if (batchSize < 1 || batchSize > INDEXNOW_MAX_BATCH_SIZE) {
    throw new Error(`Invalid IndexNow batch size: ${batchSize}`);
  }
  const chunks: string[][] = [];
  for (let index = 0; index < urls.length; index += batchSize) {
    chunks.push(urls.slice(index, index + batchSize));
  }
  return chunks;
}

/**
 * Extracts <loc> URLs from a sitemap.xml document and normalizes them.
 */
export function extractSitemapUrls(sitemapXml: string): string[] {
  const matches = [...sitemapXml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi)];
  return sanitizeUrlList(matches.map((match) => match[1]));
}

function stripTagsAndNormalizeWhitespace(htmlFragment: string): string {
  return htmlFragment
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractMetaTags(html: string): string[] {
  const tags = [...html.matchAll(/<meta\b[^>]*>/gi)].map((match) => match[0]);
  const relevant: string[] = [];

  for (const tag of tags) {
    const nameMatch = tag.match(/\b(?:name|property)\s*=\s*["']([^"']+)["']/i);
    const contentMatch = tag.match(/\bcontent\s*=\s*["']([^"']*)["']/i);
    if (!nameMatch || !contentMatch) continue;

    const key = nameMatch[1].toLowerCase();
    if (
      key === "description" ||
      key === "robots" ||
      key.startsWith("og:") ||
      key.startsWith("twitter:")
    ) {
      relevant.push(`${key}=${contentMatch[1].trim()}`);
    }
  }

  return relevant.sort();
}

/**
 * Computes a deterministic SHA-256 fingerprint of a page's SEO metadata,
 * structured data (JSON-LD), canonical link, and visible semantic content.
 */
export function extractSemanticFingerprint(html: string): string {
  const titleMatch = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? titleMatch[1].replace(/\s+/g, " ").trim() : "";

  const canonicalMatch = html.match(
    /<link\b[^>]*rel\s*=\s*["']canonical["'][^>]*href\s*=\s*["']([^"']+)["'][^>]*>/i
  ) ?? html.match(
    /<link\b[^>]*href\s*=\s*["']([^"']+)["'][^>]*rel\s*=\s*["']canonical["'][^>]*>/i
  );
  const canonical = canonicalMatch ? canonicalMatch[1].trim() : "";

  const jsonLdBlocks = [
    ...html.matchAll(
      /<script\b[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi
    ),
  ].map((match) => match[1].replace(/\s+/g, " ").trim());

  const mainMatch = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  const headerMatch = html.match(/<header\b[^>]*>([\s\S]*?)<\/header>/i);
  const footerMatch = html.match(/<footer\b[^>]*>([\s\S]*?)<\/footer>/i);

  const mainText = mainMatch
    ? stripTagsAndNormalizeWhitespace(mainMatch[1])
    : stripTagsAndNormalizeWhitespace(html);
  const headerText = headerMatch ? stripTagsAndNormalizeWhitespace(headerMatch[1]) : "";
  const footerText = footerMatch
    ? stripTagsAndNormalizeWhitespace(footerMatch[1]).replace(/©\s*\d{4}/g, "©")
    : "";

  const payload = JSON.stringify({
    title,
    canonical,
    meta: extractMetaTags(html),
    jsonLd: jsonLdBlocks,
    headerText,
    mainText,
    footerText,
  });

  return createHash("sha256").update(payload).digest("hex");
}

/**
 * Compares two URL-to-fingerprint maps to identify added, updated, and removed URLs.
 */
export function diffUrlFingerprints(
  previous: Readonly<Record<string, string>>,
  current: Readonly<Record<string, string>>
): FingerprintDiff {
  const added: string[] = [];
  const updated: string[] = [];
  const removed: string[] = [];

  for (const [url, hash] of Object.entries(current)) {
    if (!(url in previous)) {
      added.push(url);
    } else if (previous[url] !== hash) {
      updated.push(url);
    }
  }

  for (const url of Object.keys(previous)) {
    if (!(url in current)) {
      removed.push(url);
    }
  }

  added.sort();
  updated.sort();
  removed.sort();

  return { added, updated, removed };
}

/**
 * Parses an HTTP Retry-After header (delta-seconds or HTTP-date) into milliseconds.
 */
function parseRetryAfterMs(headerValue: string | null): number | null {
  if (!headerValue) return null;
  const trimmed = headerValue.trim();
  if (!trimmed) return null;

  if (/^\d+$/.test(trimmed)) {
    return Math.min(Number(trimmed) * 1000, 120_000);
  }

  const parsedDate = Date.parse(trimmed);
  if (!Number.isNaN(parsedDate)) {
    return Math.min(Math.max(0, parsedDate - Date.now()), 120_000);
  }

  return null;
}

function defaultSleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function describeStatus(status: number): { ok: boolean; retryable: boolean; message: string } {
  switch (status) {
    case 200:
      return { ok: true, retryable: false, message: "URLs successfully submitted to IndexNow." };
    case 202:
      return { ok: true, retryable: false, message: "URLs received by IndexNow; key validation pending." };
    case 400:
      return { ok: false, retryable: false, message: "IndexNow rejected request: invalid format (HTTP 400)." };
    case 403:
      return { ok: false, retryable: false, message: "IndexNow rejected key: invalid or inaccessible key (HTTP 403)." };
    case 422:
      return { ok: false, retryable: false, message: "IndexNow rejected URLs: host/URL/protocol validation failure (HTTP 422)." };
    case 429:
      return { ok: false, retryable: true, message: "IndexNow rate limit exceeded (HTTP 429)." };
    default:
      if (status >= 500 && status < 600) {
        return { ok: false, retryable: true, message: `IndexNow server error (HTTP ${status}).` };
      }
      return { ok: false, retryable: false, message: `Unexpected IndexNow response (HTTP ${status}).` };
  }
}

/**
 * Submits a single validated batch (<= 10,000 URLs) to IndexNow with bounded timeouts
 * and exponential backoff for transient errors (429, 5xx, network/timeout).
 */
export async function submitIndexNowBatch(
  urls: readonly string[],
  options: SubmitOptions = {}
): Promise<IndexNowBatchResult> {
  const sanitized = sanitizeUrlList(urls);
  if (sanitized.length === 0) {
    return {
      ok: true,
      status: null,
      submittedCount: 0,
      attempts: 0,
      retryable: false,
      message: "No valid URLs to submit.",
    };
  }
  if (sanitized.length > INDEXNOW_MAX_BATCH_SIZE) {
    throw new Error(`Batch exceeds IndexNow limit of ${INDEXNOW_MAX_BATCH_SIZE} URLs.`);
  }

  const fetchImpl = options.fetchImpl ?? fetch;
  const timeoutMs = options.timeoutMs ?? 15_000;
  const maxRetries = options.maxRetries ?? 3;
  const baseDelayMs = options.baseDelayMs ?? 1_500;
  const sleep = options.sleep ?? defaultSleep;
  const endpoint = options.endpoint ?? INDEXNOW_ENDPOINT;

  const payload: IndexNowPayload = {
    host: INDEXNOW_HOST,
    key: INDEXNOW_KEY,
    keyLocation: INDEXNOW_KEY_LOCATION,
    urlList: sanitized,
  };

  let attempts = 0;

  while (attempts <= maxRetries) {
    attempts += 1;
    try {
      const response = await fetchImpl(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json; charset=utf-8",
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(timeoutMs),
      });

      const outcome = describeStatus(response.status);
      if (outcome.ok || !outcome.retryable || attempts > maxRetries) {
        return {
          ok: outcome.ok,
          status: response.status,
          submittedCount: sanitized.length,
          attempts,
          retryable: outcome.retryable,
          message: outcome.message,
        };
      }

      const retryAfterMs = parseRetryAfterMs(response.headers.get("retry-after"));
      const backoffMs = retryAfterMs ?? baseDelayMs * 2 ** (attempts - 1);
      await sleep(backoffMs);
    } catch (error) {
      if (attempts > maxRetries) {
        const detail = error instanceof Error ? error.message : String(error);
        return {
          ok: false,
          status: null,
          submittedCount: sanitized.length,
          attempts,
          retryable: true,
          message: `IndexNow network/timeout failure after ${attempts} attempts: ${detail}`,
        };
      }
      await sleep(baseDelayMs * 2 ** (attempts - 1));
    }
  }

  return {
    ok: false,
    status: null,
    submittedCount: sanitized.length,
    attempts,
    retryable: true,
    message: "IndexNow submission exhausted retries.",
  };
}

/**
 * Sanitizes, deduplicates, chunks, and submits URLs to IndexNow.
 */
export async function submitIndexNowUrls(
  urls: readonly string[],
  options: SubmitOptions = {}
): Promise<IndexNowSubmissionSummary> {
  const sanitized = sanitizeUrlList(urls);
  if (sanitized.length === 0) {
    return {
      ok: true,
      totalUrls: 0,
      batches: [],
      failedUrls: [],
    };
  }

  const batches = chunkUrls(sanitized);
  const results: IndexNowBatchResult[] = [];
  const failedUrls: string[] = [];

  for (const batch of batches) {
    const result = await submitIndexNowBatch(batch, options);
    results.push(result);
    if (!result.ok) {
      failedUrls.push(...batch);
    }
  }

  return {
    ok: failedUrls.length === 0,
    totalUrls: sanitized.length,
    batches: results,
    failedUrls,
  };
}
