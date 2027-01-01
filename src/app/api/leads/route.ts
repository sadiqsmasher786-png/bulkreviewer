import { leadSchema } from "@/lib/validators";
import { leads } from "@/db/schema";
import { db } from "@/db/drizzle";
import { getClientIp, rateLimit, rateLimitedResponse } from "@/lib/rate-limit";
import { verifyTurnstileToken } from "@/lib/turnstile";
import { notifyNewLead } from "@/lib/notify-admin";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const ip = await getClientIp();
  const rl = await rateLimit(`lead:${ip}`, 5, 600);
  if (!rl.success) return rateLimitedResponse(rl.resetAt);

  const body = await request.json().catch(() => null);
  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid lead data" }, { status: 400 });

  const { turnstileToken, ...leadData } = parsed.data;
  const turnstileOk = await verifyTurnstileToken(turnstileToken, ip);
  if (!turnstileOk) {
    return NextResponse.json({ error: "Verification failed" }, { status: 400 });
  }

  await db.insert(leads).values({ ...leadData, status: "new" });
  await notifyNewLead({
    name: leadData.name,
    email: leadData.email,
    phone: leadData.phone || null,
    company: leadData.company || null,
    serviceInterest: leadData.serviceInterest || null,
    sourcePage: leadData.sourcePage || null,
  });

  return NextResponse.json({ ok: true });
}
