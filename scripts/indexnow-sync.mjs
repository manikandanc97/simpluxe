import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import {
  INDEXNOW_KEY,
  INDEXNOW_KEY_LOCATION,
  INDEXNOW_ORIGIN,
  diffUrlFingerprints,
  extractSemanticFingerprint,
  extractSitemapUrls,
  sanitizeUrlList,
  submitIndexNowUrls,
} from "../lib/indexnow.ts";

function parseArgs(argv) {
  const args = {
    mode: "ci",
    stateDir: ".indexnow-state",
    waitSeconds: 240,
    port: 3099,
    commitSha: process.env.GITHUB_SHA ?? "unknown",
    removedUrls: [],
    dryRun: false,
  };

  for (const token of argv) {
    if (token.startsWith("--mode=")) args.mode = token.slice(7);
    else if (token.startsWith("--state-dir=")) args.stateDir = token.slice(12);
    else if (token.startsWith("--wait-seconds=")) args.waitSeconds = Number(token.slice(15));
    else if (token.startsWith("--port=")) args.port = Number(token.slice(7));
    else if (token.startsWith("--commit=")) args.commitSha = token.slice(9);
    else if (token.startsWith("--removed-url=")) args.removedUrls.push(token.slice(14));
    else if (token === "--dry-run") args.dryRun = true;
  }

  return args;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 15_000) {
  return fetch(url, {
    ...options,
    signal: AbortSignal.timeout(timeoutMs),
  });
}

async function verifyLiveKeyFile(waitSeconds) {
  const deadline = Date.now() + waitSeconds * 1000;
  let lastDetail = "unknown";

  while (Date.now() <= deadline) {
    try {
      const response = await fetchWithTimeout(INDEXNOW_KEY_LOCATION, {
        headers: { "Cache-Control": "no-cache" },
      });
      const text = (await response.text()).trim();
      const contentType = response.headers.get("content-type") ?? "";
      if (response.status === 200 && text === INDEXNOW_KEY && !contentType.includes("text/html")) {
        console.log(`[indexnow] Live key verified at ${INDEXNOW_KEY_LOCATION} (HTTP 200).`);
        return true;
      }
      lastDetail = `HTTP ${response.status}, content-type=${contentType}, bodyLength=${text.length}`;
    } catch (error) {
      lastDetail = error instanceof Error ? error.message : String(error);
    }

    if (Date.now() + 10_000 > deadline) break;
    await sleep(10_000);
  }

  throw new Error(`Live IndexNow key verification failed (${INDEXNOW_KEY_LOCATION}): ${lastDetail}`);
}

async function isUrlLive200(url) {
  try {
    const response = await fetchWithTimeout(url, { redirect: "manual" });
    return response.status === 200;
  } catch {
    return false;
  }
}

async function isUrlRemovedOrRedirected(url) {
  try {
    const response = await fetchWithTimeout(url, { redirect: "manual" });
    if (response.status === 404 || response.status === 410) return true;
    if (response.status === 301 || response.status === 308) return true;
    if (response.status === 200) {
      const html = await response.text();
      return /<meta\b[^>]*name\s*=\s*["']robots["'][^>]*content\s*=\s*["'][^"']*noindex/i.test(html);
    }
    return false;
  } catch {
    return false;
  }
}

async function waitForProductionChanges(addedUrls, removedUrls, waitSeconds) {
  if (addedUrls.length === 0 && removedUrls.length === 0) return;

  const deadline = Date.now() + waitSeconds * 1000;
  while (Date.now() <= deadline) {
    const addedChecks = await Promise.all(addedUrls.map((url) => isUrlLive200(url)));
    const removedChecks = await Promise.all(removedUrls.map((url) => isUrlRemovedOrRedirected(url)));

    if (addedChecks.every(Boolean) && removedChecks.every(Boolean)) {
      console.log(
        `[indexnow] Confirmed production state: ${addedUrls.length} added live, ${removedUrls.length} removed/redirected.`
      );
      return;
    }

    if (Date.now() + 10_000 > deadline) break;
    await sleep(10_000);
  }

  throw new Error(
    "Timed out waiting for Vercel production deployment to reflect added/removed URLs."
  );
}

async function computeFingerprintsFromOrigin(origin) {
  const sitemapResponse = await fetchWithTimeout(`${origin}/sitemap.xml`);
  if (!sitemapResponse.ok) {
    throw new Error(`Failed to fetch ${origin}/sitemap.xml: HTTP ${sitemapResponse.status}`);
  }
  const sitemapXml = await sitemapResponse.text();
  const canonicalUrls = extractSitemapUrls(sitemapXml);
  const fingerprints = {};

  for (const canonicalUrl of canonicalUrls) {
    const targetPath = new URL(canonicalUrl).pathname || "/";
    const response = await fetchWithTimeout(`${origin}${targetPath}`);
    if (!response.ok) {
      throw new Error(`Failed to render ${canonicalUrl} (${origin}${targetPath}): HTTP ${response.status}`);
    }
    const html = await response.text();
    fingerprints[canonicalUrl] = extractSemanticFingerprint(html);
  }

  return fingerprints;
}

async function computeLocalBuildFingerprints(port) {
  const localOrigin = `http://127.0.0.1:${port}`;
  const nextBin = path.join(process.cwd(), "node_modules", "next", "dist", "bin", "next");
  const server = spawn(process.execPath, [nextBin, "start", "-p", String(port), "-H", "127.0.0.1"], {
    stdio: "ignore",
    env: { ...process.env, NODE_ENV: "production" },
  });

  try {
    const readyDeadline = Date.now() + 30_000;
    let ready = false;
    while (Date.now() < readyDeadline) {
      try {
        const res = await fetchWithTimeout(`${localOrigin}/sitemap.xml`, {}, 3_000);
        if (res.ok) {
          ready = true;
          break;
        }
      } catch {
        // Wait for Next.js server startup
      }
      await sleep(500);
    }

    if (!ready) {
      throw new Error(`Local Next.js server failed to start on ${localOrigin}`);
    }

    return await computeFingerprintsFromOrigin(localOrigin);
  } finally {
    server.kill("SIGTERM");
  }
}

function readJsonIfExists(filePath, fallback) {
  if (!fs.existsSync(filePath)) return fallback;
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function writeJson(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
}

async function runCiMode(args) {
  const baselinePath = path.join(args.stateDir, "baseline.json");
  const pendingPath = path.join(args.stateDir, "pending.json");

  const baseline = readJsonIfExists(baselinePath, null);
  const pending = readJsonIfExists(pendingPath, { urls: [] });

  const currentFingerprints = await computeLocalBuildFingerprints(args.port);
  const previousFingerprints = baseline?.fingerprints ?? {};
  const diff = diffUrlFingerprints(previousFingerprints, currentFingerprints);

  const candidateUrls = sanitizeUrlList([
    ...(pending.urls ?? []),
    ...diff.added,
    ...diff.updated,
    ...diff.removed,
  ]);

  console.log(
    `[indexnow] Diff summary: added=${diff.added.length}, updated=${diff.updated.length}, removed=${diff.removed.length}, pending=${pending.urls?.length ?? 0}, totalToSubmit=${candidateUrls.length}`
  );

  if (candidateUrls.length === 0) {
    console.log("[indexnow] No public content changes detected; skipping IndexNow submission.");
    if (!baseline) {
      writeJson(baselinePath, {
        commitSha: args.commitSha,
        updatedAt: new Date().toISOString(),
        fingerprints: currentFingerprints,
      });
    }
    return;
  }

  await verifyLiveKeyFile(args.waitSeconds);
  await waitForProductionChanges(diff.added, diff.removed, args.waitSeconds);

  if (args.dryRun) {
    console.log("[indexnow] Dry run enabled; skipping live IndexNow POST.", candidateUrls);
    return;
  }

  const summary = await submitIndexNowUrls(candidateUrls);
  for (const batch of summary.batches) {
    console.log(
      `[indexnow] Batch result: ok=${batch.ok}, status=${batch.status}, count=${batch.submittedCount}, attempts=${batch.attempts}, message=${batch.message}`
    );
  }

  if (!summary.ok) {
    writeJson(pendingPath, {
      updatedAt: new Date().toISOString(),
      commitSha: args.commitSha,
      urls: summary.failedUrls,
    });
    throw new Error(
      `IndexNow submission failed for ${summary.failedUrls.length} URL(s). Saved to pending.json for recovery.`
    );
  }

  writeJson(baselinePath, {
    commitSha: args.commitSha,
    updatedAt: new Date().toISOString(),
    lastSubmission: {
      totalUrls: summary.totalUrls,
      statuses: summary.batches.map((b) => b.status),
    },
    fingerprints: currentFingerprints,
  });

  if (fs.existsSync(pendingPath)) {
    fs.rmSync(pendingPath);
  }
}

async function runInitialMode(args) {
  await verifyLiveKeyFile(args.waitSeconds);

  const currentFingerprints = await computeFingerprintsFromOrigin(INDEXNOW_ORIGIN);
  const currentUrls = Object.keys(currentFingerprints).sort();

  const verifiedRemoved = [];
  for (const candidate of sanitizeUrlList(args.removedUrls)) {
    if (!currentUrls.includes(candidate) && (await isUrlRemovedOrRedirected(candidate))) {
      verifiedRemoved.push(candidate);
    } else {
      console.warn(`[indexnow] Skipping unverified removed URL: ${candidate}`);
    }
  }

  const allToSubmit = sanitizeUrlList([...currentUrls, ...verifiedRemoved]);
  console.log(
    `[indexnow] Initial submission prepared: current=${currentUrls.length}, verifiedRemoved=${verifiedRemoved.length}, total=${allToSubmit.length}`
  );

  if (args.dryRun) {
    console.log("[indexnow] Dry run enabled; URLs:", allToSubmit);
    return;
  }

  const summary = await submitIndexNowUrls(allToSubmit);
  console.log(JSON.stringify(summary, null, 2));

  if (!summary.ok) {
    throw new Error("Initial IndexNow submission failed.");
  }

  if (args.stateDir) {
    const baselinePath = path.join(args.stateDir, "baseline.json");
    writeJson(baselinePath, {
      commitSha: args.commitSha,
      updatedAt: new Date().toISOString(),
      lastSubmission: {
        totalUrls: summary.totalUrls,
        removedUrls: verifiedRemoved.length,
        statuses: summary.batches.map((b) => b.status),
      },
      fingerprints: currentFingerprints,
    });
  }
}

const args = parseArgs(process.argv.slice(2));
if (args.mode === "initial") {
  await runInitialMode(args);
} else if (args.mode === "ci") {
  await runCiMode(args);
} else {
  throw new Error(`Unsupported mode: ${args.mode}`);
}
