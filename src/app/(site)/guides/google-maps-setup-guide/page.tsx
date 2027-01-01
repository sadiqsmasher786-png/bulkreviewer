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
} from "lucide-react";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Google Maps Setup for Your Business: Complete Step by Step Guide",
  description:
    "How to set up Google Maps for your business the right way: Google Business Profile creation, verification, categories, photos, and common mistakes. Or get it done for you for $10 one time on WhatsApp or Telegram.",
  keywords: [
    "google maps setup for business",
    "google business profile setup",
    "how to add business to google maps",
    "google maps listing",
    "google business profile verification",
    "local seo setup",
    "google maps $10 setup",
    "google maps setup service",
  ],
  alternates: { canonical: "/guides/google-maps-setup-guide" },
  openGraph: {
    title: "Google Maps Setup for Your Business: Complete Guide",
    description:
      "Create and verify your Google Business Profile step by step, avoid the mistakes that get listings suspended, or order our $10 done for you setup on WhatsApp or Telegram.",
    type: "article",
    url: "/guides/google-maps-setup-guide",
  },
  twitter: {
    card: "summary_large_image",
    title: "Google Maps Setup for Your Business",
    description:
      "The complete guide to listing your business on Google Maps, plus a $10 done for you setup option.",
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
  "A Google Maps listing is free and it is the single most important local SEO asset your business can have. Most customers find local businesses through Google Maps and the local pack before they ever visit your website.",
  "Setup takes about 30 minutes if you have your business details ready: name, address or service area, phone number, categories, hours, photos, and a short description.",
  "Verification is the step most people get stuck on. Google confirms your business by postcard, phone, email, or video depending on your category and region.",
  "If you would rather skip the setup entirely, our team creates and optimizes your full Google Business Profile for $10 one time per business. Order at checkout or message us on WhatsApp or Telegram.",
];

const SECTIONS: GuideSection[] = [
  {
    id: "why-it-matters",
    title: "Why a Google Maps listing matters for your business",
    body: [
      "When someone searches for a service near them, Google shows the local pack: the map and the top three business listings above the regular organic results. Your Google Maps listing is what puts you in that spot.",
      "For local businesses this matters more than almost any other marketing channel. Studies show the majority of consumers use Google Maps or Google Search to find nearby businesses, and a complete profile with photos, reviews, and accurate details converts far better than a bare listing.",
      "Even if you already have a website, the Google Business Profile often gets more clicks than your homepage. It is also where your reviews live, where customers get directions, and where Google decides whether you are relevant for local searches.",
    ],
    callout: {
      label: "The bottom line",
      text: "No Google Maps listing means no local pack, no map pin, and no reviews. It is the first thing every local business should have, and it costs nothing to create.",
    },
  },
  {
    id: "what-you-need",
    title: "What you need before you start",
    body: [
      "Setup goes much faster when you gather everything first. Have these ready before you open Google Business Profile:",
    ],
    bullets: [
      "A Google account you can use long term. This is the account that will own the listing, so use one you control.",
      "Your exact business name as customers know it. Do not add keywords or taglines here; that is a policy violation.",
      "Your business address, or confirmation that you serve customers at their location and have no public storefront.",
      "A phone number and website URL if you have them. Both are optional but both help ranking and trust.",
      "Your opening hours, including holiday exceptions if you know them.",
      "At least five decent photos: your storefront or workspace, your logo, your team, and your products or services.",
      "A short business description of up to 750 characters explaining what you do and who you serve.",
    ],
  },
  {
    id: "step-by-step",
    title: "How to set up your Google Business Profile step by step",
    body: [
      "The whole process happens at business.google.com, which is now called Google Business Profile. You can do it from a computer or the mobile app.",
    ],
    bullets: [
      "Sign in to your Google account and click Manage now. Enter your business name exactly as it appears to customers.",
      "Choose your business type. Most local businesses select Local business or service business, then pick the primary category that best describes what you do. This is the single most important field for ranking, so choose carefully.",
      "Add your address if customers visit you, or choose the option for businesses that deliver or serve customers at their location if you do not have a public storefront.",
      "Enter your phone number and website. If you do not have a website yet, Google can generate a simple free site for you, though a real website always performs better.",
      "Set your service area if you travel to customers, your opening hours, and any attributes like wheelchair access, outdoor seating, or online appointments.",
      "Add up to nine secondary categories that also describe your services. More relevant categories give Google more ways to match you to searches.",
      "Write your description, upload your photos, and submit the profile for verification.",
    ],
    callout: {
      label: "Category tip",
      text: "Your primary category carries the most ranking weight. Pick the category that describes your main service, not the one with the most searches. A plumber should pick Plumber, not Home services, even if Home services gets more traffic.",
    },
  },
  {
    id: "verification",
    title: "Verification: how Google confirms your business",
    body: [
      "Google will not publish your listing until you verify that you actually control the business. The method offered depends on your business category, your region, and sometimes your history with Google.",
    ],
    bullets: [
      "Postcard verification: Google mails a code to your business address. This is the classic method and still the most common for storefronts.",
      "Phone or SMS verification: Google calls or texts a code to your business number.",
      "Email verification: available for some businesses, usually when Google already has an established relationship with your domain.",
      "Video verification: record a short video showing your storefront, signage, and proof you manage the business. This is increasingly common and often the fastest option.",
    ],
    callout: {
      label: "If verification gets rejected",
      text: "The most common rejection reason is an address mismatch: the address on your profile does not match what Google has on file or what appears on your website and invoices. Make sure your address format is identical everywhere before resubmitting.",
    },
  },
  {
    id: "common-mistakes",
    title: "Common mistakes that hurt your listing",
    body: [
      "Most Google Maps problems are self inflicted. These are the mistakes we see most often when we take over profiles for clients.",
    ],
    bullets: [
      "Keyword stuffing the business name, like Downtown Best Plumber NYC 24 Hour. Google suspends listings for this and it rarely helps anyway.",
      "Choosing a vague primary category or too many irrelevant secondary categories to chase searches you do not actually serve.",
      "Using a residential address for a service area business, or listing an address where customers cannot actually visit.",
      "Skipping photos. Profiles with ten or more real photos get meaningfully more calls, direction requests, and website clicks.",
      "Never updating hours, especially holiday hours, which generates bad reviews and wasted trips.",
      "Ignoring reviews. Responding to every review, good or bad, signals an active profile and improves your local ranking.",
      "Creating duplicate listings for the same business, which splits your reviews and confuses Google.",
    ],
  },
  {
    id: "our-service",
    title: "Or let us set it up for $10 one time",
    body: [
      "If the steps above feel like too much, our team does the entire setup for you. For $10 one time per business, we create or claim your Google Business Profile, select the right categories, add all your business details, upload and organize your photos, write your description, and stay with you through verification until the listing is live.",
      "This is a one time payment. There is no subscription, no retainer, and no upsell required. You can order securely at checkout, or message us on WhatsApp or Telegram with your business name, address, phone number, and website and we will confirm the details before starting.",
      "Most setups are completed within one to two business days, and verification itself is handled by Google so timing depends on the method they offer you. Once live, you own the profile completely and can manage it yourself or ask us for ongoing help anytime.",
    ],
    table: {
      headers: ["What you get", "DIY setup", "Our $10 setup"],
      rows: [
        ["Profile creation and claiming", "Free, about 30 minutes", "Done for you"],
        ["Category and attribute selection", "You figure it out", "Optimized for your niche"],
        ["Photos, description, and details", "You upload everything", "We prepare and upload"],
        ["Verification support", "Self guided", "We handle it with you"],
        ["Cost", "Free but time consuming", "$10 one time"],
      ],
    },
    callout: {
      label: "Ready when you are",
      text: "Order the Google Maps Setup package at checkout, or send us your business details on WhatsApp or Telegram and we will take it from there.",
    },
  },
];

const FAQS = [
  {
    q: "Is Google Maps setup really only $10?",
    a: "Yes. Our Google Maps Setup package is a flat $10 one time payment per business. It includes full Google Business Profile creation or claiming, category selection, business details, photos, description, and verification support. There are no monthly fees and no hidden charges.",
  },
  {
    q: "Do I need a physical storefront to be on Google Maps?",
    a: "No. Service area businesses like plumbers, electricians, cleaners, and consultants can list on Google Maps without showing a public address. You set a service area instead, and customers still find you in local searches and on the map.",
  },
  {
    q: "How long does verification take?",
    a: "Verification timing depends on the method Google offers. Phone and email verification can be instant, postcard verification takes five to fourteen days, and video verification is usually reviewed within a few days. We guide you through whichever method applies to your business.",
  },
  {
    q: "Can you set up Google Maps if I do not have a website?",
    a: "Yes. A website is helpful but not required. Google can generate a free basic site for your profile, and you can add your social profiles or booking links instead. Many of our clients start without a website and add one later.",
  },
  {
    q: "What information do you need from me to start?",
    a: "Just the basics: your business name, address or service area, phone number, website if you have one, opening hours, and a few photos or a logo. Send them on WhatsApp or Telegram and we handle the rest.",
  },
  {
    q: "How do I order the $10 setup?",
    a: "You can order the Google Maps Setup package directly at checkout on our services page. Prefer to chat first? Message us on WhatsApp or Telegram with your business details and we will confirm everything before you pay.",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Google Maps Setup for Your Business: Complete Step by Step Guide",
  description:
    "How to create and verify a Google Business Profile for your business, avoid common listing mistakes, and optionally order a $10 done for you setup.",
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
    { "@type": "ListItem", position: 3, name: "Google Maps Setup for Your Business", item: `${siteUrl}/guides/google-maps-setup-guide` },
  ],
};

export const revalidate = 604800;

export default function GoogleMapsSetupGuidePage() {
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
            Google Maps Setup for Your Business: The Complete Guide
          </h1>
          <p className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500">
            <span className="inline-flex items-center gap-1.5"><Clock3 className="h-4 w-4" /> 10 min read</span>
            <span className="inline-flex items-center gap-1.5"><Star className="h-4 w-4" /> Updated January 2027</span>
            <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" /> Google Maps</span>
          </p>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Every local business needs a Google Maps listing, and setting one up is easier than most people think.
            This guide walks you through creating and verifying your Google Business Profile yourself, the mistakes
            that quietly kill listings, and our $10 done for you setup if you would rather skip the work entirely.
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
            <Link href="/guides/google-maps-ranking-guide" className="card group p-5 transition hover:border-blue-200 hover:shadow-md">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-600">Local SEO</p>
              <p className="mt-2 font-bold text-slate-950 group-hover:text-blue-700">How to Rank Higher on Google Maps</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">Relevance, distance, and prominence explained with a 90 day optimization plan.</p>
            </Link>
            <Link href="/guides/google-reviews-local-seo" className="card group p-5 transition hover:border-blue-200 hover:shadow-md">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-600">Review growth</p>
              <p className="mt-2 font-bold text-slate-950 group-hover:text-blue-700">How Google Reviews Affect Local SEO</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">What Google looks at in your reviews and how to grow your profile safely.</p>
            </Link>
          </div>
        </section>

        <div className="mt-14 rounded-3xl border border-blue-100 bg-blue-50 p-8">
          <h2 className="font-display text-2xl font-bold text-slate-950">
            Want your business on Google Maps without the hassle?
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Our Google Maps Setup package is $10 one time per business. We create or claim your profile, optimize
            every field, and guide you through verification until your listing is live. Order at checkout or send us
            your business details on WhatsApp or Telegram and we will confirm everything first.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href="/services/google-maps-setup" className="btn-primary">
              View the $10 setup <ArrowRight className="h-4 w-4" />
            </Link>
            <WhatsAppButton
              message="Hi, I read your Google Maps setup guide and want the $10 done for you setup."
              label="WhatsApp us"
            />
            <a
              href="https://t.me/447424129299?text=Hi%2C%20I%20read%20your%20Google%20Maps%20setup%20guide%20and%20want%20the%20%2410%20done%20for%20you%20setup."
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
