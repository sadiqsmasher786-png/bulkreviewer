import Link from "next/link";
import { Code2, MessageSquareText, Search, Smartphone } from "lucide-react";
import { getAllServiceCategories, getPublishedServices, getPublishedPackages } from "@/lib/queries";

const categoryIcons: Record<string, any> = {
  "review-growth": MessageSquareText,
  "technical-seo": Search,
  "app-testing": Smartphone,
  "software-development": Code2,
};

export default async function ServicesPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const [categories, allServices, packages] = await Promise.all([getAllServiceCategories(), getPublishedServices(), getPublishedPackages()]);
  const activeCategory = categories.find((c: any) => c.slug === category);
  const services = category ? allServices.filter((s: any) => s.categoryId === activeCategory?.id) : allServices;
  const categorySlugById = new Map(categories.map((c: any) => [c.id, c.slug]));
  const packageCount = (serviceId: number) => packages.filter((p: any) => p.serviceId === serviceId && p.isPublished).length;

  return (
    <div className="container-x py-16">
      <div className="max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Services</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-slate-950 sm:text-5xl">Digital growth services with clear scope and real deliverables.</h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">Choose a focused package for review systems, SEO, app testing, POS software, or custom development.</p>
      </div>
      <div className="mt-12 grid gap-8 lg:grid-cols-[280px_1fr]">
        <aside className="card h-fit p-5 lg:sticky lg:top-24">
          <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-slate-500">Categories</h2>
          <div className="mt-4 space-y-1">
            <Link href="/services" className={`block rounded-xl px-3 py-2 text-sm font-medium ${!category ? "bg-blue-50 text-blue-700" : "text-slate-600 hover:bg-blue-50 hover:text-blue-700"}`}>All services</Link>
            {categories.map((cat: any) => {
              const Icon = categoryIcons[cat.slug] || Code2;
              const active = category === cat.slug;
              return (
                <Link key={cat.id} href={`/services?category=${cat.slug}`} className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium ${active ? "bg-blue-50 text-blue-700" : "text-slate-600 hover:bg-blue-50 hover:text-blue-700"}`}>
                  <Icon className="h-4 w-4" /> {cat.name}
                </Link>
              );
            })}
          </div>
        </aside>
        <div>
          {services.length === 0 ? (
            <div className="card p-10 text-center text-slate-500">No services in this category yet.</div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {services.map((service: any) => {
                const Icon = categoryIcons[String(categorySlugById.get(service.categoryId) || "")] || Code2;
                const count = packageCount(service.id);
                return (
                  <Link key={service.id} href={`/services/${service.slug}`} className="card group flex flex-col p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600"><Icon className="h-5 w-5" /></div>
                      <span className="badge badge-blue">{count} {count === 1 ? "package" : "packages"}</span>
                    </div>
                    <h2 className="mt-4 text-xl font-bold text-slate-950 group-hover:text-blue-700">{service.name}</h2>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{service.summary}</p>
                    <p className="mt-5 text-sm font-semibold text-blue-600">View packages →</p>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
