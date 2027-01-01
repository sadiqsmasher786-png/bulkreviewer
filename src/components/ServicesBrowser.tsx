"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Bot, Code2, Globe, MessageSquareText, PenLine, Search, Share2, Smartphone } from "lucide-react";
import { formatMoney } from "@/lib/utils";

const categoryIcons: Record<string, any> = {
  "review-growth": MessageSquareText,
  "technical-seo": Search,
  "app-testing": Smartphone,
  "software-development": Code2,
  "social-media-growth": Share2,
  "website-packages": Globe,
  "android-apps": Smartphone,
  "ai-automation": Bot,
  "content-writing": PenLine,
};

type Category = { id: number; name: string; slug: string };
type ServiceItem = { id: number; slug: string; name: string; summary: string; categoryId: number };

export default function ServicesBrowser({
  categories,
  services,
  packageCounts,
  priceHints,
}: {
  categories: Category[];
  services: ServiceItem[];
  packageCounts: Record<number, number>;
  priceHints: Record<number, { text: string; quoteOnly: boolean }>;
}) {
  const searchParams = useSearchParams();
  const category = searchParams.get("category") || "";
  const activeCategory = categories.find((c) => c.slug === category);
  const visible = category ? services.filter((s) => s.categoryId === activeCategory?.id) : services;
  const categorySlugById = new Map(categories.map((c) => [c.id, c.slug]));

  return (
    <div className="mt-12 grid gap-8 lg:grid-cols-[280px_1fr]">
      <aside className="card h-fit p-5 lg:sticky lg:top-24">
        <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-slate-500">Categories</h2>
        <div className="mt-4 space-y-1">
          <Link href="/services" className={`block rounded-xl px-3 py-2 text-sm font-medium ${!category ? "bg-blue-50 text-blue-700" : "text-slate-600 hover:bg-blue-50 hover:text-blue-700"}`}>All services</Link>
          {categories.map((cat) => {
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
        {visible.length === 0 ? (
          <div className="card p-10 text-center text-slate-500">No services in this category yet.</div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {visible.map((service) => {
              const Icon = categoryIcons[String(categorySlugById.get(service.categoryId) || "")] || Code2;
              const count = packageCounts[service.id] || 0;
              const hint = priceHints[service.id];
              return (
                <Link key={service.id} href={`/services/${service.slug}`} className="card group flex flex-col p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600"><Icon className="h-5 w-5" /></div>
                    <div className="flex flex-col items-end gap-1.5">
                      {hint?.text ? <span className={`badge ${hint.quoteOnly ? "badge-amber" : "badge-blue"}`}>{hint.text}</span> : null}
                      <span className="badge badge-blue">{count} {count === 1 ? "package" : "packages"}</span>
                    </div>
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
  );
}
