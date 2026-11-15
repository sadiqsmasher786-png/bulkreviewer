import { NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";
import { db } from "@/db/drizzle";
import { services, serviceCategories, servicePackages } from "@/db/schema";
import { servicePackageSchema } from "@/lib/validators";
import { slugify } from "@/lib/utils";

export async function POST(request: Request) {
  const form = await request.formData();
  const parsed = servicePackageSchema.safeParse(Object.fromEntries(form.entries()));
  if (!parsed.success) return NextResponse.json({ error: "Invalid package data" }, { status: 400 });
  const [service] = await db.select().from(services).where(eq(services.slug, parsed.data.serviceSlug)).limit(1);
  if (!service) return NextResponse.json({ error: "Service not found" }, { status: 404 });
  const slug = parsed.data.slug ? slugify(parsed.data.slug) : slugify(`${service.slug}-${parsed.data.name}`);
  const features = (parsed.data.features || "").split("\n").map((line) => line.trim()).filter(Boolean);
  const [pkg] = await db.insert(servicePackages).values({
    serviceId: service.id,
    name: parsed.data.name,
    slug,
    description: parsed.data.description,
    priceCents: Math.round(parsed.data.priceDollars * 100),
    currency: "usd",
    billingType: parsed.data.billingType,
    deliveryTime: parsed.data.deliveryTime || null,
    features,
    isPublished: parsed.data.isPublished,
  }).returning();
  return NextResponse.json({ ok: true, package: pkg });
}
