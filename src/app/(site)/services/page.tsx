import Link from "next/link";
import { getAllServiceCategories, getPublishedServices } from "@/lib/queries";

export default async function ServicesPage() {
  const [categories, services] = await Promise.all([getAllServiceCategories(), getPublishedServices()]);
  return (
    <div className="container-x py-16">
      <div className="max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Services</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-slate-950 sm:text-5xl">Digital growth services with clear scope and real deliverables.</h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">Choose a focused package for review systems, SEO, app testing, POS software, or custom development.</p>
      </div>
      <div className="mt-12 grid gap-8 lg:grid-cols-[280px_1fr]">
        <aside className="card h-fit p-5">
          <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-slate-500">Categories</h2>
          <div className="mt-4 space-y-2">
            {categories.map((category: any) => <Link key={category.id} href={`/services?category=${category.slug}`} className="block rounded-xl px-3 py-2 text-sm font-medium text-slate-600 hover:bg-blue-50 hover:text-blue-700">{category.name}</Link>)}
          </div>
        </aside>
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((service: any) => (
            <Link key={service.id} href={`/services/${service.slug}`} className="card group p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-slate-950 group-hover:text-blue-700">{service.name}</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{service.summary}</p>
                </div>
                <span className="badge badge-blue">{service.icon || "Service"}</span>
              </div>
              <p className="mt-5 text-sm font-semibold text-blue-600">View packages →</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}