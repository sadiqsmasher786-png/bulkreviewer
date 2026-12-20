import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Clock3, Lightbulb, MessageCircle, ShieldCheck, Star, TrendingUp } from "lucide-react";

export const metadata: Metadata = {
  title: "Assignment & Project Help Guide | How to Get Work Done Right",
  description:
    "A practical guide to getting assignment and project help that actually works: how to brief a provider, what to expect on price and timelines, and how to avoid scams and low quality work.",
  keywords: [
    "assignment help guide",
    "project assistance",
    "final year project help",
    "course project help",
    "programming assignment help",
    "how to choose project help",
  ],
  alternates: { canonical: "/guides/assignment-project-guide" },
};

const SECTIONS = [
  {
    id: "brief",
    title: "Write a brief that gets you good work",
    body: [
      "Most bad outcomes come from vague requests, not bad providers. A clear brief is the single biggest factor in getting work you can actually use.",
    ],
    bullets: [
      "Share the full requirements: subject, topic, tools allowed, formatting rules, and word or page limits.",
      "Attach reference material: lecture notes, rubrics, sample work, or the exact prompt you were given.",
      "State your deadline clearly, including any buffer you want before the real due date.",
      "Say what 'done' looks like: working code, a report, slides, a demo, documentation, or all of the above.",
    ],
  },
  {
    id: "price",
    title: "How pricing usually works",
    body: [
      "Assignment and project work is usually priced by complexity, deadline, and deliverable type. A single programming task is different work from a full final year project with documentation and revisions.",
      "Expect simple assignments to sit at the low end, course projects in the middle, and thesis or final year builds at the top because they involve more research, code, writing, and support.",
      "One warning: prices far below everyone else usually mean copied work, no revisions, or someone who disappears after payment. Mid range pricing with clear terms is almost always the safer bet.",
    ],
  },
  {
    id: "timeline",
    title: "Realistic timelines",
    body: [
      "Good work takes time. A single assignment can often be turned around in a few days, while a course project typically needs one to two weeks, and a final year project needs proper scoping because it has research, build, testing, and documentation phases.",
      "If a provider promises a complex project overnight, assume quality will suffer. Build buffer into your deadline and order early.",
    ],
  },
  {
    id: "quality",
    title: "How to judge quality before you pay again",
    body: [
      "Before accepting any delivery, run through this checklist.",
    ],
    bullets: [
      "Does the code actually run? Ask for setup instructions and try it yourself.",
      "Is it documented? Comments, a README, and explanations matter as much as the output.",
      "Does it match the brief? Re-read your original requirements and check each one.",
      "Are revisions included? Good providers offer at least one round of changes.",
      "Do you understand it? If you cannot explain the work in your own words, you may struggle if questions come up later.",
    ],
  },
  {
    id: "ours",
    title: "How our project assistance works",
    body: [
      "Send us your requirements on WhatsApp or Telegram: the subject, the topic, your deadline, and what you need delivered. We reply with a clear quote, a realistic timeline, and any questions we need answered before starting.",
      "Every package includes documented deliverables and revisions, and you can track your order status in your client account once it is placed.",
    ],
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Assignment & Project Help Guide | How to Get Work Done Right",
  description:
    "A practical guide to getting assignment and project help that actually works: how to brief a provider, what to expect on price and timelines, and how to avoid scams.",
  author: { "@type": "Organization", name: "BulkReviewer" },
  publisher: { "@type": "Organization", name: "BulkReviewer" },
};

export default function AssignmentProjectGuidePage() {
  return (
    <div className="container-x py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <div className="mx-auto max-w-3xl">
        <nav className="flex items-center gap-2 text-sm text-slate-500">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <span>/</span>
          <Link href="/guides" className="hover:text-blue-600">Guides</Link>
          <span>/</span>
          <span className="font-semibold text-slate-800">Projects</span>
        </nav>

        <div className="mt-8">
          <span className="badge badge-blue">Student & project guide</span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Assignment and Project Help: How to Get Work Done Right
          </h1>
          <p className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500">
            <span className="inline-flex items-center gap-1.5"><Clock3 className="h-4 w-4" /> 6 min read</span>
            <span className="inline-flex items-center gap-1.5"><Star className="h-4 w-4" /> Updated December 2026</span>
            <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-4 w-4" /> Getting started</span>
          </p>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Whether it is one programming assignment or a full final year project, the difference between a smooth
            experience and a disaster usually comes down to the brief you send and the provider you pick. Here is how
            to get it right.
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
          <h2 className="font-display text-2xl font-bold text-slate-950">Ready to start your project?</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Send us your requirements and deadline on WhatsApp or Telegram. Single assignments start at $40, course
            projects at $120, and final year builds are scoped to your exact needs.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href="/services/assignment-project-assistance" className="btn-primary">
              View project packages <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="https://wa.me/447424129299?text=Hi%2C%20I%20need%20help%20with%20an%20assignment%20or%20project.%20Here%20are%20my%20requirements."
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
