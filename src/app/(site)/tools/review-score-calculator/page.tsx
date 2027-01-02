import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Clock3, Info, Lightbulb, MessageCircle, Sigma } from "lucide-react";
import { ReviewScoreCalculator } from "@/components/ReviewScoreCalculator";

export const metadata: Metadata = {
  title: "Review Score Calculator | Calculate Reviews Needed for Any Platform",
  description:
    "Calculate exactly how many 5 star reviews you need to reach your target rating on Google, Trustpilot, Yelp, G2, and Google Play. Instant estimates with safe growth options.",
  keywords: [
    "review score calculator",
    "trustscore calculator",
    "how many reviews needed",
    "google review calculator",
    "trustpilot score calculator",
    "review velocity planner",
    "buy google reviews",
  ],
  alternates: { canonical: "/tools/review-score-calculator" },
};

const PLATFORMS_TABLE = [
  { platform: "Trustpilot", method: "Bayesian, 7 phantom reviews", price: "Custom quote", delivery: "Steady weekly" },
  { platform: "Google", method: "Simple average with rounding", price: "From $300", delivery: "Steady weekly" },
  { platform: "G2", method: "Simple average", price: "Custom quote", delivery: "Steady weekly" },
  { platform: "Yelp", method: "Filtered average", price: "Custom quote", delivery: "Steady weekly" },
  { platform: "Google Play", method: "Simple average", price: "Custom quote", delivery: "Custom pace" },
];

const FAQS = [
  {
    q: "How does the review score calculator work?",
    a: "Enter your current rating, your total review count, and your target rating. The calculator works out how many new 5 star reviews are needed to reach that target using the platform's scoring method, then shows the safest growth option for that volume.",
  },
  {
    q: "Why does Trustpilot need more reviews than other platforms?",
    a: "Trustpilot uses a Bayesian average. It adds 7 phantom reviews at 3.5 stars to every profile, which pulls new businesses toward 3.5. That dampening means you need more real reviews to move your TrustScore than you would on a simple average platform like Google.",
  },
  {
    q: "Is the estimate exact?",
    a: "It is a solid planning estimate, not a guarantee. Real scores shift with review age, recency, rating mix, and platform filtering. Treat the number as your target volume, then spread delivery over several weeks for the safest result.",
  },
  {
    q: "What if I need reviews delivered by a deadline?",
    a: "Message us on WhatsApp or Telegram with your target and timeline. We can shape the delivery pace to fit your schedule, though spreading reviews over at least 7 days is always recommended for account safety.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Review Score Calculator",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description:
        "Calculate how many 5 star reviews you need to reach a target rating on Google, Trustpilot, Yelp, G2, and Google Play.",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "/" },
        { "@type": "ListItem", position: 2, name: "Tools", item: "/tools" },
        { "@type": "ListItem", position: 3, name: "Review Score Calculator", item: "/tools/review-score-calculator" },
      ],
    },
  ],
};

export default function ReviewScoreCalculatorPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="bg-slate-950 py-16 text-white">
        <div className="container-x">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-300">Free tool</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Review Score Calculator
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300">
            Calculate exactly how many 5 star reviews you need to reach your target rating. Get instant estimates for
            Google, Trustpilot, Yelp, G2, and Google Play, with safe growth options and delivery pace included.
          </p>
        </div>
      </section>

      {/* Calculator */}
      <section className="container-x -mt-8 pb-8">
        <ReviewScoreCalculator />
      </section>

      {/* How the math works */}
      <section className="container-x py-16">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">The math behind your score</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-slate-950 sm:text-4xl">
            Understanding the formulas platforms use.
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            Most platforms average your star ratings in slightly different ways. Knowing which formula a platform uses
            helps you plan how many reviews you actually need.
          </p>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="card p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <Sigma className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-950">Simple average</h3>
                <p className="text-sm text-slate-500">Google, Yelp, G2, Google Play</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              These platforms add up all star points and divide by the total number of reviews. To solve for the new
              5 star reviews needed (x):
            </p>
            <div className="mt-4 rounded-xl bg-slate-50 p-4 font-mono text-sm text-slate-800">
              x = n × (T − R) / (5 − T)
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              Where n is your current review count, R is your current rating, and T is your target. Example: 4.6 stars
              from 100 reviews targeting 4.8 needs about 100 new 5 star reviews.
            </p>
          </div>
          <div className="card p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <Info className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-950">Bayesian average</h3>
                <p className="text-sm text-slate-500">Trustpilot</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              Trustpilot adds 7 phantom reviews at 3.5 stars to every profile so new businesses start near 3.5 instead
              of 0. The formula is:
            </p>
            <div className="mt-4 rounded-xl bg-slate-50 p-4 font-mono text-sm text-slate-800">
              TS = (n × R + 7 × 3.5) / (n + 7)
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              Your first 5 star review only lifts a 10 review profile to about 3.7, not 5.0. Trustpilot therefore needs
              more reviews than other platforms to reach the same target.
            </p>
          </div>
        </div>

        {/* Comparison table */}
        <div className="mt-16">
          <h2 className="font-display text-2xl font-bold text-slate-950 sm:text-3xl">Platform comparison</h2>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-[0.12em] text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-bold">Platform</th>
                  <th className="px-5 py-3 font-bold">Scoring method</th>
                  <th className="px-5 py-3 font-bold">Growth option</th>
                  <th className="px-5 py-3 font-bold">Delivery</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {PLATFORMS_TABLE.map((row) => (
                  <tr key={row.platform} className="hover:bg-slate-50">
                    <td className="px-5 py-3 font-semibold text-slate-950">{row.platform}</td>
                    <td className="px-5 py-3">{row.method}</td>
                    <td className="px-5 py-3 font-semibold text-blue-600">{row.price}</td>
                    <td className="px-5 py-3">{row.delivery}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 flex items-start gap-2 text-xs leading-5 text-slate-500">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
            Google rounds displayed ratings to the nearest tenth. Yelp filters reviews algorithmically, so not all
            reviews count toward the displayed score. Trustpilot&apos;s Bayesian model means new businesses need more
            reviews to move their score.
          </p>
        </div>
      </section>

      {/* Tips */}
      <section className="bg-slate-50 py-16">
        <div className="container-x">
          <div className="mx-auto max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Tips for improving your rating</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-slate-950">Small habits that compound.</h2>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Clock3, title: "Drip feed delivery", text: "Add reviews gradually over 7 to 14 days so growth looks natural and avoids platform flags." },
              { icon: CheckCircle2, title: "Quality over quantity", text: "Detailed, authentic reviews beat generic 5 star posts every time." },
              { icon: MessageCircle, title: "Respond to reviews", text: "Reply to positive and negative reviews to show customers you value feedback." },
              { icon: Sigma, title: "Monitor your score", text: "Recheck your numbers monthly and plan the next batch before you fall behind competitors." },
              { icon: ArrowRight, title: "Diversify platforms", text: "Build trust across Google, Trustpilot, and G2 for maximum impact on buyers." },
              { icon: Lightbulb, title: "Target 4.5 to 4.6", text: "The sweet spot is an excellent rating that does not look artificially perfect." },
            ].map((tip) => (
              <div key={tip.title} className="card p-5">
                <tip.icon className="h-5 w-5 text-blue-600" />
                <h3 className="mt-3 text-sm font-bold text-slate-950">{tip.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-600">{tip.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-x py-16">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">FAQ</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-slate-950 sm:text-4xl">
              Common questions about the calculator.
            </h2>
          </div>
          <div className="mt-10 space-y-4">
            {FAQS.map((faq) => (
              <details key={faq.q} className="card group p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold text-slate-950">
                  {faq.q}
                  <span className="text-blue-600 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-7 text-slate-600">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-x pb-20">
        <div className="relative overflow-hidden rounded-3xl bg-slate-950 px-8 py-14 text-center text-white">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.3),transparent_50%)]" />
          <div className="relative">
            <h2 className="font-display text-3xl font-bold">Ready to hit your target rating?</h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-300">
              Pick a package and we will help you collect real customer reviews at a natural pace. For Google review
              growth, fixed systems start at $300, with a $10 Maps setup if you want to start small.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/google-reviews" className="btn-primary">
                Google review growth <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/services" className="btn-secondary !bg-white/10 !text-white !border-white/20 hover:!bg-white/15">
                All services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

