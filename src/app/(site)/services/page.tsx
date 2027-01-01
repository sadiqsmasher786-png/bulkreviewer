import type { Metadata } from "next";
import { Suspense } from "react";
import { getAllServiceCategories, getPublishedServices, getPublishedPackages } from "@/lib/queries";
import { formatMoney } from "@/lib/utils";
import ServicesBrowser from "@/components/ServicesBrowser";
import { Testimonials } from "@/components/Testimonials";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Services | Websites, Android Apps, Reviews, SEO & Software",
  description:
    "Browse all BulkReviewer services: websites for restaurants, hotels, online stores, clinics, and every industry from $300, Android app development from $1,500, Google Maps setup for $10, safe Google review growth systems, technical and local SEO, organic social growth, and app testing.",
  keywords: ["restaurant website design", "hotel website design", "ecommerce website", "clinic website", "real estate website", "android app development", "seo services", "local seo", "ecommerce seo", "content seo", "organic social growth", "instagram growth", "youtube subscribers", "app testing", "software development", "google maps setup", "google business profile setup"],
  alternates: { canonical: "/services" },
};

export default async function ServicesPage() {
  const [categories, services, packages] = await Promise.all([getAllServiceCategories(), getPublishedServices(), getPublishedPackages()]);
  const packageCounts: Record<number, number> = {};
  const priceHints: Record<number, { text: string; quoteOnly: boolean }> = {};
  const lowestByService = new Map<number, { cents: number; currency: string }>();
  for (const pkg of packages) {
    if (!pkg.isPublished) continue;
    packageCounts[pkg.serviceId] = (packageCounts[pkg.serviceId] || 0) + 1;
    if (pkg.priceCents > 0 && pkg.billingType !== "custom_quote") {
      const cur = lowestByService.get(pkg.serviceId);
      if (!cur || pkg.priceCents < cur.cents) lowestByService.set(pkg.serviceId, { cents: pkg.priceCents, currency: pkg.currency || "usd" });
    }
  }
  for (const svc of services) {
    const low = lowestByService.get(svc.id);
    const allCustom = (packageCounts[svc.id] || 0) > 0 && !low;
    priceHints[svc.id] = low
      ? { text: `From ${formatMoney(low.cents, low.currency)}`, quoteOnly: false }
      : allCustom
        ? { text: "Custom quote", quoteOnly: true }
        : { text: "", quoteOnly: false };
  }

  return (
    <div className="container-x py-16">
      <div className="max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Services</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-slate-950 sm:text-5xl">Digital growth services with clear scope and real deliverables.</h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">Choose a focused package for review systems, SEO, organic social growth, app testing, POS software, or custom development.</p>
      </div>
      <Suspense
        fallback={
          <div className="mt-12 grid gap-8 lg:grid-cols-[280px_1fr]">
            <div className="card h-64 animate-pulse" />
            <div className="grid gap-6 md:grid-cols-2">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="card h-44 animate-pulse" />
              ))}
            </div>
          </div>
        }
      >
        <ServicesBrowser
          categories={categories.map((c: any) => ({ id: c.id, name: c.name, slug: c.slug }))}
          services={services.map((s: any) => ({ id: s.id, slug: s.slug, name: s.name, summary: s.summary, categoryId: s.categoryId }))}
          packageCounts={packageCounts}
          priceHints={priceHints}
        />
      </Suspense>
      <section className="mt-20 border-t border-slate-200 pt-14">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Customer results</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-slate-950 sm:text-4xl">What clients say after we deliver.</h2>
        </div>
        <div className="mt-10">
          <Testimonials limit={3} />
        </div>
      </section>
    </div>
  );
}
