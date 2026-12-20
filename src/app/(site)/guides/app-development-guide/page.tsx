import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Clock3, Lightbulb, MessageCircle, Star, TrendingUp } from "lucide-react";

export const metadata: Metadata = {
  title: "App Development Guide | Costs, Types, Process and What to Expect",
  description:
    "A practical guide to app development: web apps vs mobile apps vs custom software, what drives cost, how the build process works, and how to pick a developer you can trust.",
  keywords: [
    "app development guide",
    "how much does app development cost",
    "web app vs mobile app",
    "custom software development",
    "hire app developer",
    "app development process",
  ],
  alternates: { canonical: "/guides/app-development-guide" },
};

const SECTIONS = [
  {
    id: "types",
    title: "The three types of apps most businesses need",
    body: [
      "Before you talk to any developer, decide which type of app you actually need. Most projects fall into one of three buckets.",
    ],
    bullets: [
      "Web applications run in the browser and work on any device. They are the fastest and cheapest way to get software, since there is nothing to install and no app store approval. Think dashboards, portals, booking systems, and admin panels.",
      "Mobile apps live on phones through the App Store or Google Play. They are best when your users need offline access, camera, GPS, push notifications, or a native feel. They cost more because you are building for two platforms.",
      "Custom business software covers everything else: POS systems, inventory tools, automation, integrations between your existing tools. This is scoped around your workflow, not a template.",
    ],
  },
  {
    id: "cost",
    title: "What actually drives the price",
    body: [
      "App pricing is not random. Five things move the number more than anything else.",
    ],
    bullets: [
      "Scope. Every screen, role, and integration adds work. A login page plus a dashboard is a different project from a full marketplace.",
      "Platform. One web app is simpler than the same app on Android and iOS. Cross platform frameworks reduce this gap but add some trade offs.",
      "Design. A clean template based UI is fast. Custom branding, animations, and a unique experience take more design time.",
      "Integrations. Payments, SMS, email, CRMs, accounting tools, and third party APIs each need setup, testing, and maintenance.",
      "Support. Post launch fixes and updates are part of the real cost. A cheap build with no support plan usually costs more within a year.",
    ],
  },
  {
    id: "process",
    title: "How a professional build works",
    body: [
      "A serious developer does not start coding on day one. Expect a process like this.",
    ],
    bullets: [
      "Discovery. You share your goals and workflow, and the developer maps out features, users, and technical approach.",
      "Proposal. You get a fixed scope, timeline, and price. If a quote arrives without these, keep looking.",
      "Design. Wireframes and a visual design come before development so you approve the look early.",
      "Build. Work happens in stages with previews you can click through, not a surprise reveal at the end.",
      "Launch and support. Deployment, handover, training, and a support window so issues get fixed fast.",
    ],
  },
  {
    id: "redflags",
    title: "Red flags when choosing a developer",
    body: [
      "A few warning signs show up in almost every bad outsourcing story.",
    ],
    bullets: [
      "Quotes with no scope or timeline attached.",
      "Full payment demanded upfront with no milestones.",
      "No examples of past work they can walk you through.",
      "Vague answers about who owns the code and accounts when the project ends.",
      "Prices far below market rate, which almost always means corners get cut later.",
    ],
  },
  {
    id: "ourprocess",
    title: "How we handle app projects",
    body: [
      "Every app project with us starts with a conversation, not a form. Tell us what you are trying to build, who will use it, and what deadline you are working with. We reply with honest advice on the right approach, a realistic price, and a timeline you can plan around.",
      "We keep communication simple: WhatsApp or Telegram for quick questions, clear updates at each stage, and full documentation at handover so you own everything.",
    ],
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "App Development Guide | Costs, Types, Process and What to Expect",
  description:
    "A practical guide to app development: web apps vs mobile apps vs custom software, what drives cost, how the build process works, and how to pick a developer you can trust.",
  author: { "@type": "Organization", name: "BulkReviewer" },
  publisher: { "@type": "Organization", name: "BulkReviewer" },
};

export default function AppDevelopmentGuidePage() {
  return (
    <div className="container-x py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <div className="mx-auto max-w-3xl">
        <nav className="flex items-center gap-2 text-sm text-slate-500">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <span>/</span>
          <Link href="/guides" className="hover:text-blue-600">Guides</Link>
          <span>/</span>
          <span className="font-semibold text-slate-800">App Development</span>
        </nav>

        <div className="mt-8">
          <span className="badge badge-blue">Development guide</span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            App Development: Costs, Types, Process and What to Expect
          </h1>
          <p className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500">
            <span className="inline-flex items-center gap-1.5"><Clock3 className="h-4 w-4" /> 7 min read</span>
            <span className="inline-flex items-center gap-1.5"><Star className="h-4 w-4" /> Updated December 2026</span>
            <span className="inline-flex items-center gap-1.5"><TrendingUp className="h-4 w-4" /> Software</span>
          </p>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Building an app can transform a business, or burn a budget fast if you go in blind. This guide walks you
            through the real options, what drives pricing, how a professional build works, and how to spot a developer
            worth hiring.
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
          <h2 className="font-display text-2xl font-bold text-slate-950">Have an app idea?</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Tell us what you want to build and we will recommend the right approach, a realistic price, and a timeline.
            Web apps start at $1,500, mobile apps at $3,000, and custom business software is scoped to your workflow.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href="/services/app-development" className="btn-primary">
              View app development packages <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="https://wa.me/447424129299?text=Hi%2C%20I%20have%20an%20app%20idea%20I%27d%20like%20to%20discuss."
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
