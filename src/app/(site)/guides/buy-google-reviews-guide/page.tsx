import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Clock3,
  MessageCircle,
  Search,
  Send,
  ShieldCheck,
  Star,
  TrendingUp,
} from "lucide-react";

export const metadata: Metadata = {
  title: "How to Buy Google Reviews Safely: A Complete 2026 Guide",
  description:
    "A researched guide to buying Google reviews the safe way: what Google allows, fake review risks, review velocity, verified accounts, honest pricing from $9 per review, and how to grow your profile without getting penalized.",
  keywords: [
    "buy google reviews",
    "google reviews pricing",
    "how to buy google reviews safely",
    "google review packages",
    "fake google reviews risk",
    "review velocity",
    "google business profile reviews",
    "buy google reviews guide",
    "verified google reviews",
  ],
  alternates: { canonical: "/guides/buy-google-reviews-guide" },
  openGraph: {
    title: "How to Buy Google Reviews Safely: Complete 2026 Guide",
    description:
      "What Google allows, the risks of fake reviews, why pacing matters, verified account quality, and honest pricing for review growth packages.",
    type: "article",
    url: "/guides/buy-google-reviews-guide",
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Buy Google Reviews Safely",
    description:
      "The honest guide to Google review growth: rules, risks, velocity, verified accounts, and transparent pricing.",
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
  "Google's rules prohibit fake and incentivized reviews. The safe path is compliant review growth: real verified accounts, detailed varied content, and gradual delivery that looks natural.",
  "Review velocity matters more than volume. A steady trickle of reviews over weeks looks organic; a sudden burst of dozens in days triggers spam detection and can get reviews removed.",
  "Cheap review services sell bot accounts with identical wording. Those reviews get filtered or your profile gets flagged. Quality and pacing protect your investment.",
  "Our Google review packages start at $12 per review with gradual delivery over 7 to 14 days, verified accounts, and 24/7 support. Volume pricing drops to $9 per review on larger packages.",
];

const SECTIONS: GuideSection[] = [
  {
    id: "google-rules",
    title: "What Google actually allows and prohibits",
    body: [
      "Google's review policies are clear about what is not allowed: fake reviews written by people who never used your business, reviews from employees or owners, incentivized reviews where the reviewer was paid or given something for posting, and review gating that only asks happy customers for reviews while filtering out unhappy ones.",
      "What is allowed: asking customers for honest reviews, making the process easy with direct links and QR codes, responding to reviews professionally, and using legitimate reputation management services that connect you with real reviewers writing genuine feedback about real experiences.",
      "The gray area is where most businesses operate and where most problems start. Review marketplaces that sell reviews from real accounts at scale sit in a contested space: Google tolerates them until patterns suggest manipulation, then removes reviews or flags profiles. The businesses that stay safe are the ones whose review profiles look indistinguishable from organic growth.",
    ],
    callout: {
      label: "The compliance reality",
      text: "No service can guarantee Google will never remove a review. What separates safe providers is how they deliver: verified real accounts, unique detailed text, photo attachments where appropriate, and pacing that mimics natural review flow.",
    },
  },
  {
    id: "fake-review-risks",
    title: "Why cheap fake reviews destroy profiles",
    body: [
      "The $5-per-hundred-reviews offers you see online are selling bot accounts. These accounts have no history, no profile photo, no other reviews, and they post identical or near identical text. Google's spam detection is specifically trained to find these patterns, and the consequences escalate.",
    ],
    bullets: [
      "Individual reviews get filtered silently: they appear briefly then disappear, taking your money with them",
      "Review bursts trigger spam flags: 30 reviews in two days on a profile that averaged one per month is an obvious anomaly",
      "Profiles get review gating penalties or outright review removal for policy violations",
      "In severe cases, Google suspends the Business Profile entirely, taking your maps listing, reviews, and local rankings with it",
      "Fake reviews also destroy conversion: customers who notice generic identical reviews trust your business less, not more",
    ],
  },
  {
    id: "what-good-reviews-look-like",
    title: "What high quality reviews actually look like",
    body: [
      "Real reviews share recognizable patterns that fake ones cannot replicate at scale. Learning them helps you evaluate any provider, including us.",
    ],
    bullets: [
      "Varied star ratings: a profile that is 100% five stars looks manufactured. Real businesses get occasional four and three star reviews, and responding to them well builds more trust than a perfect score.",
      "Specific content: real reviewers mention what they bought, which service they used, the staff member's name, or details of their visit. Generic praise like \"great service, highly recommend\" repeated across reviews is a spam signal.",
      "Diverse accounts: reviewers with profile history, profile photos, and reviews across multiple businesses look real. Fresh accounts created solely to post your review look fake.",
      "Photos and videos: reviews with images carry more weight and look more credible. They also demonstrate the reviewer actually visited.",
      "Natural pacing: reviews arrive steadily over weeks and months, tracking your actual business activity, not in suspicious clusters.",
    ],
  },
  {
    id: "velocity",
    title: "Review velocity: the pacing that keeps you safe",
    body: [
      "Velocity is the rate at which reviews arrive over time. It is the single most important safety factor in any review growth campaign, more important than the total count.",
      "Think of it this way: a business doing 20 jobs a week naturally earns maybe 2 to 4 reviews per week. A campaign that delivers 25 reviews in 7 days on top of that is plausible. A campaign that delivers 100 reviews in 7 days is not, no matter how good the reviews are.",
      "This is why delivery timelines matter. Our packages spread delivery over 7 to 14 days minimum, and we recommend longer windows for larger volumes. Slower delivery costs nothing extra in outcomes and dramatically reduces the risk of spam detection.",
    ],
    table: {
      headers: ["Weekly review volume", "Risk level", "Recommended delivery window"],
      rows: [
        ["1 to 5 reviews", "Low, looks organic", "Any pace works"],
        ["5 to 15 reviews", "Moderate, needs pacing", "Spread over 7 to 14 days"],
        ["15 to 30 reviews", "High if rushed", "Spread over 14 to 21 days"],
        ["30+ reviews", "Very high if rushed", "Spread over 21+ days, consider monthly drip"],
      ],
    },
  },
  {
    id: "organic-plus-managed",
    title: "The safest strategy: organic collection plus managed growth",
    body: [
      "The most resilient review profiles combine two sources: organic reviews you collect yourself from real customers, and managed growth that fills the gap at a controlled pace. Neither alone is optimal.",
      "Organic collection should be systematized, not occasional. Send every customer a direct Google review link after purchase or service completion. Display a QR code at your counter or on receipts. Respond to every review within 24 hours, good or bad, because Google rewards active profile management.",
      "Managed growth handles what organic cannot: the initial momentum for new profiles, the acceleration during competitive periods, and the recovery after a slow stretch. Used correctly, it is indistinguishable from organic to Google's systems because the delivery is gradual, the accounts are verified, and the content is varied and specific.",
    ],
  },
  {
    id: "our-pricing",
    title: "Our Google review packages and pricing",
    body: [
      "All packages include verified Google accounts, varied detailed review text, gradual delivery over 7 to 14 days, and 24/7 support. Pricing is one time.",
    ],
    bullets: [
      "25 Google Reviews: $300 total ($12 per review), delivered over 7 to 14 days",
      "50 Google Reviews: $600 total ($12 per review), delivered over 7 to 14 days with priority support",
      "100 Google Reviews: $1,000 total ($10 per review), delivered over 7 to 14 days with priority support",
      "150 Google Reviews: $1,350 total ($9 per review), delivered over 7 to 14 days with a dedicated account manager",
      "Performance pricing: $12 per unique verified review ongoing, with volume discounts negotiable for larger campaigns",
    ],
    callout: {
      label: "How to order safely",
      text: "Start with the smallest package that fits your goals, typically 25 reviews. Watch how delivery pacing looks on your profile, then scale up. We will always advise on the safest delivery window for your specific profile rather than pushing the fastest option.",
    },
  },
];

const FAQS = [
  {
    q: "Is it legal to buy Google reviews?",
    a: "Buying reviews violates Google's terms of service, not criminal law. The practical risk is platform enforcement: reviews removed, profile flags, or suspension for manipulation patterns. Services that deliver compliant, gradual, high quality growth minimize this risk but no provider can guarantee zero removals.",
  },
  {
    q: "Will Google delete reviews I buy?",
    a: "Low quality bot reviews get deleted frequently. High quality reviews from verified real accounts with varied detailed text, delivered gradually, have much higher retention rates. Pacing is the biggest factor in whether reviews survive Google's spam detection.",
  },
  {
    q: "How many Google reviews should I buy?",
    a: "Match the volume to your actual business activity. A business doing 50 jobs a month can support 10 to 20 new reviews monthly. Buying 200 reviews for a business with 10 monthly customers creates an impossible pattern. We help you pick a realistic number.",
  },
  {
    q: "How fast should Google reviews be delivered?",
    a: "Never faster than your real customer flow would produce. Our standard delivery is 7 to 14 days minimum, and we recommend longer windows for volumes above 50 reviews. Slow and steady protects your profile.",
  },
  {
    q: "How much do Google reviews cost?",
    a: "Our packages range from $12 per review on small orders down to $9 per review on the 150 review package. Ongoing performance pricing starts at $12 per unique verified review with volume discounts available.",
  },
  {
    q: "Can I mix bought reviews with organic ones?",
    a: "Yes, and you should. The safest profiles combine reviews you collect from real customers with managed growth. The key is pacing both sources so the combined flow looks natural and consistent over time.",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "How to Buy Google Reviews Safely: A Complete 2026 Guide",
  description:
    "What Google allows, fake review risks, review velocity, verified accounts, honest pricing from $9 per review, and safe review growth strategies.",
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

export default function BuyGoogleReviewsGuidePage() {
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

      <div className="mx-auto max-w-3xl">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-slate-500">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <span>/</span>
          <Link href="/guides" className="hover:text-blue-600">Guides</Link>
          <span>/</span>
          <span className="font-semibold text-slate-800">Google Reviews</span>
        </nav>

        <header className="mt-8">
          <span className="badge badge-blue">Google Reviews Guide</span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            How to Buy Google Reviews Safely: The Complete 2026 Guide
          </h1>
          <p className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500">
            <span className="inline-flex items-center gap-1.5"><Clock3 className="h-4 w-4" /> 12 min read</span>
            <span className="inline-flex items-center gap-1.5"><Star className="h-4 w-4" /> Updated December 2026</span>
            <span className="inline-flex items-center gap-1.5"><Search className="h-4 w-4" /> Review Growth</span>
          </p>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Buying Google reviews is a real market with real risks. Cheap bot reviews get deleted and can get your
            profile flagged. Done correctly, review growth is one of the highest ROI investments a local business can
            make. This guide covers what Google allows, why pacing matters more than volume, what quality reviews look
            like, and our transparent pricing so you can grow safely.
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
                    <BarChart3 className="h-4 w-4" />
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

        <div className="mt-14 rounded-3xl border border-blue-100 bg-blue-50 p-8">
          <h2 className="font-display text-2xl font-bold text-slate-950">
            Ready to grow your Google reviews safely?
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Packages start at 25 reviews for $300 with gradual delivery over 7 to 14 days, verified accounts, and 24/7
            support. Message us on WhatsApp or Telegram with your Google Business Profile link and we will recommend
            the right package and delivery pace for your business.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href="/google-reviews" className="btn-primary">
              View Google review packages <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="https://wa.me/447424129299?text=Hi%2C%20I%20read%20your%20Google%20reviews%20guide%20and%20want%20a%20free%20profile%20assessment."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp us
            </a>
            <a
              href="https://t.me/447424129299?text=Hi%2C%20I%20read%20your%20Google%20reviews%20guide%20and%20want%20a%20free%20profile%20assessment."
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
