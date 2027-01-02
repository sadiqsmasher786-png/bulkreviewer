import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { getSeoPagesByFamily } from "@/data/seo-pages";

export const revalidate = 86400;

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://bulkreviewer.com";

export const metadata: Metadata = {
  title: "Solutions | SEO, Reviews and Growth for Every Industry",
  description:
    "Industry specific solutions for restaurants, hotels, clinics, salons, real estate, construction, schools, gyms, automotive, ecommerce, and more. Reviews, local SEO, websites, apps, and automation.",
  keywords: [
    "industry solutions",
    "local seo solutions",
    "google review growth",
    "restaurant marketing",
    "hotel marketing",
    "clinic marketing",
    "salon marketing",
    "real estate marketing",
    "construction marketing",
    "school marketing",
    "gym marketing",
    "automotive marketing",
    "ecommerce seo",
  ],
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  const pages = getSeoPagesByFamily("solution");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "BulkReviewer Solutions",
        description: "Industry specific SEO, review growth, web, app, and automation solutions.",
        url: `${SITE_URL}/solutions`,
      },
      {
        "@type": "ItemList",
        itemListElement: pages.map((page, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: page.h1,
          url: `${SITE_URL}${page.path}`,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Solutions", item: `${SITE_URL}/solutions` },
        ],
      },
    ],
  };

  return (
    <div className="container-x py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Solutions</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-slate-950 sm:text-5xl">Growth solutions for every industry.</h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          Choose your industry and service to see how BulkReviewer helps with reviews, local SEO, websites, apps, social growth, and automation.
        </p>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {pages.map((page) => (
          <Link key={page.path} href={page.path} className="card group flex flex-col p-6 transition hover:border-blue-200">
            <h2 className="font-display text-xl font-bold text-slate-950 group-hover:text-blue-700">{page.h1}</h2>
            <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{page.description}</p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-600">
              View solution <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
