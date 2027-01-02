import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { SeoPage } from "@/data/seo-pages";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://bulkreviewer.com";

export function SeoFamilyIndex({
  eyebrow,
  title,
  description,
  pages,
  indexPath,
  indexName,
}: {
  eyebrow: string;
  title: string;
  description: string;
  pages: SeoPage[];
  indexPath: string;
  indexName: string;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: indexName,
        description,
        url: `${SITE_URL}${indexPath}`,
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
          { "@type": "ListItem", position: 2, name: indexName, item: `${SITE_URL}${indexPath}` },
        ],
      },
    ],
  };

  return (
    <div className="container-x py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">{eyebrow}</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-slate-950 sm:text-5xl">{title}</h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">{description}</p>
      </div>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {pages.map((page) => (
          <Link key={page.path} href={page.path} className="card group flex flex-col p-5 transition hover:border-blue-200">
            <h2 className="font-semibold text-slate-950 group-hover:text-blue-700">{page.h1}</h2>
            <p className="mt-2 line-clamp-3 flex-1 text-sm leading-6 text-slate-600">{page.description}</p>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-600">
              Read more <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
