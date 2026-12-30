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
  title: "Complete SEO Guide: How to Rank First on Google | Technical, Content & Authority",
  description:
    "A deeply researched, future proof SEO guide covering Google ranking systems, technical audits, Core Web Vitals, search intent, EEAT content, digital PR, local SEO, ecommerce architecture, AI search visibility, and transparent pricing.",
  keywords: [
    "complete seo guide",
    "how to rank first on google",
    "technical seo checklist",
    "organic seo strategy",
    "on page seo guide",
    "off page seo and link building",
    "core web vitals optimization",
    "eeat content strategy",
    "keyword research framework",
    "local seo google business profile",
    "ecommerce seo architecture",
    "ai overview seo optimization",
    "seo pricing and timelines",
  ],
  alternates: { canonical: "/guides/seo-ranking-guide" },
  openGraph: {
    title: "Complete SEO Guide: How to Rank First on Google",
    description:
      "Learn how modern Google search evaluates sites, fix technical bottlenecks, build topical authority, earn trusted links, and win visibility inside AI Overviews.",
    type: "article",
    url: "/guides/seo-ranking-guide",
  },
  twitter: {
    card: "summary_large_image",
    title: "Complete SEO Guide: How to Rank First on Google",
    description:
      "The practical, future proof playbook for technical SEO, content quality, link authority, local search, and AI visibility.",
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
  "Search rankings rest on four pillars working together: crawlable technical infrastructure, exact search intent alignment, original information gain, and verifiable external trust.",
  "Improving Core Web Vitals, eliminating duplicate parameter URLs, and fixing internal linking often unlock faster traffic gains than publishing new blog posts.",
  "Topical authority beats isolated keywords. Covering one subject thoroughly through linked pillar and cluster pages builds durable immunity against core algorithm updates.",
  "AI Overviews and conversational search engines pull from the same clean, authoritative, structured pages that already dominate traditional organic results.",
];

const SECTIONS: GuideSection[] = [
  {
    id: "how-google-works",
    title: "How Google actually decides who ranks first",
    body: [
      "Google search operates through three distinct stages: discovery, indexing, and ranking. Automated crawlers discover URLs by following internal links, external links, and XML sitemaps. Next, Google renders the page, evaluates its content and uniqueness, and decides whether it deserves space in the search index. Finally, whenever someone types a query, multiple ranking systems score indexed pages in milliseconds based on relevance, page quality, usability, context, and authority.",
      "Modern search no longer matches words mechanically. Google uses semantic understanding and entity recognition to map relationships between people, brands, locations, products, and concepts. When your website demonstrates clear expertise around a specific set of entities, Google trusts your pages to satisfy complex queries even when the exact phrase never appears verbatim on the screen.",
      "Most websites stall on page two or three because one specific layer is broken rather than all of them. A site with strong articles and terrible mobile performance loses to a faster rival. A technically spotless site with thin generic copy loses to a competitor offering real proof and firsthand experience. Diagnosing the exact bottleneck always produces higher returns than guessing.",
    ],
    callout: {
      label: "Core principle",
      text: "Google rewards pages that end the searcher's journey cleanly. When visitors click your result, find a direct answer, engage with supporting details, and do not bounce back to the results page looking for a better option, your rankings strengthen over time.",
    },
  },
  {
    id: "technical-foundation",
    title: "Technical SEO infrastructure nobody can afford to skip",
    body: [
      "Technical SEO ensures search engines can crawl, render, interpret, and trust every important URL on your domain with minimal friction. Content marketing built on broken technical architecture is like pouring water into a cracked bucket. Before publishing new articles or paying for outreach, lock down your foundational health.",
      "Pay close attention to JavaScript rendering and mobile performance. Google indexes the mobile version of your website first. If essential text, navigation links, or internal menus only appear after heavy client side scripts finish loading, search bots may miss vital context or delay indexing for weeks. Server side rendering or static generation solves this cleanly.",
    ],
    bullets: [
      "Enforce HTTPS across every URL with valid SSL certificates, pick one primary host version (either www or bare domain), and route all variants with single hop 301 redirects.",
      "Maintain clean XML sitemaps containing strictly indexable, canonical URLs returning HTTP 200 status codes. Keep redirects, broken pages, and blocked URLs completely out of sitemaps.",
      "Configure robots.txt carefully to prevent bots from wasting crawl resources on admin panels, checkout flows, cart states, and endless filter combinations without ever blocking CSS, JavaScript, or revenue pages.",
      "Place accurate self referencing canonical tags on every unique indexable page so tracking parameters, session IDs, or pagination never split ranking signals across duplicate URLs.",
      "Keep URL paths short, lowercase, descriptive, and stable. Avoid dates or arbitrary query strings in evergreen page addresses.",
      "Eliminate orphan pages by linking every important page from logical navigation hubs, category pages, or contextual articles using clear anchor text.",
      "Deploy valid JSON-LD structured data such as Organization, Article, Product, LocalBusiness, BreadcrumbList, and FAQPage so search engines extract entities accurately.",
      "Review server log files on large websites to verify that Googlebot spends its crawl allocation on high value pages rather than outdated archives or parameter traps.",
    ],
    table: {
      headers: ["Core Web Vital", "Good Target", "What It Measures", "Primary Fix"],
      rows: [
        [
          "Largest Contentful Paint (LCP)",
          "Under 2.5 seconds",
          "How fast the main hero image or headline appears",
          "Serve compressed WebP or AVIF images, preload hero assets, and use edge CDN caching",
        ],
        [
          "Interaction to Next Paint (INP)",
          "Under 200 ms",
          "How quickly the interface responds to clicks and taps",
          "Trim unused JavaScript, break up long browser tasks, and defer non essential scripts",
        ],
        [
          "Cumulative Layout Shift (CLS)",
          "Under 0.1",
          "Visual stability while fonts, images, and embeds load",
          "Declare explicit width and height dimensions on media and preload web fonts cleanly",
        ],
      ],
    },
  },
  {
    id: "crawling-indexing",
    title: "Crawling and indexation diagnostics in Search Console",
    body: [
      "A page sitting outside Google's index has zero chance of ranking. Yet many website owners publish dozens of pages without ever checking whether Google actually stored them. The Pages report inside Google Search Console exposes every indexation bottleneck directly from Google's own systems.",
      "Understanding the exact wording of Search Console statuses saves months of wasted effort. When a URL shows as Crawled currently not indexed, Google fetched the page, evaluated it, and decided it did not add enough original value to store. That is almost always a content quality, intent overlap, or thin page problem rather than a server error.",
      "When a URL shows as Discovered currently not indexed, Google knows the address exists but postponed crawling it, typically because your server responded slowly or your site has too many low value URLs competing for crawl attention. When you see Duplicate without user selected canonical, consolidate overlapping pages and set clear canonical signals immediately.",
    ],
  },
  {
    id: "keyword-research",
    title: "Search intent and keyword research that wins real revenue",
    body: [
      "Chasing massive vanity keywords with high difficulty is the fastest way to burn budget with nothing to show for it. Smart SEO teams map the entire buyer journey and capture specific, high intent queries where commercial value is clear and competition is realistic.",
      "Start with your own data first. Open Google Search Console, filter for queries ranking between positions 5 and 20, and examine which pages are nearly breaking onto the first page. Refreshing and strengthening those pages consistently delivers the fastest wins in SEO because Google already trusts them for those topics.",
      "Next, organize target queries into topical clusters rather than scattered standalone posts. Build one comprehensive pillar page targeting the core head topic, then publish focused supporting articles answering narrow subtopics, edge cases, comparisons, and pricing questions. Link every supporting page back to the pillar and across relevant sibling pages. This hub and spoke architecture signals complete subject mastery.",
    ],
    table: {
      headers: ["Intent Category", "Searcher Mindset", "Winning Page Format", "Example Query"],
      rows: [
        [
          "Informational",
          "Learning a concept or solving a problem",
          "Deep guide, tutorial, checklist, or glossary",
          "how to fix cumulative layout shift",
        ],
        [
          "Commercial",
          "Comparing options before spending money",
          "Comparison breakdown, benchmark review, or case study",
          "best technical seo audit agency for ecommerce",
        ],
        [
          "Transactional",
          "Ready to buy, book, or request a quote",
          "Focused service page, pricing page, or product listing",
          "technical seo audit pricing",
        ],
        [
          "Navigational",
          "Looking for a specific brand or portal",
          "Homepage, login page, or dedicated brand hub",
          "bulkreviewer seo services",
        ],
      ],
    },
  },
  {
    id: "on-page-seo",
    title: "On page optimization built for clarity and click through rate",
    body: [
      "Effective on page SEO aligns every structural element of a page with one primary topic and its natural supporting questions. Repeating an exact keyword thirty times stopped working over a decade ago and now makes your page read like spam. Precision, clarity, and structure win.",
    ],
    bullets: [
      "Assign one distinct primary topic per URL so two pages on your site never cannibalize each other for the same search query.",
      "Craft title tags under 60 characters that lead with the core topic and promise a concrete benefit so searchers choose your link over competing results.",
      "Write concise meta descriptions around 150 characters summarizing the exact answer or outcome visitors will get on the page.",
      "Use a single clear H1 headline, logical H2 sections for major themes, and H3 subheadings for nested steps so readers and crawlers can scan effortlessly.",
      "Place a direct, clear answer within the opening paragraphs before diving into nuance and edge cases.",
      "Add contextual internal links pointing to related guides and commercial service pages using natural, descriptive anchor text instead of generic words like click here.",
      "Compress every image into modern formats, name files descriptively, and write accurate alt text explaining what the visual shows.",
    ],
  },
  {
    id: "content-that-ranks",
    title: "Information gain, EEAT, and content that survives core updates",
    body: [
      "The biggest reason websites lose traffic during Google core updates is publishing rewritten summaries of what already ranks on page one. When ten articles say the exact same thing in slightly different words, Google has no reason to promote the eleventh. To hold top positions permanently, every page needs genuine information gain.",
      "Information gain means bringing something original to the table: real numbers from your own projects, annotated screenshots, original comparison frameworks, clear pricing transparency, direct lessons from mistakes, or expert nuance that generic content overlooks.",
      "Google evaluates trustworthiness through EEAT, which stands for Experience, Expertise, Authoritativeness, and Trustworthiness. Experience proves you have actually done the work. Expertise demonstrates deep subject mastery. Authoritativeness comes from recognition across your industry. Trustworthiness anchors everything through transparent ownership, accurate citations, clear contact details, real policies, and honest claims.",
      "Treat publishing as an editorial asset portfolio rather than a one off sprint. Review your top performing and declining pages every quarter. Update outdated statistics, expand thin sections based on new Search Console queries, prune dead weight, and merge overlapping posts. Refreshing existing winners often generates more traffic than drafting from scratch.",
    ],
  },
  {
    id: "backlinks-and-trust",
    title: "Authority building, digital PR, and earning links that last",
    body: [
      "External links from credible, relevant websites remain one of the clearest ways search engines separate authoritative brands from anonymous blogs. Quality dominates quantity completely. One editorial mention inside a respected industry publication carries far more ranking weight and referral value than hundreds of automated directory submissions or paid link placements.",
      "Sustainable link acquisition comes from creating assets worth citing. Publish original industry benchmarks, free calculators, interactive checklists, transparent cost studies, or visual research reports that journalists, newsletter writers, and founders naturally reference. Pair those assets with thoughtful outreach, expert commentary for journalists, podcast appearances, and turning unlinked brand mentions into proper citations.",
      "Stay completely away from link farms, private blog networks, automated comment spam, and mass link exchange schemes. Google's spam detection models spot unnatural link velocity and anchor text manipulation reliably. Shortcuts may create a brief spike, followed by a sudden collapse that takes years to recover from.",
    ],
  },
  {
    id: "local-seo",
    title: "Local SEO and owning the Google Map Pack",
    body: [
      "For businesses serving specific cities or neighborhoods, the Google Map Pack captures a huge share of phone calls, direction requests, and bookings. Google ranks local listings using three confirmed factors: relevance (how closely your profile matches the search), distance (proximity to the searcher), and prominence (overall reputation online and offline).",
      "Start by optimizing your Google Business Profile thoroughly. Choose the most accurate primary category, add relevant secondary categories, write a clear description of your services, maintain accurate holiday and regular hours, upload real team and location photos regularly, and answer questions directly in the profile.",
      "Keep your business Name, Address, and Phone number identical across your website footer, Google Business Profile, Apple Business Connect, Bing Places, and trusted local directories. Build dedicated landing pages for each primary service and location you genuinely serve, enriched with local proof, case studies, and directions rather than duplicated templates with swapped city names.",
      "Reviews are a direct conversion and ranking lever. Ask satisfied customers consistently so new reviews arrive at a steady weekly pace rather than suspicious sudden bursts. Encourage clients to mention the specific service they received naturally, and respond thoughtfully to every review, positive or negative.",
    ],
  },
  {
    id: "ecommerce-seo",
    title: "Ecommerce SEO architecture at scale",
    body: [
      "Online stores face structural challenges that simple content websites never encounter. The most destructive trap is faceted navigation explosion. When shoppers filter products by size, color, material, brand, and price sort order, a store with 500 products can accidentally generate 200,000 duplicate indexable URLs. That wastes crawl budget and weakens every real product page.",
      "Control filter URLs strictly through canonical rules, selective robots directives, or client side state handling, allowing only high demand filter combinations with proven search volume to become clean, indexable landing pages.",
      "Invest heavily in collection and category pages. Shoppers searching broad commercial phrases usually land on category pages rather than single product pages. Add concise buying guidance, structured internal links to subcategories, clear product schema displaying live price, stock availability, and verified ratings, and helpful FAQs without pushing product grids below the fold.",
    ],
  },
  {
    id: "ai-search-geo",
    title: "Future proofing for AI Overviews and generative search",
    body: [
      "Search behavior is expanding beyond traditional blue links into Google AI Overviews and conversational answer engines. Instead of replacing SEO, this evolution raises the standard for clarity and credibility. Generative systems still retrieve source material from indexed web pages, prioritizing brands that state facts clearly, back claims with evidence, and maintain clean technical markup.",
      "To get cited consistently inside AI answers, structure complex topics with direct definitions, concise summary lists, and clear comparison tables. Make sure your brand entity is consistent across your website, structured data, industry directories, and third party mentions. When multiple trusted sources describe your brand accurately, both traditional algorithms and AI retrieval engines treat you as an authoritative reference.",
    ],
  },
  {
    id: "measure-and-iterate",
    title: "Analytics, attribution, and a 90 day review cadence",
    body: [
      "Measuring rankings casually once a week invites panic over normal daily fluctuations. Build a disciplined reporting stack using Google Search Console for search impressions, clicks, index health, and query discovery, paired with Google Analytics 4 for user engagement, lead submissions, and revenue attribution.",
      "Track leading indicators every month and business outcomes every 90 days. Leading indicators include index coverage health, Core Web Vitals pass rates, non brand impression growth, and movement across target keyword clusters. Lagging indicators are qualified organic leads, calls, demo requests, and revenue.",
      "Whenever traffic dips, diagnose methodically before changing anything. Check whether tracking broke, whether a recent site deployment introduced accidental noindex tags or redirect chains, whether seasonality explains the change, or whether a confirmed Google core update reshaped search intent for your category.",
    ],
  },
  {
    id: "timeline-and-mistakes",
    title: "Realistic SEO timelines and costly mistakes to avoid",
    body: [
      "Honest expectations protect your investment. Established sites with clean history often see measurable lifts within 60 to 90 days after fixing technical bottlenecks and refreshing near miss pages. Competitive national terms typically require 4 to 6 months of consistent execution for strong page one visibility, and 9 to 12 months to dominate entire topic clusters. Brand new domains need patience while earning initial trust signals.",
      "Avoid the slow leaks that keep capable businesses stuck on page two: publishing articles without search demand, leaving mobile pages sluggish, spinning dozens of thin location pages, chasing viral algorithm rumors instead of fundamentals, or treating SEO as a single checklist you run once and forget. Organic search rewards steady compounding execution.",
    ],
  },
  {
    id: "our-services",
    title: "BulkReviewer SEO services and transparent pricing",
    body: [
      "Whether your team wants a clear technical roadmap to execute internally or prefers our specialists to handle implementation cleanly, every service below comes with clear deliverables, realistic timelines, and flat upfront pricing.",
    ],
    table: {
      headers: ["Service Package", "Investment", "Turnaround", "What Is Included"],
      rows: [
        [
          "Technical SEO Audit",
          "$350 flat fee",
          "5 business days",
          "Full site crawl, Core Web Vitals review, indexation diagnosis, schema plan, and prioritized action roadmap",
        ],
        [
          "SEO Implementation Sprint",
          "$750 flat fee",
          "15 business days",
          "Hands on technical fixes, redirect cleanup, structured data deployment, speed tuning, and full QA verification",
        ],
        [
          "Local SEO Setup",
          "$250 flat fee",
          "10 business days",
          "Google Business Profile overhaul, NAP consistency audit, citation cleanup, and a 30 day local growth plan",
        ],
        [
          "Content SEO Plan",
          "$200 flat fee",
          "5 business days",
          "Competitor gap research, intent mapped topical clusters, and a 30 day editorial calendar with writer briefs",
        ],
        [
          "SEO Content Pack",
          "$600 flat fee",
          "15 business days",
          "Four deeply researched, human written articles with metadata, internal linking strategy, and JSON-LD schema",
        ],
        [
          "Store SEO Audit",
          "$400 flat fee",
          "7 business days",
          "Ecommerce crawl audit covering faceted filters, canonical rules, category depth, and Product schema",
        ],
        [
          "Ecommerce SEO Sprint",
          "$900 flat fee",
          "15 business days",
          "Complete technical and category optimization for online stores to capture commercial product searches",
        ],
        [
          "Monthly SEO Retainer",
          "Custom quote",
          "Ongoing monthly",
          "Continuous monitoring, quarterly content refreshes, technical support, and authority building for steady growth",
        ],
      ],
    },
  },
];

const FAQS = [
  {
    q: "How long does SEO take to produce real leads?",
    a: "Low competition local terms and technical fixes on established sites can generate noticeable gains within 4 to 8 weeks. Competitive commercial keywords usually take 3 to 6 months for meaningful page one traction and 9 to 12 months to build durable market leadership.",
  },
  {
    q: "How much does professional SEO cost?",
    a: "Transparent project pricing starts at $200 for a Content SEO Plan, $250 for Local SEO Setup, $350 for a full Technical SEO Audit, $600 for a four article SEO Content Pack, and $750 for a full Technical Implementation Sprint. Online store packages start at $400, and monthly retainers are scoped to your exact growth targets.",
  },
  {
    q: "Can we handle SEO internally using this guide?",
    a: "Yes. Many business owners and developers follow this exact framework internally. The main constraint is consistent time and diagnostic experience. A smart middle path is starting with a $350 Technical SEO Audit so your team fixes the highest impact issues first without guesswork.",
  },
  {
    q: "Do backlinks still matter as much as content?",
    a: "Both are necessary in competitive niches. Great content without authority struggles to outrank established competitors, while strong links pointing to thin or slow pages fail to hold rankings. For local or low competition industries, clean technical setup and superior content can often rank before heavy outreach begins.",
  },
  {
    q: "Will AI Overviews make traditional SEO obsolete?",
    a: "No. AI Overviews rely on indexed, structured, authoritative websites to generate answers and display source citations. Strong technical SEO, clear formatting, original insights, and brand authority increase your visibility across both traditional organic results and AI generated summaries.",
  },
  {
    q: "Should a business invest in SEO or paid search ads?",
    a: "Paid ads buy immediate visibility that disappears the day your budget pauses. SEO builds an owned asset that compounds in value month after month. Most fast growing businesses run paid ads for immediate pipeline while investing in SEO to lower acquisition costs over time.",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Complete SEO Guide: How to Rank First on Google",
  description:
    "A deeply researched, future proof SEO guide covering Google ranking systems, technical SEO, Core Web Vitals, search intent, EEAT content, digital PR, local SEO, ecommerce architecture, AI search visibility, and transparent pricing.",
  datePublished: "2026-12-30",
  dateModified: "2026-12-30",
  author: { "@type": "Organization", name: "BulkReviewer" },
  publisher: { "@type": "Organization", name: "BulkReviewer" },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "/guides/seo-ranking-guide",
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "/" },
    { "@type": "ListItem", position: 2, name: "Guides", item: "/guides" },
    {
      "@type": "ListItem",
      position: 3,
      name: "Complete SEO Guide",
      item: "/guides/seo-ranking-guide",
    },
  ],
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

export default function SeoRankingGuidePage() {
  return (
    <div className="container-x py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="mx-auto max-w-3xl">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-slate-500">
          <Link href="/" className="hover:text-blue-600">
            Home
          </Link>
          <span>/</span>
          <Link href="/guides" className="hover:text-blue-600">
            Guides
          </Link>
          <span>/</span>
          <span className="font-semibold text-slate-800">SEO Guide</span>
        </nav>

        <header className="mt-8">
          <span className="badge badge-blue">Complete SEO Playbook</span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            How to Rank First on Google: The Complete, Future Proof SEO Guide
          </h1>
          <p className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <Clock3 className="h-4 w-4" /> 20 min read
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Search className="h-4 w-4" /> Updated December 2026
            </span>
            <span className="inline-flex items-center gap-1.5">
              <TrendingUp className="h-4 w-4" /> Organic Search & AI Visibility
            </span>
          </p>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Winning organic search is not about tricks or chasing algorithm rumors. Sustainable first page rankings come
            from engineering a fast, crawlable site, aligning every page with clear searcher intent, publishing original
            expertise that outclasses generic summaries, and earning real authority across the web. This guide walks
            through the entire system clearly from technical foundations to AI search visibility and transparent costs.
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
            Ready to build lasting search traffic?
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Start with a Technical SEO Audit ($350) to uncover the exact bottlenecks holding your site back, or move
            straight into an Implementation Sprint ($750) where our specialists resolve technical issues and deploy clean
            schema for you. Message us on WhatsApp or Telegram with your domain for a free initial review.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href="/services" className="btn-primary">
              View all SEO services <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="https://wa.me/447424129299?text=Hi%2C%20I%20read%20your%20SEO%20guide%20and%20want%20a%20free%20audit%20quote."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp us
            </a>
            <a
              href="https://t.me/447424129299?text=Hi%2C%20I%20read%20your%20SEO%20guide%20and%20want%20a%20free%20audit%20quote."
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
