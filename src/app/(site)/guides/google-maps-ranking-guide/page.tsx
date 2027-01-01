import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  MapPin,
  Send,
  ShieldCheck,
  Star,
  TrendingUp,
} from "lucide-react";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "How to Rank Higher on Google Maps: Local SEO Guide for Businesses",
  description:
    "Learn how Google Maps ranking works and how to reach the top 3: relevance, distance, and prominence explained, plus profile optimization, reviews, photos, and citations. Includes our $10 Google Maps setup offer.",
  keywords: [
    "how to rank higher on google maps",
    "google maps ranking factors",
    "local seo google maps",
    "google business profile ranking",
    "google maps top 3",
    "local pack ranking",
    "google maps optimization",
    "nap consistency",
  ],
  alternates: { canonical: "/guides/google-maps-ranking-guide" },
  openGraph: {
    title: "How to Rank Higher on Google Maps: Local SEO Guide",
    description:
      "The three ranking factors Google uses, how to optimize your profile, earn reviews that count, and build citations that stick. Plus a $10 done for you Google Maps setup.",
    type: "article",
    url: "/guides/google-maps-ranking-guide",
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Rank Higher on Google Maps",
    description:
      "Google Maps ranking explained: relevance, distance, and prominence, with a practical optimization plan for local businesses.",
  },
  robots: { index: true, follow: true },
};

interface GuideSection {
  id: string;
  title: string;
  body: string[];
  bullets?: string[];
  callout?: {
    label: string;
    text: string;
  };
  table?: {
    headers: string[];
    rows: string[][];
  };
}

const KEY_TAKEAWAYS = [
  "Google ranks Maps listings on three factors: relevance, distance, and prominence. You control relevance and prominence completely, and distance mostly depends on where your customers search from.",
  "A complete and accurate Google Business Profile is the foundation. Every empty field, missing category, or outdated hour is a ranking signal you are leaving on the table.",
  "Reviews are the biggest lever most businesses can pull. Quantity, recency, and how you respond all feed directly into your Maps position.",
  "Consistency wins off platform. Your business name, address, and phone number must match everywhere they appear on the web.",
  "If your profile is not set up correctly yet, our $10 one time Google Maps setup gets the foundation right before you spend a dollar on reviews or content.",
];

const SECTIONS: GuideSection[] = [
  {
    id: "three-factors",
    title: "The three factors that decide your Maps position",
    body: [
      "Google has confirmed that local ranking comes down to three things: relevance, distance, and prominence. Understanding them explains why two similar businesses rank differently and what you can actually control.",
    ],
    bullets: [
      "Relevance is how well your profile matches what someone searched for. It comes from your categories, your description, your services, and the keywords customers use in reviews. This is the factor you control most directly.",
      "Distance is how close you are to the person searching or to the area they named. You cannot change your location, but you can make sure your address and service area are set correctly so Google knows where you actually operate.",
      "Prominence is how well known and trusted your business appears online. It comes from reviews, ratings, links, citations, and how active your profile is. This is where most of the long term work goes.",
    ],
    callout: {
      label: "The honest truth about distance",
      text: "If someone searches plumber near me, Google prioritizes plumbers physically close to them. You cannot outrank a closer competitor for searches centered on their location. You can outrank them for searches in your own area, for niche services, and for branded searches, which is where most local revenue actually comes from.",
    },
  },
  {
    id: "profile-completeness",
    title: "Complete every field of your profile",
    body: [
      "Google rewards profiles that give searchers everything they need to make a decision. An incomplete profile does not just look bad to customers; it gives Google less information to match you against relevant searches.",
    ],
    bullets: [
      "Primary category: choose the single most accurate category for your main service. This carries the most weight for relevance.",
      "Secondary categories: add every category that genuinely describes a service you offer. More accurate categories mean more searches you can appear for.",
      "Services list: add each service with a clear name and description. Google uses this text to understand exactly what you do.",
      "Attributes: fill in accessibility, payment methods, parking, outdoor seating, and any other attributes that apply. They filter you into more searches.",
      "Products: if you sell physical products, list them. Product listings can appear directly in Maps results.",
      "Description: write 500 to 750 characters covering what you do, where you serve, and what makes you different. Include your main services naturally, never as a keyword list.",
      "Hours and holiday hours: keep them accurate at all times. Wrong hours generate bad reviews and can get your profile flagged.",
      "Website and booking links: connect every link a customer might need, including online booking, menus, or ordering pages.",
    ],
  },
  {
    id: "photos-posts",
    title: "Photos, videos, and posts keep you visible",
    body: [
      "Profiles with real photos earn significantly more calls, direction requests, and website clicks than bare listings. Google also treats an active profile as a healthier one.",
    ],
    bullets: [
      "Upload at least ten photos covering your storefront or workspace, your team, your products, and your finished work. Businesses with photos get far more engagement.",
      "Add new photos regularly. Fresh uploads signal an active business and give returning customers reasons to check your profile.",
      "Post weekly updates: promotions, seasonal offers, behind the scenes content, or answers to common customer questions. Posts expire after about a week, so consistency matters.",
      "Ask happy customers to add photos to their reviews. Review photos are among the strongest trust signals on the platform.",
    ],
  },
  {
    id: "reviews",
    title: "Reviews: the biggest ranking lever you control",
    body: [
      "Reviews influence Maps ranking through three channels: the star rating customers see, the total count, and the recency of the latest reviews. A business earning steady reviews every week will outrank a business with the same total that stopped collecting them months ago.",
      "How you respond matters too. Replying to reviews, including negative ones, professionally shows Google you manage the profile actively. It also converts unhappy customers back into loyal ones more often than most owners expect.",
    ],
    table: {
      headers: ["Profile state", "Typical Maps outcome"],
      rows: [
        ["0 to 10 reviews, no photos", "Rarely appears in top 3 for competitive terms"],
        ["10 to 30 reviews, complete profile", "Appears for niche and branded searches"],
        ["30 to 100 reviews, steady new reviews", "Competes for top 3 in most local searches"],
        ["100+ reviews, weekly activity", "Dominates its service area and category"],
      ],
    },
    callout: {
      label: "Review pacing",
      text: "Whatever method you use to grow reviews, pace matters more than speed. A steady flow of genuine reviews over weeks looks natural. A sudden burst of dozens in a few days looks manipulated and can get reviews filtered. Our review packages are built around gradual delivery for exactly this reason.",
    },
  },
  {
    id: "citations-nap",
    title: "Citations and NAP consistency off Google",
    body: [
      "Your Google Business Profile is not the only place your business details live. Directories, social profiles, review sites, and local listings all carry your name, address, and phone number. Google cross references them to verify you are a real, consistent business.",
    ],
    bullets: [
      "NAP consistency: your Name, Address, and Phone number must be identical everywhere. Even small differences like Street versus St. or a missing suite number create confusion.",
      "Core citations: claim and complete your profiles on Google, Bing Places, Apple Business Connect, Facebook, Yelp, and your industry specific directories.",
      "Local backlinks: mentions and links from local news, community sites, suppliers, and partner businesses all strengthen prominence.",
      "Website local signals: your contact page should show the same address and phone in text, not just an image, and consider adding LocalBusiness structured data to your site.",
    ],
  },
  {
    id: "action-plan",
    title: "A practical 90 day Maps ranking plan",
    body: [
      "If your profile exists but underperforms, this is the order we recommend working through it.",
    ],
    bullets: [
      "Week 1: audit your profile for completeness. Fix categories, services, attributes, hours, and every link. If the foundation is wrong, fix it before adding anything else.",
      "Week 2: refresh photos, write your description, and set up a weekly posting routine. Then start asking every customer for a review with a direct link.",
      "Month 2: build or clean up citations on the major directories, respond to every review, and post consistently.",
      "Month 3: compare your Maps position for your top five search terms, tighten your categories based on what you see, and keep the review flow steady.",
    ],
    callout: {
      label: "The shortcut that is not a shortcut",
      text: "Ranking on Google Maps is mostly unglamorous consistency work: complete profile, steady reviews, accurate citations, active posting. Businesses that do the boring parts well beat businesses that only chase quick wins.",
    },
  },
];

const FAQS = [
  {
    q: "How long does it take to rank on Google Maps?",
    a: "A complete, verified profile can start appearing in local results within days. Reaching the top 3 for competitive terms usually takes one to three months of consistent optimization, review growth, and citation building. New businesses in low competition niches can move faster.",
  },
  {
    q: "Can I rank on Google Maps without a physical address?",
    a: "Yes, if you are a service area business. You hide your home address, set the areas you serve, and Google can still show you in Maps results for those areas. You just cannot appear for searches far outside your defined service area.",
  },
  {
    q: "Do paid reviews help Maps ranking?",
    a: "Genuine reviews from real customers are the safest and most durable path. Managed review growth can accelerate the process when it is delivered gradually with verified accounts and varied content, which is exactly how our review packages work. Bulk fake reviews are detected and removed, and can get your profile suspended.",
  },
  {
    q: "What is the difference between Google Maps and the local pack?",
    a: "They are the same system. The local pack is the box with the map and three business listings at the top of Google Search results. Your Google Business Profile powers both that box and your full Maps listing.",
  },
  {
    q: "How much does Google Maps setup cost?",
    a: "Creating a profile yourself is free. If you want it done properly, our Google Maps Setup package is $10 one time per business and includes full profile creation or optimization, categories, photos, description, and verification support.",
  },
  {
    q: "Should I hire someone for local SEO or do it myself?",
    a: "The profile basics are very doable yourself with the right guidance. Where professional help pays off is consistency: ongoing review management, citation cleanup, posting, and tracking. Start with the $10 setup to get the foundation right, then decide what you want to manage yourself.",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "How to Rank Higher on Google Maps: Local SEO Guide for Businesses",
  description:
    "Google Maps ranking explained: relevance, distance, and prominence, plus a practical optimization plan for local businesses.",
  author: { "@type": "Organization", name: "BulkReviewer" },
  publisher: { "@type": "Organization", name: "BulkReviewer" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://bulkreviewer.com";

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
    { "@type": "ListItem", position: 2, name: "Guides", item: `${siteUrl}/guides` },
    { "@type": "ListItem", position: 3, name: "How to Rank Higher on Google Maps", item: `${siteUrl}/guides/google-maps-ranking-guide` },
  ],
};

export const revalidate = 604800;

export default function GoogleMapsRankingGuidePage() {
  return (
    <div className="container-x py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="mx-auto max-w-3xl">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-slate-500">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <span>/</span>
          <Link href="/guides" className="hover:text-blue-600">Guides</Link>
          <span>/</span>
          <span className="font-semibold text-slate-800">Google Maps</span>
        </nav>

        <header className="mt-8">
          <span className="badge badge-blue">Local SEO guide</span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            How to Rank Higher on Google Maps: The Local SEO Guide
          </h1>
          <p className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500">
            <span className="inline-flex items-center gap-1.5"><Clock3 className="h-4 w-4" /> 11 min read</span>
            <span className="inline-flex items-center gap-1.5"><Star className="h-4 w-4" /> Updated January 2027</span>
            <span className="inline-flex items-center gap-1.5"><TrendingUp className="h-4 w-4" /> Local SEO</span>
          </p>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Showing up in the top three Google Maps results is where local customers find you first. This guide breaks
            down exactly how Google ranks Maps listings, what you control, and the order we recommend working through
            it, including our $10 done for you profile setup if the foundation needs work.
          </p>
        </header>

        <section
          aria-label="Key takeaways"
          className="mt-10 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8"
        >
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-slate-950">
            <ShieldCheck className="h-5 w-5 text-blue-600" />
            Key takeaways before you start
          </h2>
          <ul className="mt-4 space-y-3">
            {KEY_TAKEAWAYS.map((item, idx) => (
              <li
                key={`takeaway-${idx}`}
                className="flex items-start gap-3 text-sm leading-7 text-slate-700"
              >
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <nav
          aria-label="Table of contents"
          className="mt-8 rounded-3xl border border-slate-200 bg-white p-6"
        >
          <h2 className="flex items-center gap-2 font-display text-base font-bold text-slate-950">
            <BookOpen className="h-4 w-4 text-blue-600" />
            Inside this guide
          </h2>
          <ol className="mt-4 grid gap-2 text-sm text-slate-600 sm:grid-cols-2">
            {SECTIONS.map((section, i) => (
              <li key={`toc-${section.id}`}>
                <a
                  href={`#${section.id}`}
                  className="inline-flex items-baseline gap-2 hover:text-blue-600"
                >
                  <span className="font-semibold text-slate-400">{i + 1}.</span>
                  <span>{section.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="mt-12 space-y-14">
          {SECTIONS.map((section, i) => (
            <section key={section.id} id={section.id} className="scroll-mt-24">
              <h2 className="font-display text-2xl font-bold text-slate-950 sm:text-3xl">
                {i + 1}. {section.title}
              </h2>

              {section.body.map((p, idx) => (
                <p
                  key={`${section.id}-p-${idx}`}
                  className="mt-4 text-base leading-8 text-slate-600"
                >
                  {p}
                </p>
              ))}

              {section.callout ? (
                <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50/70 p-5">
                  <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700">
                    <MapPin className="h-4 w-4" />
                    {section.callout.label}
                  </p>
                  <p className="mt-2 text-sm leading-7 text-slate-700">{section.callout.text}</p>
                </div>
              ) : null}

              {section.bullets ? (
                <ul className="mt-5 space-y-3">
                  {section.bullets.map((b, idx) => (
                    <li
                      key={`${section.id}-b-${idx}`}
                      className="flex items-start gap-3 text-base leading-7 text-slate-600"
                    >
                      <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald-600" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              {section.table ? (
                <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200">
                  <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                    <thead className="bg-slate-50 text-slate-900">
                      <tr>
                        {section.table.headers.map((header) => (
                          <th key={header} className="border-b border-slate-200 px-4 py-3 font-semibold">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white text-slate-600">
                      {section.table.rows.map((row, rowIdx) => (
                        <tr key={`${section.id}-row-${rowIdx}`}>
                          {row.map((cell, cellIdx) => (
                            <td
                              key={`${section.id}-cell-${rowIdx}-${cellIdx}`}
                              className={`px-4 py-3 align-top leading-6 ${
                                cellIdx === 0 ? "font-semibold text-slate-900" : ""
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : null}
            </section>
          ))}
        </article>

        <section id="faq" className="mt-16 scroll-mt-24">
          <h2 className="font-display text-2xl font-bold text-slate-950 sm:text-3xl">
            Frequently asked questions
          </h2>
          <div className="mt-6 space-y-4">
            {FAQS.map((f) => (
              <details key={f.q} className="card group p-5">
                <summary className="cursor-pointer list-none font-semibold text-slate-900 marker:hidden">
                  {f.q}
                </summary>
                <p className="mt-3 text-sm leading-7 text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section aria-label="Related guides" className="mt-14">
          <h2 className="font-display text-2xl font-bold text-slate-950 sm:text-3xl">Keep reading</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Link href="/guides/google-maps-setup-guide" className="card group p-5 transition hover:border-blue-200 hover:shadow-md">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-600">Local SEO</p>
              <p className="mt-2 font-bold text-slate-950 group-hover:text-blue-700">Google Maps Setup for Your Business</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">Create and verify your Google Business Profile step by step, or order our $10 setup.</p>
            </Link>
            <Link href="/guides/buy-google-reviews-guide" className="card group p-5 transition hover:border-blue-200 hover:shadow-md">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-600">Review growth</p>
              <p className="mt-2 font-bold text-slate-950 group-hover:text-blue-700">How to Buy Google Reviews Safely</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">What Google allows, pacing that protects your profile, and honest pricing.</p>
            </Link>
          </div>
        </section>

        <div className="mt-14 rounded-3xl border border-blue-100 bg-blue-50 p-8">
          <h2 className="font-display text-2xl font-bold text-slate-950">
            Start with the foundation done right
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Our Google Maps Setup package is $10 one time per business. We create or claim your profile, optimize
            categories, photos, and description, and guide you through verification. Message us on WhatsApp or
            Telegram with your business details, or order at checkout and we will get you on the map.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href="/services/google-maps-setup" className="btn-primary">
              View the $10 setup <ArrowRight className="h-4 w-4" />
            </Link>
            <WhatsAppButton
              message="Hi, I read your Google Maps ranking guide and want the $10 done for you setup."
              label="WhatsApp us"
            />
            <a
              href="https://t.me/447424129299?text=Hi%2C%20I%20read%20your%20Google%20Maps%20ranking%20guide%20and%20want%20the%20%2410%20done%20for%20you%20setup."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <Send className="h-4 w-4" /> Telegram us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
