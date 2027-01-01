import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, BookOpen } from "lucide-react";
import { DATA_GUIDES, guideToIndexEntry } from "@/data/guides";

export const metadata: Metadata = {
  title: "Guides | Technical SEO, Local SEO, Review Growth & Digital Marketing",
  description:
    "Practical guides on SEO, content writing, social media growth, app development and testing, website builds, and review growth. Learn what actually moves rankings and how to grow trust the right way.",
  keywords: ["seo guides", "technical seo checklist", "how to rank on google", "instagram growth guide", "facebook page growth", "android app testing", "app qa guide", "website development cost", "web infrastructure guide", "instagram followers explained", "facebook page likes vs followers", "social media growth strategy", "android app development cost", "website redesign seo", "seo content writing", "google reviews guide", "local seo guide", "review growth guide", "google maps setup", "google business profile", "google maps ranking"],
  alternates: { canonical: "/guides" },
};

const GUIDES = [
  {
    href: "/guides/seo-ranking-guide",
    title: "How to Rank #1 on Google: The Complete SEO Guide",
    description:
      "Technical SEO, keyword research, content strategy, backlinks, local SEO, and honest timelines — what actually moves rankings and what it costs to do it right.",
    tag: "SEO",
  },
  {
    href: "/guides/instagram-organic-growth",
    title: "Instagram Followers & Organic Growth Guide",
    description:
      "Profile SEO, Reels strategy, hashtags, engagement systems, and authentic follower growth — why fake followers kill your reach and how to grow for real.",
    tag: "Social media",
  },
  {
    href: "/guides/facebook-page-growth",
    title: "Facebook Page Growth: Likes, Followers & Organic Reach",
    description:
      "Page setup, content that earns comments, groups, Facebook SEO, and authentic followers and likes — with honest pricing and timelines.",
    tag: "Social media",
  },
  {
    href: "/guides/android-app-testing-guide",
    title: "Android App Testing: QA, Release Checks & Play Store Approval",
    description:
      "The five test types every app needs, the pre release checklist, common store rejection reasons, real device testing, and honest pricing for QA and app development.",
    tag: "App QA",
  },
  {
    href: "/guides/android-release-qa-guide",
    title: "Android Release QA: Pre Launch Testing from $20",
    description:
      "What a professional release QA engagement covers: smoke tests, crash reports, device compatibility, performance checks, store readiness, and the $20 entry package explained.",
    tag: "App QA",
  },
  {
    href: "/guides/website-development-guide",
    title: "Website Development & Web Infrastructure: $650 Site, $850 Bundle",
    description:
      "What the $650 business website includes, how SEO and content writing are bundled, and the five layers of web infrastructure explained: domain and DNS, edge security, hosting, managed services, and CI/CD.",
    tag: "Development",
  },
  {
    href: "/guides/instagram-followers-explained",
    title: "Instagram Followers Explained: Real vs Fake, Quality vs Quantity",
    description:
      "What follower count actually means, how to spot fake followers, engagement rate benchmarks, and safe ways to grow an audience that converts.",
    tag: "Social media",
  },
  {
    href: "/guides/facebook-page-likes-vs-followers",
    title: "Facebook Page Likes vs Followers: What Is the Difference?",
    description:
      "What page likes and followers actually mean in 2026, how the algorithm uses each metric, and the safest ways to grow both.",
    tag: "Social media",
  },
  {
    href: "/guides/social-media-growth-strategy",
    title: "Social Media Growth Strategy: Instagram + Facebook for Small Business",
    description:
      "One content system that feeds both platforms, what each algorithm rewards, realistic timelines, and done for you pricing.",
    tag: "Social media",
  },
  {
    href: "/guides/android-app-development-cost",
    title: "How Much Does Android App Development Cost? Full Price Breakdown",
    description:
      "What drives app pricing, hidden ongoing costs, realistic timelines, our $1,500 app package and $8,000 custom builds, and how to choose a developer.",
    tag: "Development",
  },
  {
    href: "/guides/website-redesign-seo-guide",
    title: "Website Redesign SEO Guide: Rebuild Without Losing Rankings",
    description:
      "Redirect strategy, content migration, technical SEO checklist, timeline, and how to brief a developer so your Google rankings survive the rebuild.",
    tag: "SEO",
  },
  {
    href: "/guides/seo-content-writing-guide",
    title: "SEO Content Writing: How to Write Content That Ranks on Google",
    description:
      "Search intent over keywords, E-E-A-T, structure, content briefs, publishing cadence, and our content SEO packages with honest pricing.",
    tag: "Content",
  },
  {
    href: "/guides/technical-seo-checklist",
    title: "Technical SEO Checklist for Websites",
    description:
      "Crawlability, indexation, canonicals, sitemap, robots.txt, Core Web Vitals, structured data, and measurement in one practical checklist.",
    tag: "SEO",
  },
  {
    href: "/guides/buy-google-reviews-guide",
    title: "How to Buy Google Reviews Safely: The Complete Guide",
    description:
      "What Google allows, fake review risks, review velocity, verified accounts, and honest pricing from $9 per review with gradual delivery.",
    tag: "Review growth",
  },
  {
    href: "/guides/google-maps-setup-guide",
    title: "Google Maps Setup for Your Business: Complete Guide",
    description:
      "Create and verify your Google Business Profile step by step, avoid the mistakes that get listings suspended, or order our $10 done for you setup on WhatsApp or Telegram.",
    tag: "Local SEO",
  },
  {
    href: "/guides/google-maps-ranking-guide",
    title: "How to Rank Higher on Google Maps: Local SEO Guide",
    description:
      "Relevance, distance, and prominence explained, plus profile optimization, reviews, photos, and citations that move you into the top 3.",
    tag: "Local SEO",
  },
  {
    href: "/guides/google-reviews-local-seo",
    title: "How Google Reviews Affect Local SEO Rankings",
    description:
      "What Google actually looks at in your reviews, how review quantity, quality, and recency shape your local pack position, and how to plan review growth that looks natural.",
    tag: "Local SEO",
  },
  {
    href: "/guides/app-development-guide",
    title: "App Development: Costs, Types, Process and What to Expect",
    description:
      "Web apps vs mobile apps vs custom software, what drives the price, how a professional build works, and how to pick a developer you can trust.",
    tag: "Development",
  },
  {
    href: "/guides/assignment-project-guide",
    title: "Assignment and Project Help: How to Get Work Done Right",
    description:
      "How to write a brief that gets good work, what pricing and timelines look like, and how to judge quality before you pay again.",
    tag: "Projects",
  },
];

const DATA_GUIDE_ENTRIES = DATA_GUIDES.map(guideToIndexEntry);

const ALL_GUIDES = [...GUIDES, ...DATA_GUIDE_ENTRIES];

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://bulkreviewer.com";

const collectionJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "BulkReviewer Guides",
  description:
    "Practical guides on SEO, content writing, social media growth, app development and testing, website builds, and review growth.",
  url: `${siteUrl}/guides`,
  mainEntity: {
    "@type": "ItemList",
    itemListElement: ALL_GUIDES.map((guide, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: guide.title,
      url: `${siteUrl}${guide.href}`,
    })),
  },
};

export default function GuidesPage() {
  return (
    <div className="container-x py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd).replace(/</g, "\\u003c") }} />
      <div className="max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Guides</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-slate-950 sm:text-5xl">
          Practical guides for SEO, reviews, app QA, and software delivery.
        </h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          Straightforward articles on what moves rankings, how reviews influence customer decisions, and how to grow
          your online reputation without wasting budget.
        </p>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {ALL_GUIDES.map((guide) => (
          <Link key={guide.href} href={guide.href} className="card group flex flex-col p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <BookOpen className="h-5 w-5" />
            </div>
            <span className="badge badge-blue mt-4 w-fit">{guide.tag}</span>
            <h2 className="mt-3 text-xl font-bold text-slate-950 group-hover:text-blue-700">{guide.title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{guide.description}</p>
            <p className="mt-5 text-sm font-semibold text-blue-600">Read guide <ArrowRight className="ml-1 inline h-4 w-4" /></p>
          </Link>
        ))}
      </div>
    </div>
  );
}
