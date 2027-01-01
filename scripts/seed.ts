import "dotenv/config";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { db } from "../src/db/drizzle";
import { serviceCategories, servicePackages, services, siteConfig, users } from "../src/db/schema";
import { CATALOG } from "./catalog";
import { slugify } from "../src/lib/utils";

export async function syncCatalog() {
  const categories = [
    { name: "Review Growth", slug: "review-growth", description: "Compliant reputation systems and review funnels.", sortOrder: 1 },
    { name: "Technical SEO", slug: "technical-seo", description: "Crawlability, speed, schema, and indexation improvements.", sortOrder: 2 },
    { name: "App Testing", slug: "app-testing", description: "Android QA, release validation, and regression testing.", sortOrder: 3 },
    { name: "Software Development", slug: "software-development", description: "POS systems, portals, and custom business software.", sortOrder: 4 },
    { name: "Social Media Growth", slug: "social-media-growth", description: "Organic profile SEO, content systems, and real audience growth.", sortOrder: 5 },
    { name: "Website Packages", slug: "website-packages", description: "Industry ready business websites with transparent package pricing.", sortOrder: 6 },
    { name: "Android App Development", slug: "android-apps", description: "Native Android apps, ordering and booking systems, and Play Store launch support.", sortOrder: 7 },
    { name: "AI Automation", slug: "ai-automation", description: "AI chatbots, WhatsApp assistants, and business workflow automation.", sortOrder: 8 },
    { name: "Content Writing", slug: "content-writing", description: "SEO articles, website copy, product descriptions, and monthly content retainers.", sortOrder: 9 },
  ];

  for (const category of categories) {
    const [existing] = await db.select().from(serviceCategories).where(eq(serviceCategories.slug, category.slug)).limit(1);
    if (existing) continue;
    await db.insert(serviceCategories).values(category);
  }

  const categoryRows = await db.select().from(serviceCategories);
  const categoryId = (slug: string) => categoryRows.find((row: any) => row.slug === slug)?.id;
  const keepPackageSlugs = new Set<string>();

  for (const [index, item] of CATALOG.entries()) {
    const cid = categoryId(item.categorySlug);
    if (!cid) continue;
    const serviceSlug = slugify(item.slug);
    const [existingService] = await db.select().from(services).where(eq(services.slug, serviceSlug)).limit(1);
    let serviceId = existingService?.id;
    if (!serviceId) {
      const [created] = await db.insert(services).values({ categoryId: cid, name: item.name, slug: serviceSlug, summary: item.summary, description: item.description, isFeatured: true, sortOrder: index, isPublished: true }).returning({ id: services.id });
      serviceId = created.id;
    } else {
      await db.update(services).set({ name: item.name, summary: item.summary, description: item.description, categoryId: cid, isFeatured: true, isPublished: true, sortOrder: index, updatedAt: new Date() }).where(eq(services.id, serviceId));
    }
    for (const pkg of item.packages) {
      const packageSlug = slugify(pkg.slug);
      keepPackageSlugs.add(packageSlug);
      const [existingPackage] = await db.select().from(servicePackages).where(eq(servicePackages.slug, packageSlug)).limit(1);
      if (existingPackage) {
        await db.update(servicePackages).set({ serviceId, name: pkg.name, description: item.description, priceCents: pkg.priceCents, billingType: pkg.billingType, deliveryTime: pkg.deliveryTime, features: pkg.features, isPublished: true, updatedAt: new Date() }).where(eq(servicePackages.id, existingPackage.id));
      } else {
        await db.insert(servicePackages).values({ serviceId, name: pkg.name, slug: packageSlug, description: item.description, priceCents: pkg.priceCents, currency: "usd", billingType: pkg.billingType, deliveryTime: pkg.deliveryTime, features: pkg.features, isPublished: true });
      }
    }
  }

  // Unpublish legacy review packages that are no longer in the catalog.
  const removedTravelReviewPackageSlug = ["trip", "advisor-reviews"].join("");
  const staleSlugs = ["google-review-starter-funnel", "google-review-growth-system-package", "review-care-monthly", "google-reviews-5", "google-reviews-10", "google-reviews-15", "google-reviews-200", removedTravelReviewPackageSlug];
  for (const slug of staleSlugs) {
    await db.update(servicePackages).set({ isPublished: false, updatedAt: new Date() }).where(eq(servicePackages.slug, slug));
  }

  // Unpublish old review services superseded by the new catalog.
  const staleServiceSlugs = ["google-review-growth-system"];
  for (const slug of staleServiceSlugs) {
    const [svc] = await db.select().from(services).where(eq(services.slug, slug)).limit(1);
    if (svc) await db.update(services).set({ isPublished: false, updatedAt: new Date() }).where(eq(services.id, svc.id));
  }
}

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL || "admin@bulkreviewer.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "ChangeMe123!";
  const hashed = await bcrypt.hash(adminPassword, 12);

  await db.insert(users).values({ email: adminEmail, hashedPassword: hashed, name: "BulkReviewer Admin", role: "admin", isActive: true }).onConflictDoNothing();
  await db.insert(siteConfig).values({ id: 1 }).onConflictDoNothing();
  await syncCatalog();
}

const isMain = process.argv[1] && process.argv[1].endsWith("seed.ts");
if (isMain) {
  main().then(() => process.exit(0)).catch((error) => { console.error(error); process.exit(1); });
}
