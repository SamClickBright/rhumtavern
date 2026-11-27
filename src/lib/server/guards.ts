import "server-only";
import { createHash } from "node:crypto";
import type { LeadResponse } from "@/lib/lead";

/**
 * In-memory rate limiting and duplicate protection.
 *
 * No database by design: these live in the function instance's memory. On
 * Vercel (Fluid compute) instances are reused, so this stops double clicks,
 * refresh-resubmits and casual abuse. For hard limits across all instances,
 * add a Vercel Firewall rate-limit rule on /api/lead (see README).
 */

const MAX_KEYS = 10_000;

function prune<V extends { expires: number }>(map: Map<string, V>) {
  if (map.size < MAX_KEYS) return;
  const now = Date.now();
  for (const [k, v] of map) if (v.expires <= now) map.delete(k);
  // Still full of live entries: drop the oldest.
  while (map.size >= MAX_KEYS) map.delete(map.keys().next().value as string);
}

export function sha256(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

/* ---------------------------------- rate limit --------------------------------- */

const hits = new Map<string, { times: number[]; expires: number }>();

export function rateLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const entry = hits.get(key);
  const times = (entry?.times ?? []).filter((t) => now - t < windowMs);
  if (times.length >= limit) {
    const retryAfter = Math.ceil((windowMs - (now - times[0])) / 1000);
    hits.set(key, { times, expires: now + windowMs });
    return { ok: false as const, retryAfter };
  }
  times.push(now);
  prune(hits);
  hits.set(key, { times, expires: now + windowMs });
  return { ok: true as const };
}

/* ------------------------------- duplicate guard ------------------------------- */

type Done = Extract<LeadResponse, { ok: true }>;
type Entry = { state: "pending"; expires: number } | { state: "done"; response: Done; expires: number };

const bySubmission = new Map<string, Entry>();
const byFingerprint = new Map<string, { response: Done; expires: number }>();

const PENDING_TTL = 60_000;
const DONE_TTL = 6 * 60 * 60_000;
const FINGERPRINT_TTL = 30 * 60_000;

export function checkSubmission(id: string): Entry | undefined {
  const entry = bySubmission.get(id);
  if (entry && entry.expires <= Date.now()) {
    bySubmission.delete(id);
    return undefined;
  }
  return entry;
}

export function markPending(id: string) {
  prune(bySubmission);
  bySubmission.set(id, { state: "pending", expires: Date.now() + PENDING_TTL });
}

export function clearPending(id: string) {
  if (bySubmission.get(id)?.state === "pending") bySubmission.delete(id);
}

export function markDone(id: string, fingerprint: string, response: Done) {
  const now = Date.now();
  bySubmission.set(id, { state: "done", response, expires: now + DONE_TTL });
  prune(byFingerprint);
  byFingerprint.set(fingerprint, { response, expires: now + FINGERPRINT_TTL });
}

/** Same person, same event, sent again from another tab or after going back. */
export function checkFingerprint(fingerprint: string): Done | undefined {
  const entry = byFingerprint.get(fingerprint);
  if (!entry) return undefined;
  if (entry.expires <= Date.now()) {
    byFingerprint.delete(fingerprint);
    return undefined;
  }
  return entry.response;
}
