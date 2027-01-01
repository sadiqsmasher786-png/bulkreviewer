import type { Guide } from "./types";

export const seoGuides: Guide[] = [
  {
    slug: "technical-seo-audit-step-by-step",
    tag: "SEO",
    h1: "Technical SEO Audit: The Complete Step by Step Guide",
    title: "Technical SEO Audit Step by Step | Crawlability, Speed & Indexation",
    description:
      "Run a professional technical SEO audit yourself: crawlability, indexation, canonicals, Core Web Vitals, schema, and the prioritized fix order that actually moves rankings.",
    keywords: "technical seo audit, seo audit checklist, crawlability, indexation, canonical tags, core web vitals, technical seo guide",
    intro:
      "A technical SEO audit is the diagnostic pass that finds out why your site is not ranking before you spend money on content or links. Done in the right order, it takes a few hours and produces a fix list ranked by impact. This guide walks through every step, from the first crawl to the final prioritized roadmap.",
    readMinutes: 16,
    updated: "January 2027",
    sections: [
      {
        id: "what-audit-covers",
        title: "What a technical SEO audit actually covers",
        paragraphs: [
          "Technical SEO is everything that helps search engines find, crawl, understand, and rank your pages. The audit covers six areas: crawlability (can Googlebot reach your pages), indexation (are the right pages in the index), on page signals (titles, headings, internal links), site speed and Core Web Vitals, structured data, and site architecture (how pages connect to each other).",
          "The mistake most businesses make is auditing in random order or fixing everything at once. The correct approach is severity first: fix what blocks crawling and indexation, then speed, then on page issues, then refinements. Blockers make everything else pointless.",
        ],
      },
      {
        id: "crawl-index",
        title: "Step 1 and 2: Check crawlability and indexation",
        bullets: [
          "Crawl your site with Screaming Frog, Sitebulb, or a similar tool. Look for orphan pages, broken internal links, redirect chains, and pages returning 4xx or 5xx errors.",
          "Check robots.txt is not accidentally blocking important paths, and that your XML sitemap only lists canonical, indexable URLs.",
          "In Google Search Console, open the Page Indexing report. Investigate every reason under 'Not indexed': crawled but not indexed, discovered but not crawled, duplicate without canonical, and soft 404s.",
          "Search site:yourdomain.com and compare the result count to your real page count. A large gap usually means indexation problems.",
          "Verify canonicals point to the right URL, especially on paginated, filtered, and parameterized pages.",
        ],
      },
      {
        id: "speed-vitals",
        title: "Step 3: Measure speed and Core Web Vitals",
        paragraphs: [
          "Core Web Vitals are a confirmed ranking signal. Run PageSpeed Insights and CrUX data in Search Console on your most important templates: homepage, service pages, product pages, and blog posts. Fix the worst templates first because template level fixes lift every page at once.",
          "The usual culprits are unoptimized images, render blocking JavaScript, excessive third party scripts, slow hosting, and missing caching. On our own infrastructure audits we consistently find that image weight and unused JavaScript account for most of the gap between a 90 and a 50 score.",
        ],
      },
      {
        id: "schema-links",
        title: "Step 4: Validate structured data and internal links",
        bullets: [
          "Test rich result eligibility with Google's Rich Results Test on one page per template type.",
          "Confirm Organization, LocalBusiness, Product, Article, and FAQ schema where relevant. Fix errors before warnings.",
          "Review your internal link structure: every important page should be reachable within three clicks, and anchor text should describe the destination.",
          "Check that navigation, footer, and breadcrumb links are crawlable HTML links, not JavaScript only buttons.",
        ],
      },
      {
        id: "prioritize",
        title: "Step 5: Prioritize and fix in impact order",
        paragraphs: [
          "Score every finding by two factors: how many pages it affects and how severely it blocks rankings. A sitewide canonical bug outranks a single slow image. Produce a written fix list with owners and deadlines, fix the top tier first, then re-crawl to confirm each fix actually worked.",
          "If you want this done for you, our Technical SEO Audit package is $350 with delivery in 5 business days: full crawl, prioritized issue list, schema recommendations, and an implementation roadmap your developer can follow.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long does a technical SEO audit take?",
        a: "A focused audit of a small business site typically takes one to two days of analysis. Larger ecommerce or multi location sites take longer because of crawl depth and template variety. Our Standard Audit package delivers in 5 business days.",
      },
      {
        q: "What is the difference between a technical audit and full SEO?",
        a: "A technical audit finds and fixes the infrastructure problems. Full SEO adds keyword strategy, content production, link building, and local optimization on top of a clean technical foundation.",
      },
      {
        q: "How often should I run a technical SEO audit?",
        a: "At minimum twice a year, and after any major site change: redesign, migration, platform switch, or new template rollout. Quarterly audits are standard for ecommerce sites with frequent catalog changes.",
      },
      {
        q: "Do I need paid tools for a technical SEO audit?",
        a: "No. Google Search Console, PageSpeed Insights, and a free crawler like Screaming Frog's limited version cover the essentials. Paid tools speed up large site audits but are not required for small business sites.",
      },
      {
        q: "Can you fix the issues you find?",
        a: "Yes. Our SEO Implementation Sprint at $750 covers technical fixes, schema implementation, redirect planning, and QA over about 15 business days. For ongoing work, the monthly SEO retainer includes monitoring and priority fixes.",
      },
    ],
    ctaTitle: "Want a professional technical SEO audit?",
    ctaText:
      "Our Standard Audit is $350 with delivery in 5 business days, and the Implementation Sprint at $750 fixes what the audit finds. Message us on WhatsApp or Telegram with your site URL and we will recommend the right scope, with honest pricing before any work starts.",
    ctaMessage: "Hi, I read your technical SEO audit guide and want a quote for an SEO audit.",
    related: [
      { href: "/guides/technical-seo-checklist", label: "Technical SEO checklist" },
      { href: "/guides/core-web-vitals-guide", label: "Core Web Vitals guide" },
      { href: "/services/technical-seo-audit", label: "Technical SEO Audit service" },
    ],
  },
  {
    slug: "core-web-vitals-guide",
    tag: "SEO",
    h1: "Core Web Vitals Explained: LCP, INP and CLS Made Simple",
    title: "Core Web Vitals Guide | LCP, INP, CLS Thresholds & Fixes",
    description:
      "What LCP, INP, and CLS actually measure, the good and poor thresholds, how to test your site, and the highest impact fixes for each metric.",
    keywords: "core web vitals, largest contentful paint, interaction to next paint, cumulative layout shift, page experience seo",
    intro:
      "Core Web Vitals are Google's measure of how real users experience your site's speed and stability. Three metrics, three thresholds, and a direct line to rankings and conversion rates. This guide explains what each metric measures, where the thresholds sit, and which fixes give you the biggest improvement per hour of work.",
    readMinutes: 12,
    updated: "January 2027",
    sections: [
      {
        id: "three-metrics",
        title: "The three metrics and their thresholds",
        bullets: [
          "LCP (Largest Contentful Paint): how long until the main content is visible. Good under 2.5 seconds, poor over 4 seconds. Measured at the 75th percentile of real user visits.",
          "INP (Interaction to Next Paint): how quickly the page responds to taps and clicks. Good under 200ms, poor over 500ms. INP replaced FID in 2024 and is harder to game because it measures the whole interaction.",
          "CLS (Cumulative Layout Shift): how much the page jumps around while loading. Good under 0.1, poor over 0.25. Usually caused by images without dimensions, ads, or injected content.",
        ],
      },
      {
        id: "how-to-measure",
        title: "How to measure your real scores",
        paragraphs: [
          "Two tools matter. PageSpeed Insights gives you a lab test plus CrUX field data when available. Google Search Console's Core Web Vitals report shows real user data grouped by URL type, which is what Google actually uses for ranking. Lab scores fluctuate; field data from real visitors is the truth.",
          "Test your three most important templates, not just the homepage. A fast homepage with slow service pages still loses rankings on those pages.",
        ],
      },
      {
        id: "fix-lcp",
        title: "Fixing LCP: the usual suspects",
        bullets: [
          "Serve the hero image in modern formats (WebP or AVIF) at the right size, preloaded with fetchpriority=high.",
          "Reduce server response time (TTFB) with good hosting, caching, and a CDN.",
          "Remove render blocking JavaScript and CSS in the critical path.",
          "Defer third party scripts like chat widgets, analytics, and tag managers until after load.",
        ],
      },
      {
        id: "fix-inp-cls",
        title: "Fixing INP and CLS",
        paragraphs: [
          "INP problems almost always trace to heavy JavaScript on the main thread: oversized bundles, expensive event handlers, and third party scripts. Code splitting, deferring non critical work, and cutting unused JavaScript are the standard fixes.",
          "CLS is usually the easiest win: set width and height on every image and video, reserve space for ads and embeds, and avoid inserting content above existing content after load. Font swap shifts can be reduced with font-display: optional and size adjusted fallbacks.",
        ],
      },
    ],
    faqs: [
      {
        q: "Are Core Web Vitals a direct ranking factor?",
        a: "Yes, page experience signals including Core Web Vitals feed into Google's ranking systems, though content relevance still dominates. They also correlate strongly with conversion rates, so the business case exists even without the ranking effect.",
      },
      {
        q: "What score should I aim for?",
        a: "The thresholds are the target: LCP under 2.5s, INP under 200ms, CLS under 0.1 at the 75th percentile of real users. Do not chase a perfect 100 Lighthouse score; chase green field data on your key templates.",
      },
      {
        q: "Why does my PageSpeed score differ from Search Console?",
        a: "PageSpeed runs a lab simulation on your page once. Search Console shows CrUX field data from real Chrome users over 28 days. Field data is what matters for rankings. If CrUX has no data, Google falls back to other signals.",
      },
      {
        q: "Can you improve our Core Web Vitals?",
        a: "Yes. Our Technical SEO Audit at $350 identifies the specific fixes per template, and the $750 Implementation Sprint executes them including image optimization, script deferral, caching, and CDN setup.",
      },
    ],
    ctaTitle: "Need help hitting green Core Web Vitals?",
    ctaText:
      "Send us your site URL on WhatsApp or Telegram and we will run a free speed check and tell you exactly which fixes matter. Audits start at $350 and implementation sprints at $750, with honest pricing before work begins.",
    ctaMessage: "Hi, I read your Core Web Vitals guide and want help improving my site speed.",
    related: [
      { href: "/guides/technical-seo-audit-step-by-step", label: "Technical SEO audit guide" },
      { href: "/guides/site-speed-optimization-guide", label: "Site speed optimization" },
      { href: "/services/technical-seo-audit", label: "SEO Audit service" },
    ],
  },
  {
    slug: "schema-markup-guide",
    tag: "SEO",
    h1: "Schema Markup: How to Add Structured Data That Gets Rich Results",
    title: "Schema Markup Guide | JSON-LD Types, Examples & Validation",
    description:
      "What schema markup is, which JSON-LD types matter for business sites, how to implement Organization, LocalBusiness, Product, FAQ, and Article schema correctly.",
    keywords: "schema markup, json-ld, structured data, rich results, organization schema, localbusiness schema, faq schema",
    intro:
      "Schema markup is the code that tells Google exactly what your page is: a local business, a product, an article, a FAQ. Done right, it unlocks rich results, better understanding, and stronger entity signals. This guide covers the schema types that matter for most business sites, how to implement them in JSON-LD, and how to validate before you ship.",
    readMinutes: 13,
    updated: "January 2027",
    sections: [
      {
        id: "what-schema-does",
        title: "What schema markup actually does",
        paragraphs: [
          "Schema.org markup is a shared vocabulary that helps search engines parse your content into entities and relationships. It does not directly boost rankings the way keywords do, but it does make your listings richer (star ratings, FAQs, prices, breadcrumbs) and it helps Google resolve ambiguous entities like your business name, address, and services.",
          "Google supports a subset of schema types as rich results. The rest still feed the knowledge graph. Both are worth implementing where relevant.",
        ],
      },
      {
        id: "essential-types",
        title: "The schema types every business site should have",
        bullets: [
          "Organization: your legal name, logo, sameAs social profiles, and contact points. One per site, usually sitewide via the layout.",
          "LocalBusiness or specific subtype (Plumber, Restaurant, Store): name, address, phone, geo, opening hours, priceRange, and aggregateRating where genuine.",
          "WebSite with a SearchAction if you have site search; BreadcrumbList on inner pages.",
          "Product and Offer on product and pricing pages: name, image, price, priceCurrency, availability, and aggregateRating.",
          "Article or BlogPosting on guides and blog posts: headline, author, datePublished, dateModified.",
          "FAQPage on pages with genuine question and answer content; HowTo where you publish real step by step instructions.",
        ],
      },
      {
        id: "implement-jsonld",
        title: "How to implement JSON-LD correctly",
        paragraphs: [
          "JSON-LD is the recommended format: a single script tag of type application/ld+json containing a JSON object. Put Organization and WebSite schema in your site layout so every page carries it. Put page specific schema (Product, Article, FAQPage) in that page's component.",
          "The most common mistakes are marking up content that is not visible on the page, inventing ratings or reviews you do not have, and using deprecated properties. Google penalizes structured data spam, so only mark up what a real user can see.",
        ],
      },
      {
        id: "validate",
        title: "Validate, deploy, and monitor",
        bullets: [
          "Test every template with the Rich Results Test and the Schema Markup Validator before launch.",
          "After deployment, check Search Console's Enhancements reports weekly for the first month to catch errors.",
          "Keep dates honest: dateModified should reflect real updates, not auto bump on every deploy.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does schema markup improve rankings directly?",
        a: "It is not a direct ranking factor in the way content and links are, but it improves click through rates via rich results and helps Google understand your entities, which indirectly supports rankings and knowledge panel eligibility.",
      },
      {
        q: "Can I mark up reviews I bought?",
        a: "This is a gray area. You may only mark up aggregateRating if the reviews are genuine and visible on the page. Marking up reviews that do not exist on the page violates Google's structured data guidelines and risks a manual action.",
      },
      {
        q: "JSON-LD vs microdata vs RDFa?",
        a: "JSON-LD is the modern standard: one script tag, easy to generate, and what Google recommends. Microdata and RDFa live inside your HTML and are harder to maintain. Use JSON-LD unless you have a legacy reason not to.",
      },
      {
        q: "Do you implement schema for clients?",
        a: "Yes. Schema implementation is part of our Technical SEO Audit ($350) and Implementation Sprint ($750), and every website we build includes correct structured data for the business type.",
      },
    ],
    ctaTitle: "Want schema markup done right?",
    ctaText:
      "Message us on WhatsApp or Telegram with your site URL and we will tell you which schema types you are missing. Implementation is included in our SEO sprints from $750, and our website packages ship with correct structured data from day one.",
    ctaMessage: "Hi, I read your schema markup guide and want help with structured data.",
    related: [
      { href: "/guides/technical-seo-audit-step-by-step", label: "Technical SEO audit" },
      { href: "/guides/technical-seo-checklist", label: "Technical SEO checklist" },
      { href: "/services/technical-seo-audit", label: "SEO services" },
    ],
  },
  {
    slug: "robots-txt-sitemap-guide",
    tag: "SEO",
    h1: "Robots.txt and XML Sitemap: The Correct Setup Guide",
    title: "Robots.txt & Sitemap Guide | Correct Setup for SEO",
    description:
      "How to configure robots.txt without blocking your money pages, build a clean XML sitemap, and keep Google crawling exactly what you want it to crawl.",
    keywords: "robots.txt guide, xml sitemap, sitemap setup, crawl directives, seo basics",
    intro:
      "robots.txt and your XML sitemap are the two files that tell Google how to crawl your site. They are simple files, but misconfigured they quietly strangle your rankings. This guide shows the correct setup for most business sites and the specific mistakes that cause the most damage.",
    readMinutes: 9,
    updated: "January 2027",
    sections: [
      {
        id: "robots-basics",
        title: "What robots.txt does (and does not do)",
        paragraphs: [
          "robots.txt is a set of crawl directives at yourdomain.com/robots.txt. It tells compliant bots which paths they may crawl. It does not control indexing: a blocked page can still appear in search results if other sites link to it, because robots.txt only manages crawling, not indexing.",
          "That distinction matters. If you want a page out of Google, use noindex. Use robots.txt only to keep crawlers out of areas that waste crawl budget or should never be crawled: admin panels, cart flows, internal search results, staging files.",
        ],
      },
      {
        id: "robots-setup",
        title: "The correct robots.txt for a business site",
        bullets: [
          "Allow everything by default. Only disallow genuinely private or wasteful paths: /admin, /account, /checkout, /api, internal search results.",
          "Never disallow CSS, JS, or image paths. Google needs to render pages and blocked assets can hurt how your pages are understood.",
          "Never disallow your XML sitemap location.",
          "Point to your sitemap with a Sitemap: directive.",
          "Keep it under a few dozen lines. A robots.txt trying to manage hundreds of URLs is a sign your architecture needs work, not more directives.",
        ],
      },
      {
        id: "sitemap-setup",
        title: "Building a clean XML sitemap",
        paragraphs: [
          "Your sitemap should list every indexable, canonical URL you want ranked: homepages, service pages, guides, key landing pages. It should not list tag pages, filtered variants, cart pages, or thin pages you do not want indexed.",
          "Next.js sites generate sitemaps automatically; on other platforms use your CMS or a generator like Screaming Frog's sitemap mode. Submit it in Search Console and resubmit after major content additions.",
        ],
      },
      {
        id: "common-mistakes",
        title: "The mistakes that hurt most",
        bullets: [
          "Disallowing your CSS and JavaScript, which degrades how Google renders your pages.",
          "Blocking pages you actually want ranked, then wondering why traffic dropped.",
          "Sitemaps with thousands of URLs including parameter junk, which dilutes crawl signals.",
          "Multiple conflicting sitemaps submitted over time; consolidate to one canonical sitemap.",
          "Forgotten staging subdomains with indexed duplicate content.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does robots.txt improve rankings?",
        a: "Only indirectly. It protects crawl budget and keeps junk out of the crawl, but it does not make pages rank. Content quality, links, and technical health drive rankings.",
      },
      {
        q: "How many sitemaps should a site have?",
        a: "One sitemap index if you exceed 50,000 URLs or 50MB per file. Most business sites need exactly one XML sitemap containing only indexable canonical URLs.",
      },
      {
        q: "Should I noindex thin pages or block them in robots.txt?",
        a: "Noindex. Blocking in robots.txt prevents Google from seeing the noindex directive, so the URL can still be indexed as a bare link. Let Google crawl the page and see the noindex.",
      },
      {
        q: "How do I check if my robots.txt is working?",
        a: "Use Google's robots.txt tester in Search Console, and check the Page Indexing report to confirm your important pages are still being crawled and indexed.",
      },
    ],
    ctaTitle: "Want your crawl setup audited?",
    ctaText:
      "Crawl and indexation issues are the first thing we check in every audit. Message us on WhatsApp or Telegram and our Technical SEO Audit ($350, 5 business days) will confirm your robots.txt, sitemap, and indexation are clean.",
    ctaMessage: "Hi, I read your robots.txt and sitemap guide and want an SEO audit.",
    related: [
      { href: "/guides/technical-seo-checklist", label: "Technical SEO checklist" },
      { href: "/guides/technical-seo-audit-step-by-step", label: "Technical SEO audit" },
    ],
  },
  {
    slug: "site-speed-optimization-guide",
    tag: "SEO",
    h1: "Website Speed Optimization: The Practical Fix List",
    title: "Website Speed Optimization Guide | Images, JS, Caching & Hosting",
    description:
      "A step by step guide to making your website faster: image optimization, JavaScript deferral, caching, CDN setup, hosting choices, and measuring real improvement.",
    keywords: "website speed optimization, page speed, image optimization, caching, cdn, hosting speed",
    intro:
      "Slow websites lose rankings and lose customers. Speed optimization is mostly a checklist of known fixes applied in the right order, not a mystery. This guide covers the fixes that deliver the biggest gains for typical business websites, how to measure before and after, and when the problem is actually your hosting.",
    readMinutes: 12,
    updated: "January 2027",
    sections: [
      {
        id: "measure-first",
        title: "Measure first, then fix in order",
        paragraphs: [
          "Run PageSpeed Insights and note the real field data, then Lighthouse for diagnostics. The report's opportunities list is your work order, sorted roughly by impact. Fix the top three items, re measure, then continue. Speed work done without measurement is guessing.",
          "Always test on the templates that matter: homepage, service pages, product templates. A fast homepage with a slow checkout or product page still costs you conversions.",
        ],
      },
      {
        id: "images",
        title: "Images: the biggest win for most sites",
        bullets: [
          "Convert hero and content images to WebP or AVIF; modern formats are typically 30 to 60 percent smaller than JPEG at the same quality.",
          "Serve correctly sized images: a 400px thumbnail should not load a 2400px original.",
          "Add explicit width and height attributes to every image to prevent layout shift.",
          "Lazy load below the fold images; preload only the LCP image.",
          "Compress before upload. A page builder media library full of uncompressed PNGs is the single most common speed problem we see.",
        ],
      },
      {
        id: "js-css-hosting",
        title: "JavaScript, CSS, caching, and hosting",
        paragraphs: [
          "Unused JavaScript is the second biggest issue after images. Defer non critical scripts, split bundles by route, and audit third party embeds: every chat widget, popup, and tracker adds weight to every page. Remove what you do not actively use.",
          "Caching strategy: static assets get long immutable cache headers, HTML gets short revalidation, and a CDN puts your site closer to every visitor. On hosting, shared budget hosting is the usual bottleneck for business sites; managed hosting or a proper VPS with a CDN fixes it more reliably than any code change.",
        ],
      },
      {
        id: "verify",
        title: "Verify the improvement",
        bullets: [
          "Re run PageSpeed Insights and compare field data in Search Console after two to four weeks.",
          "Watch real user metrics in analytics: bounce rate and conversion rate on mobile often improve before the lab score does.",
          "Keep a before and after record; it is the proof clients and stakeholders actually care about.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much speed improvement is realistic?",
        a: "Image optimization alone typically cuts page weight 40 to 60 percent. Combined with script deferral, caching, and CDN setup, most business sites move from orange to green Core Web Vitals in one sprint.",
      },
      {
        q: "Does speed really affect SEO rankings?",
        a: "Yes. Core Web Vitals are a confirmed page experience signal, and faster sites also earn better engagement metrics that reinforce rankings. For ecommerce, every second of load time measurably costs conversions.",
      },
      {
        q: "Do I need a new website to be fast?",
        a: "Usually not. Most slow sites are slow because of unoptimized images, bloated plugins or scripts, and weak hosting, all fixable on the existing site. A rebuild only makes sense when the platform itself is the bottleneck.",
      },
      {
        q: "Can you optimize our site speed?",
        a: "Yes. Speed fixes are part of our Technical SEO Audit ($350) and Implementation Sprint ($750), and our Website + Infrastructure Bundle ($850) includes CDN caching, SSL, and performance setup from launch.",
      },
    ],
    ctaTitle: "Want your site speed fixed properly?",
    ctaText:
      "Message us on WhatsApp or Telegram with your site URL for a free speed check. Audits start at $350, implementation sprints at $750, and our $850 website bundle includes CDN and performance setup included.",
    ctaMessage: "Hi, I read your site speed guide and want a free speed check.",
    related: [
      { href: "/guides/core-web-vitals-guide", label: "Core Web Vitals guide" },
      { href: "/guides/website-development-guide", label: "Website development guide" },
      { href: "/services/technical-seo-audit", label: "SEO services" },
    ],
  },
  {
    slug: "mobile-first-indexing-guide",
    tag: "SEO",
    h1: "Mobile First Indexing: What It Means and How to Prepare",
    title: "Mobile First Indexing Guide | Checklist for Google Rankings",
    description:
      "Google indexes the mobile version of your site. What mobile first indexing means, the checklist to pass it, and the mobile SEO mistakes that quietly kill rankings.",
    keywords: "mobile first indexing, mobile seo, responsive design seo, mobile usability",
    intro:
      "Since 2023, Google indexes the mobile version of every site as the primary copy. If your mobile experience is broken, thin, or slow, that is the version competing for rankings, even for desktop searches. This guide covers what mobile first indexing actually changed and the checklist that keeps you compliant.",
    readMinutes: 10,
    updated: "January 2027",
    sections: [
      {
        id: "what-changed",
        title: "What mobile first indexing actually means",
        paragraphs: [
          "Googlebot now crawls and indexes your mobile page first, and that version becomes the canonical copy for ranking across all devices. If your desktop and mobile content differ, the mobile version wins. Content hidden behind tabs or accordions on mobile may not be indexed at all.",
          "The practical effect: mobile is not a 'version' of your site anymore. It is your site.",
        ],
      },
      {
        id: "checklist",
        title: "The mobile first indexing checklist",
        bullets: [
          "Responsive design that reflows properly at every screen size, tested on real devices not just browser resize.",
          "Identical primary content on mobile and desktop: same headings, same body copy, same structured data.",
          "Tap targets at least 48px with enough spacing; no tiny links or cramped navigation.",
          "No intrusive interstitials: popups that cover the main content on page load hurt both indexing signals and usability.",
          "Fast mobile load times: mobile field data counts for more than ever.",
          "Proper viewport meta tag and no horizontal scrolling at common device widths.",
        ],
      },
      {
        id: "common-mistakes",
        title: "The mistakes that still cost rankings",
        paragraphs: [
          "The most common failure is content parity: businesses hide full service descriptions, FAQs, or reviews behind 'read more' on mobile while the desktop version shows everything. Google indexes what mobile users see, so the hidden content effectively does not exist.",
          "Second is lazy loading implemented wrong: content lazy loaded with JavaScript that Googlebot does not trigger stays invisible to indexing. Use native loading=lazy, which Google renders correctly.",
        ],
      },
      {
        id: "verify",
        title: "How to verify your mobile indexing health",
        bullets: [
          "Run the Mobile Usability report in Search Console and fix every error.",
          "Compare mobile and desktop renders of key pages in the URL Inspection tool.",
          "Test on a real mid range Android phone on mobile data, not just your flagship on wifi.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need a separate m.example.com site?",
        a: "No. Responsive design is the recommended approach. Separate mobile sites add complexity, canonicalization risk, and maintenance overhead for no ranking benefit.",
      },
      {
        q: "Does mobile first indexing affect desktop rankings?",
        a: "Yes, because there is one index now. The mobile version of your page is what competes for rankings on both mobile and desktop searches.",
      },
      {
        q: "What if my site is desktop only software?",
        a: "Even B2B and software sites need a usable mobile experience because Googlebot indexes mobile first regardless of your audience. At minimum, your key pages must render readable content on a phone.",
      },
      {
        q: "Can you check our mobile SEO?",
        a: "Yes. Mobile usability and content parity are part of every Technical SEO Audit ($350), and our website builds are mobile first by default.",
      },
    ],
    ctaTitle: "Is your mobile version hurting your rankings?",
    ctaText:
      "Message us on WhatsApp or Telegram for a free mobile SEO check. Full audits start at $350 and our website packages are mobile first with correct indexing signals built in.",
    ctaMessage: "Hi, I read your mobile first indexing guide and want a mobile SEO check.",
    related: [
      { href: "/guides/core-web-vitals-guide", label: "Core Web Vitals" },
      { href: "/guides/technical-seo-audit-step-by-step", label: "Technical SEO audit" },
      { href: "/services/website-development", label: "Website development" },
    ],
  },
  {
    slug: "canonical-url-guide",
    tag: "SEO",
    h1: "Canonical Tags: Stop Duplicate Content From Splitting Your Rankings",
    title: "Canonical URL Guide | Fix Duplicate Content SEO Issues",
    description:
      "What canonical tags do, when you need them, how to implement them correctly, and the duplicate content scenarios that quietly dilute your search rankings.",
    keywords: "canonical tag, canonical url, duplicate content seo, rel canonical, seo consolidation",
    intro:
      "Duplicate content is one of the quietest ranking killers: the same page reachable at multiple URLs splits your link equity and confuses Google about which version to rank. Canonical tags tell Google which version is the real one. This guide covers when you need them, how to implement them correctly, and the scenarios where they save your rankings.",
    readMinutes: 10,
    updated: "January 2027",
    sections: [
      {
        id: "why-canonicals",
        title: "Why duplicate content hurts you",
        paragraphs: [
          "When Google finds the same content at multiple URLs, it has to guess which to index and rank. That guesswork splits your backlinks, dilutes relevance signals, and can leave your best page out of the index entirely. E commerce sites with filtered and sorted URLs generate thousands of duplicates almost by accident.",
          "A canonical tag is a hint, not a directive: rel=canonical tells Google 'index this version, consolidate signals here.' Google usually respects it but may ignore it if the pages genuinely differ.",
        ],
      },
      {
        id: "when-needed",
        title: "When you actually need canonical tags",
        bullets: [
          "URL parameters: ?sort=price, ?color=red, ?page=2 variants of the same listing.",
          "HTTP vs HTTPS and www vs non www duplicates.",
          "Trailing slash vs no trailing slash versions.",
          "Paginated series: each page canonicals to itself, with page 1 as the series entry point.",
          " syndicated or reposted content you want credit for consolidating to your original.",
        ],
      },
      {
        id: "implement",
        title: "How to implement canonicals correctly",
        paragraphs: [
          "For most sites, the HTML link element in the head is the right method: link rel=canonical href=\"https://yoursite.com/page\". It must be a crawlable absolute URL, self referencing on canonical pages, and consistent: every duplicate should point to the same canonical target.",
          "Avoid common errors: canonicals pointing to redirects or 404s, relative URLs, chains where page A canonicals to B which canonicals to C, and canonicals on pages you actually want indexed separately.",
        ],
      },
      {
        id: "verify",
        title: "Verify canonicals are working",
        bullets: [
          "Use URL Inspection in Search Console: the 'Google-selected canonical' field shows which URL Google actually chose.",
          "Crawl with Screaming Frog and audit the Canonical report for chains, loops, and canonicals to non 200 pages.",
          "Check that parameterized URLs on ecommerce sites consolidate properly after faceted navigation changes.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does a canonical tag pass link equity?",
        a: "Yes. Canonicals consolidate ranking signals including backlinks toward the canonical URL, which is why fixing them recovers lost ranking power on duplicate heavy sites.",
      },
      {
        q: "Canonical or noindex for filtered pages?",
        a: "For ecommerce filters that have search value (color, size with real demand), keep them indexable with self canonicals. For low value parameter combinations, canonical to the main category page or noindex them.",
      },
      {
        q: "Can I canonical a page to a different domain?",
        a: "Yes, cross domain canonicals are valid and commonly used for syndication, but Google treats them as a strong hint and may ignore them if the content is not genuinely duplicated.",
      },
      {
        q: "How do canonicals relate to redirects?",
        a: "Redirects are stronger: a 301 permanently moves the page and consolidates everything. Use redirects when the duplicate should not exist at all. Use canonicals when both URLs must remain accessible, like filtered ecommerce views.",
      },
    ],
    ctaTitle: "Suspect duplicate content issues?",
    ctaText:
      "Canonical and indexation problems are core audit findings. Message us on WhatsApp or Telegram for a Technical SEO Audit ($350, 5 business days) that includes a full canonicalization review.",
    ctaMessage: "Hi, I read your canonical tag guide and want an SEO audit.",
    related: [
      { href: "/guides/robots-txt-sitemap-guide", label: "Robots.txt and sitemap" },
      { href: "/guides/technical-seo-audit-step-by-step", label: "Technical SEO audit" },
      { href: "/guides/ecommerce-seo-guide", label: "Ecommerce SEO" },
    ],
  },
  {
    slug: "seo-migration-checklist",
    tag: "SEO",
    h1: "Website Migration SEO Checklist: Replatform Without Losing Rankings",
    title: "Website Migration SEO Checklist | Preserve Rankings on Rebuild",
    description:
      "The complete pre, during, and post launch checklist for migrating a website: redirects, content parity, staging tests, and the monitoring that protects your rankings.",
    keywords: "website migration seo, site migration checklist, 301 redirects, replatform seo, website redesign seo",
    intro:
      "Website migrations are the highest risk SEO event a business can run: one missed redirect or content gap can erase years of rankings in weeks. The good news is migrations fail predictably, and a disciplined checklist prevents nearly all of it. This guide covers the full process from six weeks before launch to the monitoring that follows.",
    readMinutes: 14,
    updated: "January 2027",
    sections: [
      {
        id: "pre-launch",
        title: "Six to eight weeks before: audit and map",
        bullets: [
          "Crawl the old site completely and export every indexed URL from Search Console.",
          "Build a one to one URL mapping spreadsheet: every old URL to its new destination, or a documented decision to retire it.",
          "Identify top traffic pages, top backlink targets, and any URL with external links. These get priority redirects.",
          "Audit content parity: every important page's content, titles, and meta must exist on the new site.",
          "Plan 301 redirects for every changed URL. Never let valuable URLs 404.",
          "Set up analytics and Search Console on the new site before launch so you can measure the transition.",
        ],
      },
      {
        id: "staging",
        title: "On staging: test everything",
        paragraphs: [
          "The staging environment must be locked down: noindex it, password protect it, and block it in robots.txt so it never competes with the live site. Test every redirect on staging, validate all canonicals and structured data, and run a full technical audit on the new templates before they touch production.",
          "Speed test the staging site. Migrations are a common moment where performance quietly regresses because the new platform ships heavier defaults.",
        ],
      },
      {
        id: "launch",
        title: "Launch day and the first 72 hours",
        bullets: [
          "Deploy during low traffic hours with your developer on standby.",
          "Verify redirects fire correctly on production: spot check the top 50 URLs manually.",
          "Submit the new XML sitemap in Search Console and request indexing on the homepage and top pages.",
          "Monitor the Coverage report daily for the first week: spikes in 404s or 'Discovered, currently not indexed' need immediate attention.",
          "Watch organic traffic daily in analytics. A dip is normal for a few days; a cliff means something broke.",
        ],
      },
      {
        id: "post-launch",
        title: "Weeks two through eight: recover and consolidate",
        paragraphs: [
          "Expect rankings to fluctuate for two to six weeks while Google recrawls. Pages with strong redirects typically recover fully; pages that were dropped or thin do not come back. Use the first month to refresh thin content and build new internal links to the migrated pages.",
          "Keep the old redirect map permanently. Redirects that get removed later re break the pages they protect.",
        ],
      },
    ],
    faqs: [
      {
        q: "Will a website redesign hurt my SEO?",
        a: "Not if it is planned correctly. Migrations lose rankings when URLs change without redirects, content is dropped, or technical elements regress. A disciplined migration with 301s and content parity typically sees a temporary dip and full recovery within weeks.",
      },
      {
        q: "Should I use 301 or 302 redirects for migration?",
        a: "Always 301 for permanent moves. 302s are temporary signals and Google may keep indexing the old URLs, splitting your equity indefinitely.",
      },
      {
        q: "What if some old pages should be deleted?",
        a: "Map them to the closest relevant new page with a 301 if one exists. If nothing is relevant, let them 404 or 410, and remove them from the sitemap. Do not redirect everything to the homepage; Google treats mass irrelevant redirects as soft 404s.",
      },
      {
        q: "Do you manage website migrations?",
        a: "Yes. Our Website Redesign SEO work covers URL mapping, redirect implementation, content migration, and post launch monitoring. The $650 business website package includes SEO setup from day one, and the $850 infrastructure bundle adds CDN, SSL, and backups.",
      },
    ],
    ctaTitle: "Planning a website rebuild or migration?",
    ctaText:
      "Message us on WhatsApp or Telegram before you launch. We handle URL mapping, 301 redirects, content migration, and post launch SEO monitoring. Business websites start at $650 and the full infrastructure bundle at $850.",
    ctaMessage: "Hi, I read your website migration guide and want help with a site rebuild.",
    related: [
      { href: "/guides/website-redesign-seo-guide", label: "Website redesign SEO" },
      { href: "/guides/canonical-url-guide", label: "Canonical tags" },
      { href: "/services/website-development", label: "Website development" },
    ],
  },
  {
    slug: "javascript-seo-guide",
    tag: "SEO",
    h1: "JavaScript SEO: Getting Your Content Indexed and Ranked",
    title: "JavaScript SEO Guide | Rendering, Indexing & SPA Best Practices",
    description:
      "How Google renders JavaScript, the indexing delays and pitfalls of client side rendered sites, and how to structure JS heavy sites so every page gets indexed.",
    keywords: "javascript seo, client side rendering seo, spa seo, google rendering, javascript indexing",
    intro:
      "JavaScript powered sites are everywhere, but Google's rendering pipeline adds delay and failure modes that pure HTML sites do not have. Content that only appears after JavaScript runs can be indexed late, partially, or not at all. This guide explains how Google actually renders JavaScript and the practices that keep JS heavy sites fully indexable.",
    readMinutes: 11,
    updated: "January 2027",
    sections: [
      {
        id: "how-google-renders",
        title: "How Google renders JavaScript (and where it fails)",
        paragraphs: [
          "Googlebot does not just read your HTML. It queues pages for rendering, executes the JavaScript in a headless browser, and indexes the rendered DOM. That queue adds delay measured in days or weeks for large sites, and rendering can fail or time out, leaving only the raw HTML indexed.",
          "The practical rule: if critical content, links, or metadata only exist after JavaScript runs, you are betting your indexing on Google's renderer succeeding. For most business sites, that is an unnecessary risk.",
        ],
      },
      {
        id: "practices",
        title: "The practices that keep JS sites indexable",
        bullets: [
          "Server side rendering or static generation for all indexable pages. Next.js, Nuxt, and similar frameworks do this by default and are the safe choice.",
          "Put titles, meta descriptions, canonical tags, and structured data in the server rendered HTML, not injected by client side JavaScript after load.",
          "Ensure navigation links exist as real href links in the initial HTML, not buttons that only work after hydration.",
          "Avoid blocking the main thread with heavy synchronous JavaScript; it delays rendering and INP.",
          "Test with Google's URL Inspection tool: compare the indexed HTML with the rendered HTML to see what Google actually sees.",
        ],
      },
      {
        id: "spa-pitfalls",
        title: "SPA specific pitfalls",
        paragraphs: [
          "Single page applications route entirely in the browser, which means every route must be handled by your rendering strategy. Hash based routing fragments are invisible to Google. Client only routes produce blank HTML that relies 100 percent on rendering. Infinite scroll without paginated fallback URLs hides content from crawlers.",
          "If you run a SPA, the fix is usually prerendering or SSR for public pages, with the interactive app layer on top. The marketing pages that need rankings should never depend on client side rendering alone.",
        ],
      },
      {
        id: "verify",
        title: "Verify what Google actually indexes",
        bullets: [
          "URL Inspection shows both the crawled HTML and the rendered DOM. Diff them mentally: anything missing from the raw HTML is at render risk.",
          "Check the Page Indexing report for 'Crawled, currently not indexed' on JS heavy templates.",
          "Use the Rich Results Test and Mobile Friendly Test, which run the rendered page.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is JavaScript bad for SEO?",
        a: "No, but client side only rendering adds indexing risk. Modern frameworks with SSR or static generation give you the interactivity of JavaScript with the indexability of HTML. The risk is specifically content that requires JavaScript to appear.",
      },
      {
        q: "How long does Google take to render JavaScript?",
        a: "Rendering happens in a queue after crawling. For most sites it is hours to days; for large or complex sites it can stretch to weeks. This delay is why SSR is preferred for anything that matters for rankings.",
      },
      {
        q: "What is the difference between SSR, SSG, and CSR?",
        a: "SSR renders HTML on the server per request, SSG pre builds it at deploy time, and CSR renders everything in the browser. SSR and SSG produce indexable HTML; pure CSR does not until Google renders it.",
      },
      {
        q: "Can you build our site so this is not a problem?",
        a: "Yes. We build on Next.js with server rendering and static generation by default, which is exactly why our sites index cleanly. Our Web Application package starts at $1,500 and business websites at $650.",
      },
    ],
    ctaTitle: "Is your JavaScript hiding content from Google?",
    ctaText:
      "Message us on WhatsApp or Telegram and we will review how your pages render for Googlebot. New builds start at $650 for a business website or $1,500 for a web application, all server rendered for clean indexing.",
    ctaMessage: "Hi, I read your JavaScript SEO guide and want my site reviewed.",
    related: [
      { href: "/guides/technical-seo-audit-step-by-step", label: "Technical SEO audit" },
      { href: "/guides/website-development-guide", label: "Website development guide" },
      { href: "/services/website-development", label: "Website development" },
    ],
  },
  {
    slug: "keyword-research-guide",
    tag: "SEO",
    h1: "Keyword Research: How to Find the Terms That Actually Convert",
    title: "Keyword Research Guide | Find Terms That Convert, Not Just Traffic",
    description:
      "A practical keyword research process: finding seed terms, measuring intent and difficulty, building topical maps, and prioritizing keywords by business value.",
    keywords: "keyword research, seo keywords, search intent, keyword difficulty, topical map, keyword strategy",
    intro:
      "Keyword research is where SEO strategy succeeds or fails. Target the wrong terms and you rank for traffic that never buys. This guide covers a practical research process: from seed terms to intent analysis to a prioritized keyword map your content team can actually execute.",
    readMinutes: 13,
    updated: "January 2027",
    sections: [
      {
        id: "seed-intent",
        title: "Start with seed terms and search intent",
        paragraphs: [
          "List what your customers actually type: products, services, problems, and locations. Then classify every keyword by intent: informational (learning), navigational (finding a brand), commercial (comparing options), or transactional (ready to buy). A small business almost always wins faster on commercial and transactional terms because competition is lower and conversion is higher.",
          "The most common keyword research mistake is chasing high volume informational terms that attract researchers, not buyers. 'How to fix a leaky faucet' gets traffic; 'emergency plumber [city]' gets customers.",
        ],
      },
      {
        id: "research-process",
        title: "The research process step by step",
        bullets: [
          "Expand seeds with autocomplete, 'people also ask', and related searches in Google itself, free and current.",
          "Use a keyword tool (Ahrefs, SEMrush, or even Google Keyword Planner) to get volume and difficulty estimates.",
          "Group keywords by intent and topic, not alphabetically. One page should target one intent cluster.",
          "Check the SERP for each target term: if the top results are big brands with deep content, note it and consider a longer tail variant first.",
          "Score each keyword: business value times winnability. Prioritize the top of that list, not the biggest volume.",
        ],
      },
      {
        id: "topical-map",
        title: "Build a topical map, not just a keyword list",
        paragraphs: [
          "Google rewards sites that cover a topic comprehensively, not sites that target isolated keywords. A topical map organizes your keywords into clusters: one pillar page covering the broad topic, supported by cluster articles covering specific questions, all interlinked.",
          "For a local service business this might be: pillar 'complete guide to [service]', clusters for pricing, process, costs, comparisons, and city specific pages. For ecommerce, pillar categories with product and buying guide clusters.",
        ],
      },
      {
        id: "prioritize",
        title: "Prioritize and assign",
        paragraphs: [
          "Turn the research into a 90 day plan: which page targets which keyword cluster, what content already exists, what needs writing or updating. Assign one primary keyword per page and track positions monthly.",
          "If you want this done properly, our Content SEO Plan ($200, 5 business days) includes keyword research, a topical map, a 30 day editorial calendar, content briefs, and competitor gap analysis.",
        ],
      },
    ],
    faqs: [
      {
        q: "How many keywords should a small business target?",
        a: "Quality over quantity. A focused local business typically needs 20 to 50 well chosen keywords across service, location, and problem variations, organized into topical clusters. Enterprise sites need thousands; you probably do not.",
      },
      {
        q: "Are exact match keywords still important?",
        a: "Google understands synonyms and intent far better than exact matching. Write for humans using natural variations; exact match matters most in titles and headings where it still helps relevance signals.",
      },
      {
        q: "How do I find keywords my competitors rank for?",
        a: "Enter competitor domains in any keyword tool's organic research report, or manually search their brand plus service terms. The gap between what they rank for and what you do not is your opportunity list.",
      },
      {
        q: "Can you do keyword research for us?",
        a: "Yes. Keyword research, topical mapping, and editorial planning are included in our Content SEO Plan ($200) and Content Pack ($600 for 4 articles), and ongoing keyword work is part of the monthly SEO retainer.",
      },
    ],
    ctaTitle: "Want a keyword strategy that converts?",
    ctaText:
      "Our Content SEO Plan ($200, 5 business days) covers keyword research, topical maps, a 30 day calendar, and content briefs. Message us on WhatsApp or Telegram to get started.",
    ctaMessage: "Hi, I read your keyword research guide and want a keyword strategy for my business.",
    related: [
      { href: "/guides/topical-authority-guide", label: "Topical authority" },
      { href: "/guides/seo-content-brief-guide", label: "Content briefs" },
      { href: "/services/content-blog-seo", label: "Content SEO services" },
    ],
  },
  {
    slug: "topical-authority-guide",
    tag: "SEO",
    h1: "Topical Authority: How to Become the Go To Source in Your Niche",
    title: "Topical Authority Guide | Content Strategy That Ranks",
    description:
      "What topical authority is, why Google rewards comprehensive topic coverage, and how to build content clusters that make your site the obvious answer.",
    keywords: "topical authority, content clusters, seo content strategy, topic clusters, semantic seo",
    intro:
      "Topical authority is the SEO version of being known as the expert: Google learns your site deeply covers a subject and ranks you for more of its queries over time. It is built through comprehensive, interlinked content clusters, not one viral post. This guide explains the model and how to execute it.",
    readMinutes: 11,
    updated: "January 2027",
    sections: [
      {
        id: "what-it-is",
        title: "What topical authority actually is",
        paragraphs: [
          "Google's systems evaluate whether a site demonstrates deep, consistent expertise on a subject across many pages, not just whether one page matches a keyword. Sites with strong topical authority rank for queries they never explicitly targeted because Google trusts their coverage of the whole topic.",
          "Authority compounds: each well covered subtopic reinforces the others through internal links and consistent entity signals. It is why a niche blog can outrank a generalist giant on specific queries.",
        ],
      },
      {
        id: "cluster-model",
        title: "The pillar and cluster model",
        bullets: [
          "Pillar page: one comprehensive guide covering the broad topic at a high level, linking out to every cluster article.",
          "Cluster articles: focused pieces each answering one specific question, subtopic, or use case within the pillar's topic.",
          "Every cluster article links back to the pillar and laterally to closely related clusters.",
          "The pillar targets the head term; clusters target the long tail questions that collectively drive more traffic and conversions.",
        ],
      },
      {
        id: "build-plan",
        title: "How to build topical authority step by step",
        paragraphs: [
          "Start by mapping your core topics from keyword research: the 3 to 5 subjects your business must own. For each, define the pillar and list every question your customers ask, using autocomplete, forums, 'people also ask', and sales call notes as sources.",
          "Publish consistently rather than all at once. Ten strong cluster articles over a quarter build more authority than forty thin posts in a week. Quality signals like original data, real examples, and expert commentary separate authoritative content from filler.",
        ],
      },
      {
        id: "measure",
        title: "Measure and maintain authority",
        bullets: [
          "Track non branded impressions and average position per topic cluster in Search Console, not just individual keywords.",
          "Refresh pillar pages quarterly and cluster articles when data or facts change.",
          "Watch for content gaps: queries where you get impressions but low position usually signal missing cluster coverage.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long does topical authority take to build?",
        a: "Expect three to six months of consistent publishing before Google fully recognizes a new cluster. Authority compounds over years, which is why it is a moat competitors cannot buy quickly.",
      },
      {
        q: "How many articles do I need per topic?",
        a: "There is no fixed number. Cover every distinct question your customers ask until the cluster feels complete, typically 8 to 20 articles per pillar for a small business. Depth beats arbitrary counts.",
      },
      {
        q: "Does topical authority work for local businesses?",
        a: "Yes, especially combined with local SEO. A plumber covering 'drain cleaning', 'water heater repair', and 'emergency plumbing' comprehensively with city pages builds both topical and local authority.",
      },
      {
        q: "Can you build our content clusters?",
        a: "Yes. Our Content SEO Plan ($200) maps your topical authority strategy, and the SEO Content Pack ($600) delivers 4 optimized articles per cycle with briefs, internal linking, and schema included.",
      },
    ],
    ctaTitle: "Want to build topical authority for your niche?",
    ctaText:
      "Message us on WhatsApp or Telegram for a content strategy session. Plans start at $200 and article packs at $600, with the monthly SEO retainer available for ongoing cluster production.",
    ctaMessage: "Hi, I read your topical authority guide and want a content strategy.",
    related: [
      { href: "/guides/keyword-research-guide", label: "Keyword research" },
      { href: "/guides/seo-content-brief-guide", label: "Content briefs" },
      { href: "/services/content-blog-seo", label: "Content SEO" },
    ],
  },
  {
    slug: "seo-content-brief-guide",
    tag: "SEO",
    h1: "SEO Content Briefs: How to Brief Writers So Content Actually Ranks",
    title: "SEO Content Brief Guide | Templates & Ranking Content Process",
    description:
      "What a proper SEO content brief contains, how to research and structure it, and why briefed content consistently outperforms unbriefed content on rankings.",
    keywords: "seo content brief, content brief template, seo writing brief, content optimization",
    intro:
      "Most SEO content fails before it is written, because the brief was vague: 'write about keyword X, 1000 words.' A real content brief hands the writer everything needed to beat the current top results. This guide covers what belongs in a brief and how to build one in under an hour.",
    readMinutes: 10,
    updated: "January 2027",
    sections: [
      {
        id: "why-briefs",
        title: "Why briefs determine whether content ranks",
        paragraphs: [
          "Google ranks pages that satisfy search intent completely. A brief forces you to reverse engineer what the top ranking pages cover, what they miss, and what angle will make yours better. Without that research, writers guess, and guessed content usually covers less ground than the incumbents.",
          "Briefs also protect quality at scale: they keep freelance writers on strategy instead of letting each article drift into generic filler.",
        ],
      },
      {
        id: "brief-sections",
        title: "What a complete SEO brief contains",
        bullets: [
          "Target keyword and intent: the primary term, its search intent classification, and 3 to 5 supporting terms to use naturally.",
          "SERP analysis: what the current top 5 results cover, their format (list, guide, tool), and the gaps none of them fill.",
          "Required coverage: every question and subtopic the article must answer, derived from 'people also ask' and competitor outlines.",
          "Structure: suggested H2/H3 outline with target word count range per section.",
          "Differentiators: original data, examples, templates, or expert quotes that make this piece better than the competition.",
          "Internal links: which existing pages to link to and where.",
          "Meta title and description drafts, plus schema type recommendation.",
        ],
      },
      {
        id: "research-brief",
        title: "How to research a brief fast",
        paragraphs: [
          "The 80/20 version: search the keyword, open the top 3 results, and document what each covers. Add the 'people also ask' questions for that term. The gap between what they cover and what a buyer actually needs is your differentiation angle.",
          "For commercial keywords, also brief the CTA: what action should the reader take next and which page should they land on. Content without a conversion path is just publishing cost.",
        ],
      },
      {
        id: "quality-check",
        title: "QA the output against the brief",
        bullets: [
          "Did the writer cover every required section? Check headings against the brief outline.",
          "Are target terms present naturally in the title, first paragraph, and H2s without stuffing?",
          "Does the piece add the promised differentiator, or is it a rehash of the SERP?",
          "Are internal links placed and anchored correctly?",
          "Is the meta title under 60 characters and the description under 160?",
        ],
      },
    ],
    faqs: [
      {
        q: "How long should an SEO article be?",
        a: "Long enough to cover the intent completely, which the SERP tells you. Most competitive informational queries need 1,500 to 2,500 words; niche commercial queries can rank with 800 well structured words. Never pad to hit a number.",
      },
      {
        q: "Should I write briefs for every article?",
        a: "For anything targeting search traffic, yes. Briefs take 30 to 60 minutes and prevent the most common failure mode: content that is well written but ranks for nothing.",
      },
      {
        q: "Can AI write the articles from my briefs?",
        a: "AI can draft, but ranking content needs the differentiators only you have: real examples, data, expertise, and genuine experience. Use AI for research and first drafts, then add original substance before publishing.",
      },
      {
        q: "Do you provide content briefs?",
        a: "Yes. Every article in our SEO Content Pack ($600 for 4 pieces) comes with a full brief, internal link plan, and meta tags, so the output is built to rank rather than hoping it does.",
      },
    ],
    ctaTitle: "Want briefs and articles that actually rank?",
    ctaText:
      "Our Content SEO Plan ($200) includes keyword research and briefs; the Content Pack ($600) delivers 4 fully briefed, optimized articles. Message us on WhatsApp or Telegram to scope your content.",
    ctaMessage: "Hi, I read your content brief guide and want SEO content for my site.",
    related: [
      { href: "/guides/keyword-research-guide", label: "Keyword research" },
      { href: "/guides/topical-authority-guide", label: "Topical authority" },
      { href: "/services/content-blog-seo", label: "Content SEO" },
    ],
  },
  {
    slug: "content-refresh-guide",
    tag: "SEO",
    h1: "Content Refreshing: How to Update Old Posts for New Ranking Gains",
    title: "Content Refresh Guide | Update Old Content to Rank Again",
    description:
      "How to find decaying content, what to update, and the refresh process that recovers rankings faster and cheaper than writing new articles.",
    keywords: "content refresh, update old blog posts, content decay, seo content update, refresh content strategy",
    intro:
      "Your best SEO asset is content you already have. Posts that ranked two years ago decay as competitors publish and facts change, but refreshing them is faster and cheaper than starting from zero. This guide covers how to find decaying content, what to update, and the refresh process that reliably recovers positions.",
    readMinutes: 10,
    updated: "January 2027",
    sections: [
      {
        id: "find-decay",
        title: "Find the content that is decaying",
        bullets: [
          "In Search Console, sort pages by clicks over the last 3 months versus the previous 3 months. Pages with significant drops are your refresh candidates.",
          "Cross reference with position: pages ranking positions 5 to 20 with declining clicks are the highest ROI refreshes, since small improvements move them onto page one.",
          "Check for factual decay: outdated statistics, discontinued products, old pricing, dead links, and examples that no longer reflect reality.",
          "Prioritize pages with backlinks. Refreshing a page that already has links compounds the equity you already earned.",
        ],
      },
      {
        id: "what-to-update",
        title: "What to actually update",
        paragraphs: [
          "A refresh is not a cosmetic edit. Update the substance: add sections covering questions the SERP now demands, replace outdated data with current sources, improve weak sections that never ranked, add internal links to newer related content, and refresh the title and meta if the intent has shifted.",
          "Update the date honestly and genuinely improve depth. Google detects cosmetic date bumps; what it rewards is content that better satisfies current intent.",
        ],
      },
      {
        id: "refresh-process",
        title: "The refresh process step by step",
        bullets: [
          "Re-research the keyword: check what ranks now versus when the page was written.",
          "Rewrite or expand sections that lost relevance; do not just append an update note.",
          "Add at least one new differentiator: fresh data, a new example, or a section competitors lack.",
          "Fix all technical issues on the page: title, meta, headings, internal links, image alt text.",
          "Update the published and modified dates, then request indexing in Search Console.",
          "Monitor positions for 4 to 8 weeks. Most refreshed pages recover within a quarter.",
        ],
      },
      {
        id: "cadence",
        title: "Build refreshing into your calendar",
        paragraphs: [
          "A sustainable model: publish new content consistently, and dedicate 20 to 30 percent of content effort to refreshing the top decaying pages each quarter. This usually outperforms an all new content strategy because you are compounding existing equity instead of starting over.",
        ],
      },
    ],
    faqs: [
      {
        q: "How often should I refresh content?",
        a: "Review your top pages quarterly. Fast moving topics like pricing, statistics, and tool comparisons need updates every 6 to 12 months; evergreen how to guides can go longer if they still rank.",
      },
      {
        q: "Is refreshing better than writing new content?",
        a: "For decaying pages with existing authority, usually yes. Refreshing is faster, cheaper, and preserves accumulated links and signals. New content is still needed for topics you do not cover at all.",
      },
      {
        q: "Will updating the date alone help?",
        a: "No. Google evaluates content substance, not dates. A date bump on unchanged content does nothing; a genuine improvement with an honest date update is what recovers rankings.",
      },
      {
        q: "Can you refresh our existing content?",
        a: "Yes. Content refreshes fit our SEO Content Pack ($600 for 4 pieces) or the monthly SEO retainer, which includes ongoing content maintenance and reporting.",
      },
    ],
    ctaTitle: "Have old content that used to rank?",
    ctaText:
      "Message us on WhatsApp or Telegram for a content audit. Refreshes and new articles are available from $600 per pack, with retainers for ongoing content maintenance.",
    ctaMessage: "Hi, I read your content refresh guide and want help updating my site's content.",
    related: [
      { href: "/guides/topical-authority-guide", label: "Topical authority" },
      { href: "/guides/seo-content-brief-guide", label: "Content briefs" },
      { href: "/services/content-blog-seo", label: "Content SEO" },
    ],
  },
  {
    slug: "ecommerce-seo-guide",
    tag: "SEO",
    h1: "Ecommerce SEO: How to Rank Product and Category Pages",
    title: "Ecommerce SEO Guide | Product Pages, Categories & Schema",
    description:
      "A practical ecommerce SEO system: site architecture, product and category page optimization, schema markup, and the technical fixes that grow organic revenue.",
    keywords: "ecommerce seo, product page seo, category page seo, online store seo, shopify seo, product schema",
    intro:
      "Ecommerce SEO is different from blog SEO: you are ranking templates at scale, competing on thin margins, and fighting duplicate content from every filter and variant. Done right it becomes your highest margin traffic channel. This guide covers the system: architecture, templates, schema, and the technical foundation that makes product pages rank.",
    readMinutes: 14,
    updated: "January 2027",
    sections: [
      {
        id: "architecture",
        title: "Start with architecture and templates",
        paragraphs: [
          "Ecommerce SEO is won or lost at the template level. Before touching individual products, fix the systems: category pages need unique descriptive copy, product pages need complete metadata, and every template needs correct canonicals, schema, and internal linking.",
          "Site architecture should mirror how customers search: broad category to subcategory to product, with every level internally linked. Deep products buried five clicks down do not get crawled or ranked.",
        ],
      },
      {
        id: "product-pages",
        title: "Product page optimization",
        bullets: [
          "Unique title tags per product: product name plus the differentiator (material, size, use case), not just the SKU.",
          "Descriptions that answer buying questions, not manufacturer copy pasted across hundreds of products.",
          "High quality unique images with descriptive filenames and alt text.",
          "Product schema with price, availability, and aggregateRating where genuine.",
          "Real reviews visible on the page; they feed both rankings and conversions.",
        ],
      },
      {
        id: "category-filters",
        title: "Category pages and the filter problem",
        paragraphs: [
          "Category pages are your biggest ranking assets: they target the commercial head terms. Each needs unique intro copy, curated internal links to best sellers, and FAQ content answering buying questions.",
          "Faceted navigation creates thousands of duplicate URLs (color, size, sort). Canonical filtered views to the main category, noindex low value combinations, and only let filters with real search demand become indexable landing pages. This single fix often recovers more rankings than any content work.",
        ],
      },
      {
        id: "technical",
        title: "The technical ecommerce checklist",
        bullets: [
          "XML sitemap split by content type: products, categories, pages, blogs.",
          "Robots.txt allowing product and category crawling, blocking cart, account, and search result pages.",
          "Fast mobile performance; most ecommerce traffic is mobile.",
          "HTTPS everywhere, clean URL structure, and breadcrumbs with BreadcrumbList schema.",
          "Inventory and pricing accuracy in structured data; stale schema hurts trust.",
        ],
      },
    ],
    faqs: [
      {
        q: "How is ecommerce SEO different from normal SEO?",
        a: "Scale and templates. You optimize hundreds or thousands of similar pages through systems, fight duplicate content from filters and variants, and compete on transactional keywords where margins decide which pages get resources.",
      },
      {
        q: "Should every product page be indexed?",
        a: "Index products that can realistically rank or support category rankings. Thin variants, out of stock items with no demand, and duplicate supplier descriptions often perform better noindexed while the category page carries the traffic.",
      },
      {
        q: "Does Shopify handle ecommerce SEO?",
        a: "Shopify covers basics well but needs work on canonicals for filters, site speed, and structured data. Custom builds give full control. We handle both: audits and sprints for existing stores, or custom ecommerce builds.",
      },
      {
        q: "What does ecommerce SEO cost?",
        a: "Our Store SEO Audit is $400 (7 business days) covering technical, keyword mapping, schema, and indexation. The Ecommerce SEO Sprint at $900 implements fixes including metadata templates, product schema, and canonical cleanup over 20 business days.",
      },
    ],
    ctaTitle: "Want your store to rank for buying searches?",
    ctaText:
      "Our Store SEO Audit ($400) and Ecommerce SEO Sprint ($900) cover the full system. Message us on WhatsApp or Telegram and we will review your catalog and recommend the highest impact fixes.",
    ctaMessage: "Hi, I read your ecommerce SEO guide and want my online store audited.",
    related: [
      { href: "/guides/product-page-seo-guide", label: "Product page SEO" },
      { href: "/guides/faceted-navigation-seo-guide", label: "Faceted navigation SEO" },
      { href: "/services/ecommerce-seo", label: "Ecommerce SEO services" },
    ],
  },
  {
    slug: "product-page-seo-guide",
    tag: "SEO",
    h1: "Product Page SEO: Titles, Descriptions and Content That Convert",
    title: "Product Page SEO Guide | Optimize Listings That Rank and Sell",
    description:
      "How to optimize individual product pages: title tags, descriptions, images, schema, and the content elements that make product pages rank and convert.",
    keywords: "product page seo, product listing optimization, ecommerce product content, product schema seo",
    intro:
      "Product pages are where ecommerce SEO becomes revenue. Each one competes in search and on the page against identical products, so the details matter: titles that match how people search, descriptions that answer objections, images that load fast, and schema that earns rich results. This guide covers the per page checklist.",
    readMinutes: 10,
    updated: "January 2027",
    sections: [
      {
        id: "title-description",
        title: "Title tags and meta descriptions",
        paragraphs: [
          "The product title tag should lead with what buyers search for, not your internal product name. 'Handmade Leather Wallet for Men | Full Grain | Free Engraving' beats 'SKU-4471-BRN Wallet'. Include the primary keyword, a differentiator, and your brand at the end.",
          "The meta description is ad copy: mention the key benefit, a trust signal (warranty, shipping, rating), and a soft CTA. It does not directly rank, but it controls the snippet that decides whether searchers click.",
        ],
      },
      {
        id: "content",
        title: "Product descriptions that rank and sell",
        bullets: [
          "Answer the questions buyers actually ask: dimensions, materials, compatibility, care instructions, what is in the box.",
          "Use the customer's language, not the manufacturer's spec sheet. 'Waterproof to 30m' means nothing until you say 'swim and shower safe'.",
          "Structure with scannable headings and bullet points; most product page visitors do not read paragraphs.",
          "Include use cases and scenarios; they capture long tail searches like 'gift for dad who fishes'.",
          "Keep descriptions unique per product. Duplicated supplier copy across variants actively hurts rankings.",
        ],
      },
      {
        id: "media-schema",
        title: "Images, video, and schema",
        paragraphs: [
          "Images carry product SEO too: descriptive filenames, compressed modern formats, correct dimensions, and alt text describing the product. Video increases dwell time and can earn video rich results.",
          "Product schema should include name, image, description, SKU, brand, offers with price and currency, availability, and aggregateRating only when genuine reviews exist on the page. Accurate structured data earns price and rating rich results that lift click through rates.",
        ],
      },
      {
        id: "conversion-seo",
        title: "The SEO and conversion overlap",
        bullets: [
          "Page speed on mobile directly affects both rankings and checkout completion.",
          "Visible stock status and delivery estimates reduce pogo sticking back to search results.",
          "Reviews on the page feed Product schema and answer buyer hesitation simultaneously.",
          "Internal links to related products and buying guides keep shoppers and crawlers moving through the catalog.",
        ],
      },
    ],
    faqs: [
      {
        q: "How many words should a product description be?",
        a: "As long as it takes to answer the buying questions completely, typically 200 to 500 words for most products. Thin 30 word descriptions rarely rank; bloated copy that repeats the same specs does not either.",
      },
      {
        q: "Can I use the manufacturer's product descriptions?",
        a: "Only if you are the sole seller of that product. When dozens of stores use identical supplier copy, Google sees duplicate content. Rewrite with your own angles, specs, and use cases.",
      },
      {
        q: "Do product rich results still exist?",
        a: "Yes. Product snippets with price, availability, and rating appear in search results and Google Shopping. They require valid Product and Offer structured data on the page.",
      },
      {
        q: "Can you optimize our product pages at scale?",
        a: "Yes. Our Ecommerce SEO Sprint ($900) includes metadata template rollouts and schema implementation across your catalog, which is how product page SEO gets done for hundreds of SKUs without hand editing each one.",
      },
    ],
    ctaTitle: "Want product pages that rank and sell?",
    ctaText:
      "Our Store SEO Audit ($400) and Ecommerce SEO Sprint ($900) cover product templates, schema, and metadata at catalog scale. Message us on WhatsApp or Telegram to get started.",
    ctaMessage: "Hi, I read your product page SEO guide and want my store optimized.",
    related: [
      { href: "/guides/ecommerce-seo-guide", label: "Ecommerce SEO" },
      { href: "/guides/faceted-navigation-seo-guide", label: "Faceted navigation" },
      { href: "/services/ecommerce-seo", label: "Ecommerce SEO services" },
    ],
  },
  {
    slug: "faceted-navigation-seo-guide",
    tag: "SEO",
    h1: "Faceted Navigation SEO: Tame Filters Without Losing Rankings",
    title: "Faceted Navigation SEO Guide | Canonicals, Indexation & Filters",
    description:
      "How to handle ecommerce filters and faceted navigation for SEO: which filter pages to index, canonical strategies, and fixing the duplicate content explosion.",
    keywords: "faceted navigation seo, ecommerce filters seo, canonical filters, facet seo, parameter handling",
    intro:
      "Faceted navigation is the hidden SEO disaster of ecommerce: a single category page can spawn thousands of URL combinations through color, size, and sort filters, each a near duplicate competing with your real pages. This guide covers how to decide which filter pages deserve indexing and how to contain the rest.",
    readMinutes: 11,
    updated: "January 2027",
    sections: [
      {
        id: "the-problem",
        title: "Why faceted navigation breaks SEO",
        paragraphs: [
          "Every filter combination generates a crawlable URL with nearly identical content. A store with 5 colors, 6 sizes, 3 sorts, and price ranges on 100 categories can produce hundreds of thousands of URLs. Google either indexes a fraction of them (wasting crawl budget) or indexes duplicates that cannibalize your category pages.",
          "The fix is not removing filters; shoppers need them. The fix is controlling which filtered URLs exist for search engines.",
        ],
      },
      {
        id: "index-or-not",
        title: "Decide which filters deserve indexation",
        bullets: [
          "Index a filtered page only if real customers search for that combination: 'red running shoes' yes, 'size 8.5 width D red running shoes sorted by price' no.",
          "High demand single facet landing pages (color, material, key attribute) can rank independently.",
          "Multi facet combinations rarely deserve indexing unless you have proof of search demand.",
          "Sort orders (?sort=price) should never be indexed; they are the same content reordered.",
          "Price range filters almost never deserve indexing.",
        ],
      },
      {
        id: "implementation",
        title: "Implementation strategies",
        bullets: [
          "Canonical approach: filtered views canonical to the main category page. Simple, safe, consolidates signals.",
          "Noindex approach: add noindex,follow to low value filtered URLs so link equity still flows but they do not index.",
          "Indexable landing pages: for high demand facets, create real static URLs (/category/red-shoes) with unique content, not parameter strings.",
          "Block truly useless parameter combinations in robots.txt only if they create crawl waste; prefer canonicals so equity consolidates.",
          "AJAX filtering: load filter results without changing the URL, so no duplicate URLs exist at all. Best option where feasible.",
        ],
      },
      {
        id: "verify",
        title: "Verify the fix worked",
        bullets: [
          "Crawl the site and count parameterized URLs still indexable.",
          "Check Search Console Page Indexing for filtered URL coverage.",
          "Confirm category pages recovered impressions after canonical/noindex rollout, typically within 4 to 8 weeks.",
        ],
      },
    ],
    faqs: [
      {
        q: "Should I noindex or canonical my filtered pages?",
        a: "Canonical is the safer default: it consolidates signals to the category page. Use noindex for combinations with genuinely different content worth keeping out of the index, and self canonical indexable landing pages only for proven search demand.",
      },
      {
        q: "Does faceted navigation affect Shopify stores?",
        a: "Yes, heavily. Shopify's default filter URLs create the same duplicate problem. Apps and theme customization can implement canonicals and noindex rules, or move to AJAX filtering.",
      },
      {
        q: "Can filters ever help SEO?",
        a: "Yes, when they match real search demand. 'Red dresses under $50' is a genuine query. Those deserve real landing pages with unique URLs and content, not parameter strings.",
      },
      {
        q: "Can you fix our filter SEO?",
        a: "Yes. Faceted navigation cleanup is part of our Ecommerce SEO Sprint ($900) and Store Audit ($400), including canonical rules, noindex logic, and landing page strategy.",
      },
    ],
    ctaTitle: "Is your store generating thousands of duplicate URLs?",
    ctaText:
      "Message us on WhatsApp or Telegram for a Store SEO Audit ($400, 7 business days) that includes a full faceted navigation and indexation review.",
    ctaMessage: "Hi, I read your faceted navigation guide and want my store's filters fixed.",
    related: [
      { href: "/guides/ecommerce-seo-guide", label: "Ecommerce SEO" },
      { href: "/guides/canonical-url-guide", label: "Canonical tags" },
      { href: "/services/ecommerce-seo", label: "Ecommerce SEO" },
    ],
  },
];
