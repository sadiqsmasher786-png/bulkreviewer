import "dotenv/config";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { db } from "../src/db/drizzle";
import { serviceCategories, servicePackages, services, siteConfig, users } from "../src/db/schema";
import { slugify } from "../src/lib/utils";

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL || "admin@bulkreviewer.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "ChangeMe123!";
  const hashed = await bcrypt.hash(adminPassword, 12);

  await db.insert(users).values({ email: adminEmail, hashedPassword: hashed, name: "BulkReviewer Admin", role: "admin", isActive: true }).onConflictDoNothing();
  await db.insert(siteConfig).values({ id: 1 }).onConflictDoNothing();

  const categories = [
    { name: "Review Growth", slug: "review-growth", description: "Compliant reputation systems and review funnels.", sortOrder: 1 },
    { name: "Technical SEO", slug: "technical-seo", description: "Crawlability, speed, schema, and indexation improvements.", sortOrder: 2 },
    { name: "App Testing", slug: "app-testing", description: "Android QA, release validation, and regression testing.", sortOrder: 3 },
    { name: "Software Development", slug: "software-development", description: "POS systems, portals, and custom business software.", sortOrder: 4 },
  ];

  for (const category of categories) {
    const [existing] = await db.select().from(serviceCategories).where(eq(serviceCategories.slug, category.slug)).limit(1);
    if (existing) continue;
    await db.insert(serviceCategories).values(category);
  }

  const categoryRows = await db.select().from(serviceCategories);
  const categoryId = (slug: string) => categoryRows.find((row: any) => row.slug === slug)?.id;

  const catalog = [
    {
      categorySlug: "review-growth",
      name: "Google Review Growth System",
      slug: "google-review-growth-system",
      summary: "A compliant review funnel with QR links, follow-up flows, and reporting.",
      description: "We design a policy-compliant Google review generation system for real customers: branded review links, QR placements, post-service follow-up flows, and a simple performance report. This service does not sell fake reviews or incentivized fabricated feedback.",
      packages: [
        { name: "Starter Funnel", slug: "google-review-starter-funnel", priceCents: 1600, billingType: "one_time", deliveryTime: "5 business days", features: ["Review link setup", "QR asset pack", "Email/SMS follow-up template", "Launch checklist"] },
        { name: "Growth System", slug: "google-review-growth-system-package", priceCents: 4900, billingType: "one_time", deliveryTime: "10 business days", features: ["Everything in Starter", "Multi-location support", "Dashboard/reporting setup", "Team training"] },
      ],
    },
    {
      categorySlug: "review-growth",
      name: "Review Monitoring & Response",
      slug: "review-monitoring-response",
      summary: "Monitor reviews and respond professionally across key platforms.",
      description: "A managed reputation workflow for monitoring customer reviews, drafting compliant responses, tracking sentiment, and improving review operations without fake engagement.",
      packages: [
        { name: "Monthly Care Plan", slug: "review-care-monthly", priceCents: 9900, billingType: "monthly", deliveryTime: "Ongoing", features: ["Review monitoring", "Response management", "Monthly summary report", "Escalation workflow"] },
      ],
    },
    {
      categorySlug: "technical-seo",
      name: "Technical SEO Audit",
      slug: "technical-seo-audit",
      summary: "Find crawl, speed, indexation, schema, and canonical issues.",
      description: "A technical SEO audit covering robots, sitemaps, canonicals, structured data, page speed, mobile usability, and indexation blockers.",
      packages: [
        { name: "Standard Audit", slug: "technical-seo-standard-audit", priceCents: 35000, billingType: "one_time", deliveryTime: "5 business days", features: ["Full technical audit", "Prioritized issue list", "Schema recommendations", "Implementation roadmap"] },
      ],
    },
    {
      categorySlug: "technical-seo",
      name: "SEO Implementation Sprint",
      slug: "seo-implementation-sprint",
      summary: "Fix technical SEO issues and improve search readiness.",
      description: "Implementation support for technical SEO fixes including schema markup, metadata cleanup, sitemap/robots updates, redirect mapping, and performance improvements.",
      packages: [
        { name: "Sprint Package", slug: "seo-implementation-sprint-package", priceCents: 75000, billingType: "one_time", deliveryTime: "15 business days", features: ["Technical fixes", "Schema implementation", "Redirect plan", "QA and reporting"] },
      ],
    },
    {
      categorySlug: "app-testing",
      name: "Android App Testing",
      slug: "android-app-testing",
      summary: "Device testing, crash triage, and release validation for Android apps.",
      description: "Practical Android testing for APK/AAB releases, device compatibility, crash reproduction, UX issues, performance checks, and store-readiness validation.",
      packages: [
        { name: "Release QA", slug: "android-release-qa", priceCents: 45000, billingType: "one_time", deliveryTime: "7 business days", features: ["Smoke test suite", "Crash/bug report", "Device compatibility notes", "Release recommendation"] },
      ],
    },
    {
      categorySlug: "app-testing",
      name: "App Store Launch Support",
      slug: "app-store-launch-support",
      summary: "Listing, testing, and submission support for mobile launches.",
      description: "Support for preparing Android app releases: metadata review, screenshot checklist, policy checks, testing notes, and launch QA.",
      packages: [
        { name: "Launch Pack", slug: "app-launch-pack", priceCents: 60000, billingType: "one_time", deliveryTime: "10 business days", features: ["Listing checklist", "Policy review", "Test report", "Submission support"] },
      ],
    },
    {
      categorySlug: "software-development",
      name: "POS Software Development",
      slug: "pos-software-development",
      summary: "Custom point-of-sale systems for retail, food, and service businesses.",
      description: "Discovery and development of custom POS software including billing, inventory, receipts, reports, roles, offline support planning, and integrations.",
      packages: [
        { name: "POS Discovery", slug: "pos-discovery", priceCents: 80000, billingType: "one_time", deliveryTime: "5 business days", features: ["Workflow mapping", "Feature scope", "Technical proposal", "Delivery estimate"] },
        { name: "POS MVP Build", slug: "pos-mvp-build", priceCents: 350000, billingType: "one_time", deliveryTime: "Custom", features: ["MVP implementation", "Admin panel", "Billing workflow", "Deployment support"] },
      ],
    },
    {
      categorySlug: "software-development",
      name: "Business Automation",
      slug: "business-automation",
      summary: "Automate repetitive workflows across orders, reporting, and operations.",
      description: "Custom automation for lead routing, order workflows, reporting, notifications, integrations, and internal operations.",
      packages: [
        { name: "Automation Sprint", slug: "automation-sprint", priceCents: 120000, billingType: "one_time", deliveryTime: "15 business days", features: ["Workflow audit", "Automation build", "Integration support", "Documentation"] },
      ],
    },
    {
      categorySlug: "software-development",
      name: "Website Development",
      slug: "website-development",
      summary: "High-performance marketing websites and web applications.",
      description: "Custom website and web app development with modern UI, CMS/admin options, SEO foundations, analytics, and deployment support.",
      packages: [
        { name: "Business Website", slug: "business-website-package", priceCents: 180000, billingType: "one_time", deliveryTime: "20 business days", features: ["Custom design", "Responsive build", "SEO basics", "Launch support"] },
        { name: "Web App MVP", slug: "web-app-mvp", priceCents: 450000, billingType: "one_time", deliveryTime: "Custom", features: ["Product scope", "MVP development", "Auth/accounts", "Deployment support"] },
      ],
    },
  ];

  for (const item of catalog) {
    const cid = categoryId(item.categorySlug);
    if (!cid) continue;
    const serviceSlug = slugify(item.slug);
    const [existingService] = await db.select().from(services).where(eq(services.slug, serviceSlug)).limit(1);
    let serviceId = existingService?.id;
    if (!serviceId) {
      const [created] = await db.insert(services).values({ categoryId: cid, name: item.name, slug: serviceSlug, summary: item.summary, description: item.description, isFeatured: true, sortOrder: catalog.indexOf(item) }).returning({ id: services.id });
      serviceId = created.id;
    }
    for (const pkg of item.packages) {
      const packageSlug = slugify(pkg.slug);
      const [existingPackage] = await db.select().from(servicePackages).where(eq(servicePackages.slug, packageSlug)).limit(1);
      if (existingPackage) continue;
      await db.insert(servicePackages).values({ serviceId, name: pkg.name, slug: packageSlug, description: item.description, priceCents: pkg.priceCents, currency: "usd", billingType: pkg.billingType, deliveryTime: pkg.deliveryTime, features: pkg.features });
    }
  }
}

main().then(() => process.exit(0)).catch((error) => { console.error(error); process.exit(1); });
