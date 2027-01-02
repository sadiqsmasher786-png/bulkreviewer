import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, BookOpen } from "lucide-react";

export const metadata: Metadata = {
  title: "Resources | Free SEO Guides & Review Tools",
  description:
    "Free tools and guides from BulkReviewer: review score calculator, technical SEO checklist, local SEO playbook, Google review growth strategies, and platform comparisons.",
  keywords: ["seo resources", "review calculator", "technical seo checklist", "local seo guide", "google reviews guide"],
  alternates: { canonical: "/resources" },
};

const RESOURCES = [
  {
    href: "/tools/review-score-calculator",
    title: "Review Score Calculator",
    description: "Calculate how many 5 star reviews you need to reach your target rating on any platform.",
    tag: "Free tool",
  },
  {
    href: "/guides/technical-seo-checklist",
    title: "Technical SEO Checklist",
    description: "Crawlability, indexation, speed, schema, and measurement checks for any website.",
    tag: "Guide",
  },
  {
    href: "/guides/google-maps-setup-guide",
    title: "Google Maps Setup for Your Business",
    description: "Create and verify your Google Business Profile step by step, or order our $10 done for you setup.",
    tag: "Guide",
  },
  {
    href: "/guides/google-maps-ranking-guide",
    title: "How to Rank Higher on Google Maps",
    description: "Relevance, distance, and prominence explained with a practical 90 day optimization plan.",
    tag: "Guide",
  },
  {
    href: "/guides/google-reviews-local-seo",
    title: "How Google Reviews Affect Local SEO Rankings",
    description: "What Google looks at in your reviews and how to grow your Google Business Profile safely.",
    tag: "Guide",
  },
  {
    href: "/blog",
    title: "Blog & news",
    description: "Service announcements, product updates, and articles on SEO, reviews, and app development.",
    tag: "Hub",
  },
  {
    href: "/guides",
    title: "All guides",
    description: "Practical articles on local SEO, review growth, app QA, and software delivery.",
    tag: "Hub",
  },
  {
    href: "/google-reviews",
    title: "Google Review Growth",
    description: "Safe review systems from $300 with Google Business Profile optimization, QR kits, and WhatsApp follow up.",
    tag: "Service",
  },
  {
    href: "/services",
    title: "All services",
    description: "Browse review growth, technical and local SEO, organic social growth, app testing, and software development packages.",
    tag: "Services",
  },
  {
    href: "/glossary",
    title: "SEO glossary",
    description: "Plain English definitions for SEO, local SEO, reviews, social media, and marketing terms.",
    tag: "Reference",
  },
  {
    href: "/answers",
    title: "Questions and answers",
    description: "Direct answers to common questions about SEO, reviews, websites, apps, and pricing.",
    tag: "Reference",
  },
  {
    href: "/compare",
    title: "Comparisons",
    description: "Honest side by side comparisons of services, packages, and marketing approaches.",
    tag: "Reference",
  },
  {
    href: "/cost",
    title: "Pricing guides",
    description: "Transparent pricing guides for SEO, reviews, websites, apps, and marketing services.",
    tag: "Reference",
  },
  {
    href: "/templates",
    title: "Templates",
    description: "Copy and paste templates for WhatsApp, review requests, social bios, and follow ups.",
    tag: "Reference",
  },
];

export default function ResourcesPage() {
  return (
    <div className="container-x py-16">
      <div className="max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Resources</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-slate-950 sm:text-5xl">Guides for SEO, reviews, app QA, and software delivery.</h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">Everything we publish to help you grow your online presence, organized in one place.</p>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {RESOURCES.map((item) => (
          <Link key={item.href} href={item.href} className="card group flex flex-col p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
            <div className="flex items-center justify-between gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <BookOpen className="h-5 w-5" />
              </div>
              <span className="badge badge-blue">{item.tag}</span>
            </div>
            <h2 className="mt-4 text-xl font-bold text-slate-950 group-hover:text-blue-700">{item.title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
            <p className="mt-5 text-sm font-semibold text-blue-600">Open <ArrowRight className="ml-1 inline h-4 w-4" /></p>
          </Link>
        ))}
      </div>
    </div>
  );
}
