import { leadSchema } from "@/lib/validators";
import { leads } from "@/db/schema";
import { db } from "@/db/drizzle";
import { getClientIp, rateLimit, rateLimitedResponse } from "@/lib/rate-limit";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const ip = await getClientIp();
  const rl = await rateLimit(`lead:${ip}`, 5, 600);
  if (!rl.success) return rateLimitedResponse(rl.resetAt);

  const body = await request.json().catch(() => null);
  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid lead data" }, { status: 400 });
  await db.insert(leads).values({ ...parsed.data, status: "new" });
  return NextResponse.json({ ok: true });
}
