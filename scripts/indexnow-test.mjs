import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import {
  INDEXNOW_KEY,
  INDEXNOW_KEY_LOCATION,
  chunkUrls,
  diffUrlFingerprints,
  extractSemanticFingerprint,
  extractSitemapUrls,
  normalizeIndexNowUrl,
  sanitizeUrlList,
  submitIndexNowBatch,
  submitIndexNowUrls,
} from "../lib/indexnow.ts";

function buildHtml({
  title = "Simpluxe",
  description = "Software studio",
  canonical = "https://simpluxe.in",
  jsonLd = '{"@type":"Organization","name":"Simpluxe Technologies"}',
  header = "Navigation",
  main = "Main content",
  footer = "© 2026 Simpluxe",
  chunkHash = "chunk-abc123",
} = {}) {
  return `<!doctype html>
<html>
  <head>
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${canonical}" />
    <script type="application/ld+json">${jsonLd}</script>
    <script src="/_next/static/chunks/${chunkHash}.js"></script>
  </head>
  <body>
    <header>${header}</header>
    <main>${main}</main>
    <footer>${footer}</footer>
  </body>
</html>`;
}

test("1-3. Detects new, updated, and deleted public URLs", () => {
  const prev = {
    "https://simpluxe.in": extractSemanticFingerprint(buildHtml({ main: "Home v1" })),
    "https://simpluxe.in/expertise": extractSemanticFingerprint(buildHtml({ main: "Expertise v1" })),
    "https://simpluxe.in/insights/old-post": extractSemanticFingerprint(buildHtml({ main: "Old post" })),
  };
  const next = {
    "https://simpluxe.in": extractSemanticFingerprint(buildHtml({ main: "Home v1" })),
    "https://simpluxe.in/expertise": extractSemanticFingerprint(buildHtml({ main: "Expertise v2" })),
    "https://simpluxe.in/insights/new-post": extractSemanticFingerprint(buildHtml({ main: "New post" })),
  };

  const diff = diffUrlFingerprints(prev, next);
  assert.deepEqual(diff.added, ["https://simpluxe.in/insights/new-post"]);
  assert.deepEqual(diff.updated, ["https://simpluxe.in/expertise"]);
  assert.deepEqual(diff.removed, ["https://simpluxe.in/insights/old-post"]);
});

test("4-5. Handles draft-to-published and published-to-draft transitions via sitemap & fingerprints", () => {
  const publishedSitemap = `<?xml version="1.0" encoding="UTF-8"?>
    <urlset><url><loc>https://simpluxe.in</loc></url><url><loc>https://simpluxe.in/insights/post-a</loc></url></urlset>`;
  const draftSitemap = `<?xml version="1.0" encoding="UTF-8"?>
    <urlset><url><loc>https://simpluxe.in</loc></url></urlset>`;

  const urlsWhenDraft = extractSitemapUrls(draftSitemap);
  const urlsWhenPublished = extractSitemapUrls(publishedSitemap);

  const draftMap = Object.fromEntries(urlsWhenDraft.map((u) => [u, "h1"]));
  const pubMap = Object.fromEntries(urlsWhenPublished.map((u) => [u, "h1"]));

  assert.deepEqual(diffUrlFingerprints(draftMap, pubMap).added, [
    "https://simpluxe.in/insights/post-a",
  ]);
  assert.deepEqual(diffUrlFingerprints(pubMap, draftMap).removed, [
    "https://simpluxe.in/insights/post-a",
  ]);
});

test("6-7. Shared content changes affect multiple pages while build-chunk-only changes are ignored", () => {
  const homeV1 = extractSemanticFingerprint(buildHtml({ main: "Home", chunkHash: "a1" }));
  const homeV1DifferentChunk = extractSemanticFingerprint(buildHtml({ main: "Home", chunkHash: "b2" }));
  assert.equal(homeV1, homeV1DifferentChunk);

  const homeSharedUpdate = extractSemanticFingerprint(
    buildHtml({ main: "Home", jsonLd: '{"@type":"Organization","name":"Simpluxe Studio"}' })
  );
  const aboutV1 = extractSemanticFingerprint(buildHtml({ main: "About" }));
  const aboutSharedUpdate = extractSemanticFingerprint(
    buildHtml({ main: "About", jsonLd: '{"@type":"Organization","name":"Simpluxe Studio"}' })
  );

  const diff = diffUrlFingerprints(
    { "https://simpluxe.in": homeV1, "https://simpluxe.in/inside": aboutV1 },
    { "https://simpluxe.in": homeSharedUpdate, "https://simpluxe.in/inside": aboutSharedUpdate }
  );
  assert.deepEqual(diff.updated, ["https://simpluxe.in", "https://simpluxe.in/inside"]);

  const unchanged = diffUrlFingerprints(
    { "https://simpluxe.in": homeV1 },
    { "https://simpluxe.in": homeV1DifferentChunk }
  );
  assert.deepEqual(unchanged, { added: [], updated: [], removed: [] });
});

test("8-9. Enforces canonical URLs, deduplication, and preview/non-public exclusions", () => {
  assert.equal(normalizeIndexNowUrl("https://simpluxe.in/"), "https://simpluxe.in");
  assert.equal(normalizeIndexNowUrl("https://simpluxe.in/expertise/?utm_source=x#top"), "https://simpluxe.in/expertise");
  assert.equal(normalizeIndexNowUrl("https://www.simpluxe.in/expertise"), null);
  assert.equal(normalizeIndexNowUrl("https://simpluxe-preview.vercel.app/expertise"), null);
  assert.equal(normalizeIndexNowUrl("http://localhost:3000/expertise"), null);
  assert.equal(normalizeIndexNowUrl("https://simpluxe.in/api/lead-notifications"), null);
  assert.equal(normalizeIndexNowUrl("https://simpluxe.in/admin/dashboard"), null);
  assert.equal(normalizeIndexNowUrl("https://simpluxe.in/BingSiteAuth.xml"), null);
  assert.equal(normalizeIndexNowUrl(`https://simpluxe.in/${INDEXNOW_KEY}.txt`), null);
  assert.equal(normalizeIndexNowUrl("https://simpluxe.in/favicon.png"), null);

  const sanitized = sanitizeUrlList([
    "https://simpluxe.in/expertise/",
    "https://simpluxe.in/expertise?ref=1",
    "https://simpluxe.in/expertise#faq",
    "https://preview.vercel.app/expertise",
  ]);
  assert.deepEqual(sanitized, ["https://simpluxe.in/expertise"]);
});

test("10. Handles IndexNow HTTP 200, 202, 400, 403, 422, 429 Retry-After, 5xx, and network errors", async () => {
  for (const status of [200, 202]) {
    const res = await submitIndexNowBatch(["https://simpluxe.in"], {
      fetchImpl: async () => new Response(null, { status }),
    });
    assert.equal(res.ok, true);
    assert.equal(res.status, status);
    assert.equal(res.attempts, 1);
  }

  for (const status of [400, 403, 422]) {
    let calls = 0;
    const res = await submitIndexNowBatch(["https://simpluxe.in"], {
      maxRetries: 3,
      fetchImpl: async () => {
        calls += 1;
        return new Response(null, { status });
      },
    });
    assert.equal(res.ok, false);
    assert.equal(res.retryable, false);
    assert.equal(calls, 1, `HTTP ${status} must not be retried`);
  }

  let rateCalls = 0;
  const slept = [];
  const rateRes = await submitIndexNowBatch(["https://simpluxe.in"], {
    maxRetries: 2,
    baseDelayMs: 100,
    sleep: async (ms) => {
      slept.push(ms);
    },
    fetchImpl: async (_url, init) => {
      rateCalls += 1;
      const body = JSON.parse(String(init?.body));
      assert.equal(body.key, INDEXNOW_KEY);
      assert.equal(body.keyLocation, INDEXNOW_KEY_LOCATION);
      if (rateCalls === 1) {
        return new Response(null, { status: 429, headers: { "Retry-After": "2" } });
      }
      return new Response(null, { status: 200 });
    },
  });
  assert.equal(rateRes.ok, true);
  assert.equal(rateRes.attempts, 2);
  assert.deepEqual(slept, [2000]);

  let serverCalls = 0;
  const serverRes = await submitIndexNowBatch(["https://simpluxe.in"], {
    maxRetries: 1,
    baseDelayMs: 10,
    sleep: async () => {},
    fetchImpl: async () => {
      serverCalls += 1;
      if (serverCalls === 1) return new Response(null, { status: 503 });
      throw new Error("socket hang up");
    },
  });
  assert.equal(serverRes.ok, false);
  assert.equal(serverRes.attempts, 2);
});

test("11-12. Preserves failedUrls for recovery, chunks >10,000 URLs, and verifies workflow concurrency", async () => {
  const manyUrls = Array.from({ length: 10_005 }, (_, idx) => `https://simpluxe.in/insights/p-${idx}`);
  const chunks = chunkUrls(manyUrls);
  assert.equal(chunks.length, 2);
  assert.equal(chunks[0].length, 10_000);
  assert.equal(chunks[1].length, 5);

  const summary = await submitIndexNowUrls(["https://simpluxe.in", "https://simpluxe.in/connect"], {
    maxRetries: 0,
    fetchImpl: async () => new Response(null, { status: 500 }),
  });
  assert.equal(summary.ok, false);
  assert.deepEqual(summary.failedUrls, ["https://simpluxe.in", "https://simpluxe.in/connect"]);

  const workflow = fs.readFileSync(".github/workflows/indexnow.yml", "utf8");
  assert.match(workflow, /cancel-in-progress:\s*false/);
  assert.doesNotMatch(workflow, /pull_request/);
});
