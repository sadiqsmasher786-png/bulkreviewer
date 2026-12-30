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
  TrendingUp,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Website Redesign SEO Guide: Rebuild Without Losing Google Rankings",
  description:
    "A researched guide to redesigning a website without losing SEO rankings: redirect strategy, content migration, technical SEO checklist, timeline, pricing, and how to brief a developer correctly.",
  keywords: [
    "website redesign seo",
    "rebuild website without losing rankings",
    "website migration seo checklist",
    "seo friendly website redesign",
    "301 redirects seo",
    "website redesign cost",
    "redesign website keep google rankings",
    "website migration guide",
  ],
  alternates: { canonical: "/guides/website-redesign-seo-guide" },
  openGraph: {
    title: "Website Redesign SEO Guide: Rebuild Without Losing Rankings",
    description:
      "How to redesign or rebuild your website without losing Google rankings: redirects, content migration, technical checklist, and honest pricing.",
    type: "article",
    url: "/guides/website-redesign-seo-guide",
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Redesign SEO Guide",
    description:
      "The complete checklist for redesigning a website without losing search rankings, plus realistic pricing.",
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
  "Most redesign SEO disasters are self inflicted: changed URLs without redirects, lost content, and broken technical foundations. Every one is preventable with a proper migration plan.",
  "A 301 redirect map is the single most important deliverable of any redesign. Every old URL that had traffic or links needs a permanent redirect to its new equivalent.",
  "Content is your ranking asset. If the redesign drops pages, rewrites copy without SEO review, or removes internal links, rankings fall even when the design looks better.",
  "Our Business Website package is $650 and the full bundle with infrastructure is $850, both built with SEO foundations included from day one.",
];

const SECTIONS: GuideSection[] = [
  {
    id: "why-redesigns-fail",
    title: "Why most website redesigns lose rankings",
    body: [
      "A redesign should make a website better, faster, and more effective. Yet a large share of redesigns produce the opposite result: traffic drops 30 to 60 percent within weeks of launch and never fully recovers. The cause is almost never the design itself, it is the migration mistakes that come with it.",
      "Google ranks URLs, not brands. Every page on your old site accumulated authority, links, and indexed content over months or years. When a redesign changes URLs, removes pages, or strips content without a migration plan, all of that equity is orphaned. Google cannot rank pages it cannot find, and it cannot transfer authority to URLs that did not exist before.",
      "The frustrating part is that every common redesign failure is preventable. Teams lose rankings because they treated SEO as an afterthought instead of a launch requirement. The fix is a migration plan built before development starts, not patched after traffic drops.",
    ],
    callout: {
      label: "The core principle",
      text: "A redesign is an SEO migration project first and a design project second. If your developer is not asking about redirects and content mapping before drawing mockups, they are planning to break your rankings.",
    },
  },
  {
    id: "redirect-strategy",
    title: "The redirect strategy that saves your rankings",
    body: [
      "Redirects are how you tell Google and browsers that an old URL has permanently moved to a new one. The 301 permanent redirect passes most of the old page's ranking authority to the new URL. Without it, every old link becomes a dead end and every indexed URL becomes a 404.",
      "Before development starts, you need a complete URL map: every page on the old site, its traffic and backlink profile, and the exact new URL it should redirect to. Pages that stay the same can keep their URLs. Pages that change need 301s. Pages that are genuinely being removed need a decision: redirect to the closest equivalent or let them die cleanly.",
      "Never redirect everything to the homepage. That is the lazy approach and Google treats mass homepage redirects as a soft 404 pattern. Each old URL should land on the most relevant new page, preserving the searcher's intent and the page's topical authority.",
    ],
    bullets: [
      "Crawl your old site and export every indexed URL from Google Search Console",
      "Map each old URL to its new destination before any code is written",
      "Implement 301 redirects at the server or CDN level, not through meta refresh or JavaScript",
      "Test every redirect manually after launch and monitor Search Console for 404 errors",
      "Keep redirects in place permanently. Removing them after a few months re breaks the equity they transferred",
    ],
  },
  {
    id: "content-migration",
    title: "Content migration: the asset most teams lose",
    body: [
      "Your content is the reason people find you. Blog posts, service pages, location pages, and guides accumulated search authority over time. A redesign that treats content as an afterthought is throwing away your most valuable SEO asset.",
      "Before the redesign, audit every page: which ones get organic traffic, which rank for keywords, which have backlinks pointing at them. Those pages get priority treatment: their content gets migrated word for word or improved, their URLs get preserved or redirected, and their internal links get rebuilt in the new structure.",
      "Thin content should not be migrated blindly. Pages with no traffic, no rankings, and no links are candidates for consolidation: merge them into stronger pages rather than carrying weak content into the new site. This is the one place a redesign can actually improve SEO rather than just preserve it.",
    ],
  },
  {
    id: "technical-checklist",
    title: "The technical SEO checklist for a redesign",
    body: [
      "Technical SEO failures during redesigns are silent killers. The site looks fine to humans while Google sees a broken mess. Run through this checklist before launch day.",
    ],
    bullets: [
      "HTTPS enforced on every URL with valid certificates, no mixed content warnings",
      "Mobile responsive design verified on real devices, not just resized desktop views",
      "Page speed preserved or improved: images compressed, code minified, render blocking resources removed",
      "Canonical tags correct on every page, especially if the redesign introduced new URL parameters",
      "XML sitemap regenerated and submitted to Search Console on launch day",
      "Robots.txt reviewed to ensure no important pages are accidentally blocked",
      "Structured data migrated or rebuilt: LocalBusiness, Article, FAQ, and Product schema where applicable",
      "Internal linking structure rebuilt so no page is orphaned in the new navigation",
      "Analytics and Search Console verified working on the new site before old tracking is removed",
    ],
  },
  {
    id: "timeline",
    title: "The redesign timeline that protects rankings",
    body: [
      "A safe redesign follows a sequence where SEO work happens before, during, and after development. Compressing these phases is how rankings get lost.",
    ],
    bullets: [
      "Pre launch: crawl and audit the old site, export Search Console data, build the redirect map, inventory all content, and freeze the SEO requirements document",
      "During development: build redirects into the new site structure, migrate content with SEO review, implement schema, and test on staging",
      "Launch day: deploy redirects before DNS or hosting changes propagate, submit the new sitemap, and verify Search Console immediately",
      "Post launch: monitor coverage and performance reports daily for two weeks, fix 404s within 48 hours, and track keyword positions for 90 days",
    ],
    callout: {
      label: "The 90 day rule",
      text: "Expect rankings to fluctuate for 4 to 8 weeks after a migration while Google re processes the new URLs. This is normal. What is not normal is traffic that does not recover by week 12, which almost always means a redirect or content failure that needs fixing.",
    },
  },
  {
    id: "briefing-developer",
    title: "How to brief a developer so SEO survives",
    body: [
      "Most redesign SEO disasters trace back to one cause: the developer was never told SEO mattered. These requirements should be in writing before work begins.",
    ],
    bullets: [
      "Provide the full URL inventory and redirect map as a deliverable requirement",
      "Require content migration, not recreation, for pages with existing rankings",
      "Specify that meta titles, descriptions, and H1s must be preserved or improved, not dropped",
      "Demand staging access so you can review the new site before it goes live",
      "Include post launch SEO monitoring in the scope, not as an expensive add on",
      "Ask for documentation: where redirects live, how to update them, and how the sitemap regenerates",
    ],
  },
  {
    id: "our-pricing",
    title: "Our website packages and pricing",
    body: [
      "Whether you are launching fresh or migrating an existing site, our packages are built with SEO foundations included.",
    ],
    bullets: [
      "Business Website: $650 one time, about 15 business days. Custom design, responsive build, on page SEO setup, content writing for key pages, contact forms, and launch support.",
      "Website + Infrastructure Bundle: $850 one time, about 20 business days. Everything above plus domain and DNS setup, hosting, SSL, CDN and edge security, database and backups, monitoring, and CI/CD.",
      "Web App MVP: from $4,500, custom timeline. For applications with user accounts, dashboards, or complex functionality.",
      "SEO Migration Support: for existing sites, we scope redirect mapping, content migration, and post launch monitoring as part of the project. Message us on WhatsApp or Telegram with your current site for a migration assessment.",
    ],
  },
];

const FAQS = [
  {
    q: "Will a website redesign hurt my Google rankings?",
    a: "Not if it is done correctly. Rankings drop when URLs change without redirects, content is removed, or technical foundations break. With a proper redirect map, content migration, and post launch monitoring, most sites preserve or improve rankings after redesign.",
  },
  {
    q: "Do I need to redirect every old page?",
    a: "Every old URL that has traffic, rankings, or backlinks needs a 301 redirect to its most relevant new equivalent. Pages with no value can be consolidated or removed, but the decision should be deliberate, not accidental.",
  },
  {
    q: "How long does it take for Google to recover after a redesign?",
    a: "Most sites see rankings stabilize within 4 to 8 weeks. Full recovery to pre redesign levels typically happens by 90 days if redirects and content were handled correctly. Longer drops usually indicate a fixable migration error.",
  },
  {
    q: "Can I redesign my website myself without losing SEO?",
    a: "Yes, if you preserve URLs or set up redirects properly, migrate content carefully, and verify technical SEO after launch. The risk is not the design tool, it is skipping the migration planning. If in doubt, a $650 professional build with SEO included is cheaper than recovering lost rankings.",
  },
  {
    q: "How much does a website redesign cost?",
    a: "Our Business Website package is $650 and the full bundle with infrastructure is $850, both including on page SEO and content writing. Migration projects for existing sites are scoped individually based on page count and complexity.",
  },
  {
    q: "What is the most common redesign SEO mistake?",
    a: "Changing URLs without 301 redirects. It is the fastest way to lose years of accumulated authority. The second most common is removing or rewriting content that was ranking, without preserving the keywords and structure that earned those positions.",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Website Redesign SEO Guide: Rebuild Without Losing Google Rankings",
  description:
    "How to redesign or rebuild a website without losing SEO rankings: redirect strategy, content migration, technical checklist, timeline, and pricing.",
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

export default function WebsiteRedesignSeoGuidePage() {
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
          <span className="font-semibold text-slate-800">Website SEO</span>
        </nav>

        <header className="mt-8">
          <span className="badge badge-blue">Website SEO Guide</span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Website Redesign SEO Guide: Rebuild Without Losing Your Google Rankings
          </h1>
          <p className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500">
            <span className="inline-flex items-center gap-1.5"><Clock3 className="h-4 w-4" /> 13 min read</span>
            <span className="inline-flex items-center gap-1.5"><Search className="h-4 w-4" /> Updated December 2026</span>
            <span className="inline-flex items-center gap-1.5"><TrendingUp className="h-4 w-4" /> Migration</span>
          </p>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            A website redesign should make you more visible, not less. Yet most redesigns quietly destroy years of
            accumulated search authority through avoidable migration mistakes. This guide covers the redirect strategy,
            content migration rules, technical checklist, realistic timeline, and how to brief a developer so your
            rankings survive the rebuild.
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
            Planning a redesign or migration?
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Our Business Website package is $650 and the full infrastructure bundle is $850, both built with SEO
            foundations from day one. For existing sites, we handle redirect mapping and content migration properly.
            Send us your current URL on WhatsApp or Telegram for a free migration assessment.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href="/services" className="btn-primary">
              View website packages <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="https://wa.me/447424129299?text=Hi%2C%20I%20read%20your%20website%20redesign%20SEO%20guide%20and%20want%20a%20migration%20assessment."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp us
            </a>
            <a
              href="https://t.me/447424129299?text=Hi%2C%20I%20read%20your%20website%20redesign%20SEO%20guide%20and%20want%20a%20migration%20assessment."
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
