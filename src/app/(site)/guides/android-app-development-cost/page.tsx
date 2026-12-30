import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Clock3,
  MessageCircle,
  Send,
  ShieldCheck,
  Smartphone,
  TrendingUp,
} from "lucide-react";

export const metadata: Metadata = {
  title: "How Much Does Android App Development Cost? Full 2026 Price Breakdown",
  description:
    "A researched guide to Android app development costs: what drives pricing, realistic price ranges, our $1,500 app package and $8,000 custom builds, timelines, hidden costs, and how to budget correctly.",
  keywords: [
    "android app development cost",
    "how much does an app cost",
    "app development pricing",
    "android app developer cost",
    "mobile app development budget",
    "app development timeline",
    "custom app development price",
    "app development packages",
  ],
  alternates: { canonical: "/guides/android-app-development-cost" },
  openGraph: {
    title: "How Much Does Android App Development Cost? Full Price Breakdown",
    description:
      "What actually drives app development pricing, realistic cost ranges, our transparent packages from $1,500, and how to budget without surprises.",
    type: "article",
    url: "/guides/android-app-development-cost",
  },
  twitter: {
    card: "summary_large_image",
    title: "Android App Development Cost Guide",
    description:
      "The complete breakdown of what apps cost, why prices vary so much, and how to get a fair quote.",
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
  "App development cost is driven by features, complexity, and integrations, not by the platform. A simple app with accounts and a dashboard costs a fraction of a marketplace or fintech app.",
  "Most app quotes hide ongoing costs: store fees, backend hosting, maintenance, and updates. Budget for year two before you sign anything.",
  "Our entry point is $1,500 for a complete Android and iOS app with backend and store submission support; complex custom business apps start at $8,000.",
  "The cheapest quote is rarely the cheapest project. Apps built without testing, documentation, or support plans usually cost more within a year.",
];

const SECTIONS: GuideSection[] = [
  {
    id: "cost-drivers",
    title: "What actually drives app development cost",
    body: [
      "App pricing confuses everyone because quotes vary wildly for seemingly similar projects. The reason is that an app is not a single product, it is a bundle of features, and each feature adds design, engineering, testing, and maintenance work. Understanding the drivers lets you control the price instead of guessing.",
      "The biggest cost driver is feature complexity. A simple informational app with a few screens costs a fraction of an app with user accounts, payments, real time chat, or third party integrations. Each integration, whether it is Stripe, WhatsApp, a CRM, or a maps API, adds authentication, error handling, and testing work.",
      "Platform choice matters too. A single platform Android only app costs less than a dual platform build. Cross platform frameworks like React Native or Flutter reduce cost for apps that need both stores, while truly native apps cost more but perform better for demanding use cases.",
    ],
    table: {
      headers: ["App type", "Typical scope", "Our starting price"],
      rows: [
        ["Simple business app", "Info screens, contact form, basic content", "$1,500 package"],
        ["App with accounts", "Login, dashboard, user data, admin panel", "$1,500 to $4,500 depending on features"],
        ["Marketplace or booking app", "Two sided users, payments, notifications, scheduling", "$8,000+ custom"],
        ["Fintech or health app", "Regulated data, security audits, compliance", "Custom quote, scoped carefully"],
      ],
    },
  },
  {
    id: "hidden-costs",
    title: "The costs nobody mentions until after launch",
    body: [
      "The sticker price of an app is only the beginning. Several ongoing costs catch first time founders off guard, and budgeting for them upfront prevents nasty surprises.",
    ],
    bullets: [
      "App store fees: Google Play charges a one time $25 developer registration. Apple charges $99 per year. These are small but mandatory.",
      "Backend and hosting: any app with accounts, data, or real time features needs a server. Managed backend services run $0 to $50 per month to start, scaling with usage.",
      "Third party services: payment processing takes 2.9% plus fees per transaction. SMS, email, maps, and analytics APIs each have their own costs.",
      "Maintenance and updates: operating systems change, APIs deprecate, and bugs appear. Budget roughly 15 to 20 percent of the original build cost per year for maintenance.",
      "QA and testing: professional testing before each release prevents the crashes and bad reviews that kill apps. Our Release QA starts at $20 for a focused check.",
    ],
  },
  {
    id: "price-ranges",
    title: "Realistic price ranges in 2026",
    body: [
      "Here is what apps actually cost across the market, so you can sanity check any quote you receive.",
    ],
    bullets: [
      "DIY builders (Flutterflow, Adalo, no code): $0 to $100 per month, but you trade money for time and flexibility. Fine for validating an idea, limiting for real businesses.",
      "Freelance developers: $2,000 to $15,000 for simple apps, $15,000 to $50,000 for complex ones. Quality varies enormously and support often disappears after launch.",
      "Agencies: $10,000 to $100,000+ depending on scope. You pay for process, documentation, and accountability.",
      "Our packages: $1,500 for a complete Android and iOS app with backend and store submission, $4,500 for web applications, custom business apps from $8,000, and $600 for dedicated store launch support.",
    ],
    callout: {
      label: "Why our pricing works",
      text: "We keep base packages focused and fixed price so you know exactly what you are paying. Custom work is quoted after a proper discovery conversation, never guessed. That is how we deliver agency grade results at prices small businesses can actually afford.",
    },
  },
  {
    id: "timeline",
    title: "How long app development actually takes",
    body: [
      "Timelines correlate with scope, but most founders underestimate the non coding parts: design iteration, store review, and fixing the inevitable bugs that only appear on real devices.",
      "A simple app typically takes 4 to 8 weeks from kickoff to store approval. Apps with accounts, payments, or complex features take 3 to 6 months. The Play Store review alone can take a few days to a couple of weeks, longer for new developer accounts that must complete a closed testing period first.",
      "The biggest timeline killer is unclear requirements. Apps where the scope changes weekly take twice as long as apps where the feature list is locked before development starts. Our process begins with a scope conversation precisely to prevent this.",
    ],
  },
  {
    id: "choosing-developer",
    title: "How to choose a developer without getting burned",
    body: [
      "The developer you pick matters more than the price. These are the questions that separate professionals from hobbyists.",
    ],
    bullets: [
      "Ask for a written scope: features, screens, timeline, and price in one document. Vague answers mean vague billing later.",
      "Ask who owns the code: you should own everything, including the repository, accounts, and store listings.",
      "Ask about testing: a developer who does not mention QA is planning to let your users find the bugs.",
      "Ask about post launch support: what happens when something breaks in month three?",
      "Check their store record: real apps on Google Play or the App Store prove they have shipped before.",
      "Get a fixed price for the agreed scope, with change requests priced separately and honestly.",
    ],
  },
  {
    id: "our-services",
    title: "Our app development and testing services",
    body: [
      "We handle the full lifecycle: build, test, submit, and support. Here is the complete pricing picture.",
    ],
    bullets: [
      "Mobile App package: $1,500 one time, delivered in about 45 business days. Android and iOS app with native or cross platform build, backend and API, app store submission support, and 45 days post launch support.",
      "Web Application package: $1,500 one time, delivered in about 30 business days. Custom web app with responsive UI, accounts, dashboard, deployment support, and 30 days post launch support.",
      "Custom Business App: from $8,000, custom timeline. Full discovery and architecture, multi module build, integrations and automations, team training, and a dedicated project manager.",
      "App Launch Pack: $600 one time in 10 business days. Store listing checklist, policy review, test report, and submission support for Play Store approval.",
      "Release QA: $20 entry point for a focused smoke test suite, crash and bug report, device compatibility notes, and a release recommendation.",
    ],
  },
];

const FAQS = [
  {
    q: "How much does a simple Android app cost?",
    a: "Our Mobile App package is $1,500 one time and covers Android and iOS with backend and store submission support. Simple single platform apps elsewhere typically run $2,000 to $15,000 depending on features and developer.",
  },
  {
    q: "Are there ongoing costs after the app launches?",
    a: "Yes. Expect store fees ($25 once for Google Play, $99 per year for Apple), backend hosting from $0 to $50 per month, third party API costs, and roughly 15 to 20 percent of build cost per year for maintenance and updates.",
  },
  {
    q: "How long does it take to build an app?",
    a: "Simple apps take 4 to 8 weeks including store review. Apps with accounts, payments, or complex features take 3 to 6 months. Our Mobile App package delivers in about 45 business days.",
  },
  {
    q: "Should I build for Android only or both platforms?",
    a: "If budget is tight, start with the platform your customers use most, usually Android for global reach. Cross platform builds cover both stores for a moderate premium and our $1,500 package includes both.",
  },
  {
    q: "What is included in your $1,500 app package?",
    a: "Android and iOS app build, backend and API, app store submission support, and 45 days of post launch support. Complex apps with custom features are quoted separately starting at $8,000.",
  },
  {
    q: "Do you test the app before launch?",
    a: "Yes. Professional QA is part of our process, and standalone Release QA is available from $20 for focused pre launch checks. We test on real devices across manufacturers and Android versions.",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "How Much Does Android App Development Cost? Full 2026 Price Breakdown",
  description:
    "What drives app development pricing, realistic cost ranges, hidden ongoing costs, timelines, and transparent packages from $1,500.",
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

export default function AndroidAppDevelopmentCostPage() {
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
          <span className="font-semibold text-slate-800">App Development</span>
        </nav>

        <header className="mt-8">
          <span className="badge badge-blue">App Development Guide</span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            How Much Does Android App Development Cost? The Complete Price Breakdown
          </h1>
          <p className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500">
            <span className="inline-flex items-center gap-1.5"><Clock3 className="h-4 w-4" /> 14 min read</span>
            <span className="inline-flex items-center gap-1.5"><Smartphone className="h-4 w-4" /> Updated December 2026</span>
            <span className="inline-flex items-center gap-1.5"><TrendingUp className="h-4 w-4" /> Development</span>
          </p>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            App development quotes range from a few hundred dollars to six figures, and most founders have no idea what
            is fair. This guide breaks down exactly what drives the price, the hidden costs that appear after launch,
            realistic timelines, and our transparent packages so you can budget with confidence instead of guesswork.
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
            Ready to build your app?
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Our Mobile App package is $1,500 with Android, iOS, backend, and store submission included. Custom business
            apps start at $8,000. Send us your idea on WhatsApp or Telegram and we will send a scoped quote within one
            business day.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href="/services" className="btn-primary">
              View app development services <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="https://wa.me/447424129299?text=Hi%2C%20I%20read%20your%20app%20development%20cost%20guide%20and%20want%20a%20quote."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp us
            </a>
            <a
              href="https://t.me/447424129299?text=Hi%2C%20I%20read%20your%20app%20development%20cost%20guide%20and%20want%20a%20quote."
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
