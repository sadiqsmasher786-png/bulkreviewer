import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db/drizzle";
import { serviceCategories, services } from "@/db/schema";
import { z } from "zod";
import { slugify } from "@/lib/utils";

const schema = z.object({
  categorySlug: z.string().min(1),
  name: z.string().min(2).max(180),
  summary: z.string().min(2).max(300),
  description: z.string().min(10).max(5000),
  icon: z.string().max(80).optional(),
  isFeatured: z.coerce.boolean().optional(),
  isPublished: z.coerce.boolean().optional(),
});

export async function POST(request: Request) {
  const form = await request.formData();
  const parsed = schema.safeParse(Object.fromEntries(form.entries()));
  if (!parsed.success) return NextResponse.json({ error: "Invalid service data" }, { status: 400 });
  const [category] = await db.select().from(serviceCategories).where(eq(serviceCategories.slug, parsed.data.categorySlug)).limit(1);
  if (!category) return NextResponse.json({ error: "Category not found" }, { status: 404 });
  const [service] = await db.insert(services).values({
    categoryId: category.id,
    name: parsed.data.name,
    slug: slugify(parsed.data.name),
    summary: parsed.data.summary,
    description: parsed.data.description,
    icon: parsed.data.icon || "sparkles",
    isFeatured: parsed.data.isFeatured ?? false,
    isPublished: parsed.data.isPublished ?? true,
  }).returning();
  return NextResponse.json({ ok: true, service });
}
