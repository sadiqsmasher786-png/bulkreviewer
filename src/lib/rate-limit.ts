import { headers } from "next/headers";
import { sql } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/db/drizzle";
import { rateLimits } from "@/db/schema";

const DAY_MS = 24 * 60 * 60 * 1000;

export async function getClientIp(): Promise<string> {
  const h = await headers();
  const cfIp = h.get("cf-connecting-ip");
  if (cfIp) return cfIp.trim();
  const forwarded = h.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return h.get("x-real-ip") || "unknown";
}

export type RateLimitResult = {
  success: boolean;
  remaining: number;
  resetAt: Date;
};

// Fixed-window rate limiter backed by Postgres so limits hold across
// serverless instances and cold starts. Fails open if the DB is down
// so a database outage cannot take the whole site offline.
export async function rateLimit(key: string, limit: number, windowSeconds: number): Promise<RateLimitResult> {
  if (!db) return { success: true, remaining: limit, resetAt: new Date() };
  const now = new Date();
  const resetAt = new Date(now.getTime() + windowSeconds * 1000);
  try {
    const [row] = await db
      .insert(rateLimits)
      .values({ key, count: 1, resetAt })
      .onConflictDoUpdate({
        target: rateLimits.key,
        set: {
          count: sql`CASE WHEN ${rateLimits.resetAt} <= ${now} THEN 1 ELSE ${rateLimits.count} + 1 END`,
          resetAt: sql`CASE WHEN ${rateLimits.resetAt} <= ${now} THEN ${resetAt} ELSE ${rateLimits.resetAt} END`,
          updatedAt: now,
        },
      })
      .returning();

    // Opportunistic cleanup of long-expired buckets (~2% of calls).
    if (Math.random() < 0.02) {
      const cutoff = new Date(now.getTime() - DAY_MS);
      await db.delete(rateLimits).where(sql`${rateLimits.resetAt} < ${cutoff}`);
    }

    const count = Number(row?.count ?? 1);
    const windowEnd = row?.resetAt ?? resetAt;
    return { success: count <= limit, remaining: Math.max(0, limit - count), resetAt: windowEnd };
  } catch {
    return { success: true, remaining: limit, resetAt };
  }
}

export function rateLimitedResponse(resetAt: Date) {
  const retryAfter = Math.max(1, Math.ceil((resetAt.getTime() - Date.now()) / 1000));
  return NextResponse.json(
    { error: "Too many requests. Please try again later." },
    { status: 429, headers: { "Retry-After": String(retryAfter), "Cache-Control": "no-store" } },
  );
}
