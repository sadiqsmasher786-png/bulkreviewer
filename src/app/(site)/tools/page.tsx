import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Calculator, FileText, Search } from "lucide-react";

export const revalidate = 86400;

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://bulkreviewer.com";

export const metadata: Metadata = {
  title: "Free Tools | Review Score Calculator and SEO Utilities",
  description:
    "Free tools from BulkReviewer to estimate review needs, plan local SEO, and improve your Google Business Profile before you buy a service.",
  keywords: ["review score calculator", "google review calculator", "local seo tools", "google business profile tools", "seo tools"],
  alternates: { canonical: "/tools" },
};

const TOOLS = [
  {
    href: "/tools/review-score-calculator",
    title: "Review Score Calculator",
    description: "Estimate how many reviews you need to reach a target rating on Google, Trustpilot, Yelp, G2, and Google Play.",
    icon: Calculator,
  },
  {
    href: "/guides/google-maps-setup-guide",
    title: "Google Maps Setup Checklist",
    description: "Use our step by step guide to create or claim your Google Business Profile and avoid common verification mistakes.",
    icon: Search,
  },
  {
    href: "/guides/technical-seo-checklist",
    title: "Technical SEO Checklist",
    description: "Check crawlability, indexation, canonicals, sitemap, robots.txt, Core Web Vitals, and structured data.",
    icon: FileText,
  },
];

export default function ToolsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "BulkReviewer Tools",
        description: "Free calculators and checklists for reviews, local SEO, and technical SEO.",
        url: `${SITE_URL}/tools`,
      },
      {
        "@type": "ItemList",
        itemListElement: TOOLS.map((tool, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: tool.title,
          url: `${SITE_URL}${tool.href}`,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Tools", item: `${SITE_URL}/tools` },
        ],
      },
    ],
  };

  return (
    <div className="container-x py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Tools</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-slate-950 sm:text-5xl">Free tools to plan growth before you buy.</h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          Use these calculators and checklists to estimate review needs, fix Google Business Profile issues, and audit technical SEO basics.
        </p>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {TOOLS.map((tool) => (
          <Link key={tool.href} href={tool.href} className="card group flex flex-col p-6 transition hover:border-blue-200">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <tool.icon className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-display text-xl font-bold text-slate-950 group-hover:text-blue-700">{tool.title}</h2>
            <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{tool.description}</p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-600">
              Open tool <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
