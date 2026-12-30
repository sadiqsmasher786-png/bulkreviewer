import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Clock3,
  MessageCircle,
  PenLine,
  Search,
  Send,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

export const metadata: Metadata = {
  title: "SEO Content Writing Guide: How to Write Content That Ranks on Google",
  description:
    "A researched guide to SEO content writing: search intent, E-E-A-T, structure, keyword placement, content briefs, refreshing old posts, and our content SEO packages with honest pricing.",
  keywords: [
    "seo content writing",
    "how to write seo content",
    "content that ranks on google",
    "seo article writing guide",
    "content brief template",
    "eeat content writing",
    "blog seo strategy",
    "seo content packages",
    "content writing for seo",
  ],
  alternates: { canonical: "/guides/seo-content-writing-guide" },
  openGraph: {
    title: "SEO Content Writing Guide: How to Write Content That Ranks",
    description:
      "Search intent, E-E-A-T, structure, keyword placement, and content briefs explained, plus our SEO content packages and pricing.",
    type: "article",
    url: "/guides/seo-content-writing-guide",
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO Content Writing Guide",
    description:
      "How to write content that ranks on Google: intent, structure, E-E-A-T, briefs, and honest pricing for done for you content.",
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
  "SEO content fails when it targets keywords instead of search intent. Every article must answer the exact question the searcher typed better than the current top results.",
  "Structure is half the battle: a clear H1, logical H2 and H3 sections, the answer up front, and scannable formatting consistently outperform dense walls of text.",
  "E-E-A-T is not a buzzword. Google rewards content demonstrating real experience, verifiable expertise, and trustworthiness, especially on topics that affect money, health, or legal decisions.",
  "Consistency compounds. One genuinely helpful article per week for six months beats a 30 post content dump that Google classifies as thin.",
];

const SECTIONS: GuideSection[] = [
  {
    id: "intent-first",
    title: "Search intent first: write for the searcher, not the keyword",
    body: [
      "The single biggest mistake in SEO content is starting with a keyword and forcing content around it. The correct order is reversed: understand what the searcher actually wants, then write the best possible answer to that want. Keywords are just the signal of intent, not the goal.",
      "Search intent falls into four categories, and each demands a different page type. Informational intent wants answers: how to guides, explanations, definitions. Commercial intent wants comparison: best of lists, versus articles, reviews. Transactional intent wants action: pricing pages, product pages, booking flows. Navigational intent wants a specific brand or page.",
      "Before writing a single word, study what currently ranks for your target query. If the top ten results are all listicles, your article should be a listicle. If they are all thin affiliate pages, a genuinely helpful guide can outrank them with depth. Matching the winning format is not copying, it is meeting the searcher where they already are.",
    ],
    table: {
      headers: ["Intent type", "Searcher goal", "Winning content format", "Example"],
      rows: [
        ["Informational", "Learn or solve a problem", "Guide, tutorial, checklist", "how to set up Google Analytics 4"],
        ["Commercial", "Compare before buying", "Comparison, review, versus", "best CRM for small business"],
        ["Transactional", "Take action now", "Pricing, product, booking page", "book a website audit"],
        ["Navigational", "Find a specific thing", "Brand page, login, contact", "bulkreviewer contact"],
      ],
    },
  },
  {
    id: "eeat",
    title: "E-E-A-T: the quality framework behind every ranking",
    body: [
      "E-E-A-T stands for Experience, Expertise, Authoritativeness, and Trustworthiness. Google has confirmed it uses these quality rater guidelines to evaluate content, and while it is not a single ranking factor, it describes the pattern of signals that separates content that ranks from content that does not.",
      "Experience means first hand knowledge: real examples, case studies, original testing, and opinions formed by actually doing the thing. A guide written by someone who has built fifty websites reads differently from one written by someone summarizing other guides, and Google can increasingly tell the difference.",
      "Expertise means depth and accuracy: correct information, appropriate nuance, and author credentials where relevant. Authoritativeness comes from recognition: other sites citing you, industry mentions, and consistent publishing in your niche. Trustworthiness is the foundation: accurate claims, transparent business information, real contact details, and no misleading content.",
    ],
    callout: {
      label: "For YMYL topics",
      text: "Health, finance, legal, and safety content faces the highest E-E-A-T bar. If your topic could affect someone's money, health, or legal standing, demonstrate credentials and cite authoritative sources. Generic content cannot rank here no matter how well written.",
    },
  },
  {
    id: "structure",
    title: "Structure: how to format content Google can reward",
    body: [
      "Google does not read like a human. It parses headings, lists, tables, and semantic structure to understand what your content covers and how it relates to the query. Clean structure helps both the algorithm and the reader.",
    ],
    bullets: [
      "One H1 per page containing the primary topic naturally. No keyword stuffing, just clarity.",
      "H2 sections that answer the sub questions searchers actually ask, pulled from People Also Ask and related searches.",
      "H3 subsections for detailed breakdowns within each H2.",
      "The direct answer to the core question in the first paragraph or two, before any preamble.",
      "Short paragraphs, bullet lists for enumerable points, and tables for comparisons. Walls of text lose readers and rankings.",
      "Internal links to related pages with descriptive anchor text, and external links to authoritative sources where they add credibility.",
    ],
  },
  {
    id: "keywords",
    title: "Keywords: placement without stuffing",
    body: [
      "Keyword optimization in 2026 is about natural relevance, not density formulas. Place your primary keyword where it matters most: the title tag, the H1, the first paragraph, and the URL slug. Then use semantic variations naturally throughout the body.",
      "Google understands synonyms and context now. Writing about \"website design cost\" will also rank for \"how much does a website cost\" and \"web design pricing\" if your content genuinely covers those concepts. You do not need to repeat the exact phrase fifty times; you need to cover the topic completely.",
      "The practical approach: pick one primary keyword per article, map it to one search intent, and let secondary keywords emerge naturally from the subtopics you cover. A comprehensive article about app development costs will mention related terms like developer rates, timeline, and features without forcing them.",
    ],
  },
  {
    id: "content-briefs",
    title: "The content brief: how professionals plan before writing",
    body: [
      "Professional SEO content is planned, not improvised. A content brief is a one page document that aligns everyone before a word is written: the writer, the strategist, and the client.",
    ],
    bullets: [
      "Target keyword and search intent: what query, what the searcher wants, what page type wins",
      "SERP analysis: what the current top results cover, their strengths, and the gaps you can exploit",
      "Outline: H2 and H3 structure covering every subtopic the query demands",
      "Word count target based on what currently ranks, not arbitrary numbers",
      "Internal links to include and external sources to cite",
      "CTA and conversion goal: what should the reader do after reading",
    ],
    callout: {
      label: "The information gain test",
      text: "Before publishing, ask: does this article add something the current top results do not have? Original data, firsthand experience, better examples, or a clearer explanation. If the answer is no, Google has no reason to rank you above what is already there.",
    },
  },
  {
    id: "publishing-refreshing",
    title: "Publishing cadence and refreshing old content",
    body: [
      "Consistency beats volume for SEO content. One well researched, genuinely helpful article per week for six months produces better results than a 30 article dump in one month, because Google evaluates content quality over time and rewards sites that demonstrate ongoing expertise.",
      "Refreshing old content is the most underrated SEO tactic. Pages that ranked and then slid often just need updated statistics, current examples, and a fresh publish date. A two hour refresh can recover months of lost traffic. Review your top pages quarterly and update anything with outdated information.",
      "Evergreen content compounds; news content decays. Build your content strategy around topics that stay relevant for years, then layer in timely pieces for freshness signals. The pillar and cluster model, one comprehensive guide supported by narrower articles, builds the topical authority that sustains rankings through algorithm updates.",
    ],
  },
  {
    id: "our-services",
    title: "Our SEO content services and pricing",
    body: [
      "We offer both planning tools and done for you content production.",
    ],
    bullets: [
      "Content SEO Plan: $200 one time, delivered in 5 business days. Keyword research, topical map, 30 day editorial calendar, content briefs for every planned piece, and competitor gap notes.",
      "SEO Content Pack: $600 one time, delivered in 15 business days. Four SEO optimized articles with meta titles and descriptions, internal link plan, schema recommendations, and editorial QA.",
      "Content Refresh Service: custom quote for updating and optimizing existing pages that have lost rankings.",
      "Monthly Content Retainer: custom quote for ongoing content production, optimization, and performance reporting.",
    ],
  },
];

const FAQS = [
  {
    q: "How long should an SEO article be?",
    a: "As long as it needs to be to fully answer the query. Most ranking articles run 1,500 to 3,000 words, but length follows intent: a simple question deserves a short direct answer, a complex topic deserves depth. Match what currently ranks, then exceed it with genuine value.",
  },
  {
    q: "How many keywords should one article target?",
    a: "One primary keyword per article, mapped to one search intent. Secondary keywords and semantic variations emerge naturally from covering the topic completely. Forcing multiple unrelated keywords into one page dilutes relevance.",
  },
  {
    q: "How often should I publish SEO content?",
    a: "Consistency matters more than frequency. One genuinely helpful article per week sustained for months outperforms sporadic bursts. Quality and topical focus beat raw publishing volume every time.",
  },
  {
    q: "What is E-E-A-T in simple terms?",
    a: "Experience, Expertise, Authoritativeness, and Trustworthiness. It is Google's framework for evaluating content quality. Demonstrate real experience with examples, show expertise with depth and credentials, build authority through recognition, and earn trust with accuracy and transparency.",
  },
  {
    q: "How much does SEO content writing cost?",
    a: "Our Content SEO Plan is $200 for keyword research, topical mapping, and a 30 day editorial calendar with briefs. The SEO Content Pack is $600 for four finished optimized articles. Monthly retainers and refresh services are custom quoted.",
  },
  {
    q: "Can I write SEO content myself?",
    a: "Absolutely, and this guide gives you the framework. The trade off is time: research, briefs, writing, optimization, and publishing take consistent effort. Many businesses start with our $200 Content SEO Plan to get the strategy, then either write in house or use our $600 content packs for execution.",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "SEO Content Writing Guide: How to Write Content That Ranks on Google",
  description:
    "Search intent, E-E-A-T, structure, keyword placement, content briefs, publishing cadence, and honest pricing for SEO content services.",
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

export default function SeoContentWritingGuidePage() {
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
          <span className="font-semibold text-slate-800">Content Writing</span>
        </nav>

        <header className="mt-8">
          <span className="badge badge-blue">Content Writing Guide</span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            SEO Content Writing: How to Write Content That Actually Ranks on Google
          </h1>
          <p className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500">
            <span className="inline-flex items-center gap-1.5"><Clock3 className="h-4 w-4" /> 14 min read</span>
            <span className="inline-flex items-center gap-1.5"><PenLine className="h-4 w-4" /> Updated December 2026</span>
            <span className="inline-flex items-center gap-1.5"><Search className="h-4 w-4" /> Content SEO</span>
          </p>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Most SEO content fails because it is written for algorithms instead of people. This guide covers what
            actually works in 2026: search intent over keywords, E-E-A-T over tricks, clean structure over walls of
            text, and the content brief process professionals use. Plus honest pricing for having it done for you.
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
            Want SEO content that ranks, written for you?
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            The Content SEO Plan is $200 for strategy and briefs, and the SEO Content Pack is $600 for four finished
            optimized articles. Send us your website on WhatsApp or Telegram and we will recommend the right starting
            point, free with no obligation.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href="/services" className="btn-primary">
              View content SEO services <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="https://wa.me/447424129299?text=Hi%2C%20I%20read%20your%20SEO%20content%20writing%20guide%20and%20want%20a%20content%20quote."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp us
            </a>
            <a
              href="https://t.me/447424129299?text=Hi%2C%20I%20read%20your%20SEO%20content%20writing%20guide%20and%20want%20a%20content%20quote."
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
