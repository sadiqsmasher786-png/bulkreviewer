import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Clock3, MessageCircle, Star, TrendingUp } from "lucide-react";

export const metadata: Metadata = {
  title: "How Google Reviews Affect Local SEO Rankings | Complete Guide",
  description:
    "Learn how Google reviews influence local pack rankings, what Google looks for in review quality and velocity, and how to grow your Google Business Profile safely. Includes a practical review growth plan.",
  keywords: [
    "google reviews local seo",
    "how google reviews affect rankings",
    "google business profile optimization",
    "local pack ranking factors",
    "review velocity",
    "buy google reviews guide",
    "google maps ranking",
  ],
  alternates: { canonical: "/guides/google-reviews-local-seo" },
};

const SECTIONS = [
  {
    id: "why-reviews-matter",
    title: "Why Google reviews matter for local SEO",
    body: [
      "When someone searches for a service near them, Google shows the local pack: the map and the three business listings at the top of the results. Reviews are one of the strongest signals Google uses to decide who appears there and in what order.",
      "Studies consistently show that review count, average rating, and how recently reviews were posted all influence local rankings. But reviews do more than help you rank. They shape what happens after someone finds you. Over 90% of consumers read online reviews before visiting a business, and a strong rating directly lifts click through rates in search results.",
    ],
  },
  {
    id: "what-google-looks-at",
    title: "What Google actually looks at",
    body: [
      "Google does not publish an exact formula, but the pattern across millions of listings is clear. Four things matter most.",
    ],
    bullets: [
      "Quantity. More reviews generally mean more trust signals and more keyword coverage. A business with 40 reviews usually outranks a similar business with 4.",
      "Quality. Detailed reviews that mention your services, products, or location give Google more context about what you do and who you serve.",
      "Recency. Fresh reviews carry more weight than old ones. A profile that earned 10 reviews last month looks healthier than one that earned 10 reviews two years ago.",
      "Diversity. Reviews from different people, with different writing styles, photos, and star patterns, look more natural than a wall of identical five star posts.",
    ],
  },
  {
    id: "velocity",
    title: "Review velocity: why pacing matters",
    body: [
      "Velocity is how fast reviews arrive over time. A steady trickle of reviews every week looks natural because real businesses earn them gradually as customers visit. A sudden burst of 30 reviews in two days looks suspicious, even if every review is genuine.",
      "This is why pacing is the most important part of any review growth campaign. Spreading delivery over several weeks protects your profile and gives Google a consistent stream of fresh signals instead of one obvious spike.",
    ],
  },
  {
    id: "ranking-factors",
    title: "How reviews connect to the other local ranking factors",
    body: [
      "Reviews do not work in isolation. They amplify the rest of your local SEO. A complete local SEO foundation includes:",
    ],
    bullets: [
      "A fully completed Google Business Profile with accurate categories, hours, photos, and services.",
      "Consistent business name, address, and phone number across the web.",
      "Relevant keywords in your profile description and on your website.",
      "Regular posts and responses to reviews, which show Google your profile is active.",
      "A website that loads fast and works well on mobile, since most local searches happen on phones.",
    ],
  },
  {
    id: "safe-growth",
    title: "How to grow reviews safely",
    body: [
      "The safest approach combines organic collection with managed growth. Ask every happy customer for a review using a direct link or QR code. Respond to every review, good or bad. Then use a managed service to fill the gap, delivered gradually so the pattern looks natural.",
      "Whatever route you choose, avoid the shortcuts that get profiles filtered: buying reviews in bulk overnight, using the same wording repeatedly, or posting from accounts with no history. Slow and steady always wins.",
    ],
  },
  {
    id: "action-plan",
    title: "A simple 90 day review growth plan",
    body: [
      "If your profile is new or thin on reviews, here is a realistic plan that most local businesses can follow.",
    ],
    bullets: [
      "Week 1 to 2: claim and fully optimize your Google Business Profile. Add categories, photos, services, and a link to your website.",
      "Week 2 to 4: set up a review request flow. Send a direct review link after every job, purchase, or appointment.",
      "Month 2: start a steady review campaign targeting your goal rating and volume, delivered over weeks rather than days.",
      "Month 3: respond to every review, post weekly updates on your profile, and track your local pack position for your main keywords.",
    ],
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "How Google Reviews Affect Local SEO Rankings",
  description:
    "A practical guide to how Google reviews influence local pack rankings and how to grow your Google Business Profile safely.",
  author: { "@type": "Organization", name: "BulkReviewer" },
  publisher: { "@type": "Organization", name: "BulkReviewer" },
};

export default function GoogleReviewsGuidePage() {
  return (
    <div className="container-x py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <div className="mx-auto max-w-3xl">
        <nav className="flex items-center gap-2 text-sm text-slate-500">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <span>/</span>
          <Link href="/guides" className="hover:text-blue-600">Guides</Link>
          <span>/</span>
          <span className="font-semibold text-slate-800">Local SEO</span>
        </nav>

        <div className="mt-8">
          <span className="badge badge-blue">Local SEO guide</span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            How Google Reviews Affect Local SEO Rankings
          </h1>
          <p className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500">
            <span className="inline-flex items-center gap-1.5"><Clock3 className="h-4 w-4" /> 8 min read</span>
            <span className="inline-flex items-center gap-1.5"><Star className="h-4 w-4" /> Updated December 2026</span>
            <span className="inline-flex items-center gap-1.5"><TrendingUp className="h-4 w-4" /> Local SEO</span>
          </p>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            If you run a local business, your Google reviews are doing more work than you might think. They influence
            whether you show up in the local pack, how often people click your listing, and whether they call you or
            your competitor. This guide explains what Google looks at and how to grow reviews the right way.
          </p>
        </div>

        <div className="mt-12 space-y-12">
          {SECTIONS.map((section, i) => (
            <section key={section.id} id={section.id} className="scroll-mt-24">
              <h2 className="font-display text-2xl font-bold text-slate-950 sm:text-3xl">
                {i + 1}. {section.title}
              </h2>
              {section.body.map((p) => (
                <p key={p.slice(0, 40)} className="mt-4 text-base leading-8 text-slate-600">{p}</p>
              ))}
              {section.bullets ? (
                <ul className="mt-5 space-y-3">
                  {section.bullets.map((b) => (
                    <li key={b.slice(0, 40)} className="flex items-start gap-3 text-base leading-7 text-slate-600">
                      <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald-600" />
                      {b}
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>

        <div className="mt-14 rounded-3xl border border-blue-100 bg-blue-50 p-8">
          <h2 className="font-display text-2xl font-bold text-slate-950">Want to skip the wait?</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Our Google review packages start at $12 per review with gradual delivery over 7 to 14 days, so your profile
            grows at a natural pace. Every order includes verified accounts and 24/7 support.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href="/google-reviews" className="btn-primary">
              View Google review packages <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="https://wa.me/447424129299?text=Hi%2C%20I%20read%20your%20local%20SEO%20guide%20and%20want%20to%20talk%20about%20reviews."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
