# Services and SEO

BulkReviewer is positioned as a service-commerce platform for:

- Review growth: Google reviews, Trustpilot, Yelp, and Facebook
- Technical SEO: audits, implementation sprints, local SEO, Google Maps setup ($10 one time), ecommerce SEO, content and blog SEO, and retainers
- Review monitoring and response
- Android app testing and release QA
- Software development: web apps, mobile apps, custom business apps, POS software, business automation, website development
- Social media growth: organic profile SEO, content systems, and audience growth for Instagram, Facebook, YouTube, and other platforms
- Assignment and project assistance

Key SEO surfaces:

- `/google-reviews`: sales landing page with packages, FAQ, and JSON-LD
- `/services/[slug]`: per-service pages generated from the catalog with Service, BreadcrumbList, and FAQPage JSON-LD
- `/solutions` and `/solutions/[industry]/[service]`: programmatic industry x service matrix pages generated from `src/data/seo/profiles.ts` + `matrix.ts`
- `/glossary`, `/answers`, `/compare`, `/cost`, `/templates`: programmatic reference families generated from `src/data/seo/*.ts` datasets
- `/tools` and `/tools/review-score-calculator`: free tools hub and interactive calculator with WebApplication schema
- `/guides`: editorial guide hub
- `sitemap.xml` and `robots.txt`: generated automatically with real ISO lastmod dates; private and transactional routes are excluded

## Programmatic SEO engine

All programmatic pages are `SeoPage` objects built by `src/data/seo/generate.ts` from typed datasets in `src/data/seo/`. To add pages, append entries to the relevant dataset file; routes, metadata, JSON-LD, sitemap entries, and internal links are generated automatically. `scripts/validate-seo.ts` runs in `npm run build` and fails the build on duplicate paths/titles/H1s, thin content (<260 words), missing sections (<3), or missing FAQs (<4), so empty or doorway pages cannot ship.

Content rules enforced by convention: no em/en dashes or hyphenated compounds in prose, natural tone, unique title and H1 per page.

## Content guides

Long-form guides live under `src/app/(site)/guides/` and each ships with metadata, keywords, canonical URL, Article and FAQPage JSON-LD, OG/Twitter cards, and a sitemap entry. Article JSON-LD uses the ISO `updatedAt` field for `datePublished` and `dateModified`. Newer guides also include BreadcrumbList JSON-LD, a Keep reading related guides section, and a CollectionPage + ItemList schema on the `/guides` index. The site footer links the flagship guides and the Google Maps setup service for internal linking.

- `/guides/seo-ranking-guide`: complete SEO playbook: technical foundations, keyword research, content, links, local SEO, timelines, pricing
- `/guides/instagram-organic-growth`: Instagram algorithm, profile SEO, Reels, hashtags, engagement, authentic growth, pricing
- `/guides/facebook-page-growth`: Facebook algorithm, page setup, groups, Facebook SEO, Reels, authentic followers and likes, pricing
- `/guides/android-app-testing-guide`: QA test types, pre release checklist, Play Store rejection reasons, app development pricing
- `/guides/android-release-qa-guide`: release QA scope, smoke tests, crash reports, device compatibility, store readiness, $20 Release QA and $600 launch pack pricing
- `/guides/website-development-guide`: $650 business website package, $850 infrastructure bundle, domain/DNS, edge, hosting, managed services, CI/CD
- `/guides/instagram-followers-explained`: real vs fake followers, engagement rate benchmarks, safe growth
- `/guides/facebook-page-likes-vs-followers`: likes vs followers difference, algorithm signals, safe growth
- `/guides/social-media-growth-strategy`: Instagram + Facebook combined strategy, repurposing, pricing
- `/guides/android-app-development-cost`: app pricing drivers, hidden costs, timelines, $1,500 and $8,000 packages
- `/guides/website-redesign-seo-guide`: redesign without losing rankings, redirects, content migration
- `/guides/seo-content-writing-guide`: search intent, E-E-A-T, briefs, content packages ($200 plan, $600 pack)
- `/guides/technical-seo-checklist`: crawlability, indexation, canonicals, Core Web Vitals, structured data
- `/guides/google-reviews-local-seo`: review signals, local pack ranking, safe review growth
- `/guides/app-development-guide`: app types, costs, process, and developer selection
- `/guides/assignment-project-guide`: briefs, pricing, timelines, and quality checks
- `/guides/buy-google-reviews-guide`: safe review buying, fake review risks, pacing, Google review growth systems from $300
- `/guides/google-maps-setup-guide`: Google Business Profile creation, verification, categories, photos, mistakes, $10 done for you setup
- `/guides/google-maps-ranking-guide`: relevance, distance, and prominence, profile optimization, reviews, citations, 90 day plan

## Programmatic SEO

`src/data/seo-pages.ts` is the single registry for programmatic pages. `SEO_PAGES` merges the 13 hand written `solution` pages with everything `buildProgrammaticPages()` generates from the typed datasets in `src/data/seo/`. Current output is 1,011 pages:

- `/solutions/{industry}/{service}`: 112 industry x service matrix pages across 16 industries (restaurants, hotels, clinics, salons, real estate, construction, schools, gyms, automotive, travel, ecommerce, professional services, cleaning, pet services, photography, events)
- `/glossary/{term}`: 364 glossary entries in the seo, analytics, marketing, social media, web development, and apps categories
- `/answers/{question}`: 220 question and answer pages
- `/compare/{topic}`: 111 comparison pages
- `/cost/{topic}`: 90 pricing and cost pages
- `/templates/{template}`: 114 done for you templates

Each family also has an index page (`/glossary`, `/answers`, `/compare`, `/cost`, `/templates`) generated by `SeoFamilyIndex`.

- Routes use `dynamicParams = false`, `generateStaticParams`, and `notFound()` so unknown URLs return real HTTP 404 responses.
- `scripts/validate-seo.ts` runs during `npm run build` and fails the build on duplicate paths, titles, or H1s, thin content, invalid ISO dates, too few sections or FAQs, or missing internal links.
- Programmatic pages emit `Service`, `FAQPage`, and `BreadcrumbList` JSON-LD and use ISO `updatedAt` for sitemap `lastmod`.

## Pricing notes (catalog source of truth: `scripts/catalog.ts`)

- Website Packages (`website-packages` category): industry sites in three tiers: Starter $300 to $600, Business $650 to $1,200, Pro $1,200 to $2,500+ (custom quote). Verticals: restaurant ($350/$650/$1,200), hotel ($500/$900/$1,800), ecommerce ($600/$1,200/custom), clinic ($500/$900/$1,500), salon ($400/$750/$1,200), real estate ($600/$1,100/custom), construction ($450/$850/$1,400), school ($500/$950/$1,600), professional services ($450/$850/$1,500), gym ($400/$750/$1,250), automotive ($450/$850/$1,500), travel ($500/$950/$1,800), portfolio ($300/$600)
- Android App Development (`android-apps` category): MVP Android App $1,500, Business Android App $3,000, Food Delivery / Hotel Booking App custom quote (from $4,500), Custom Marketplace App $5,000 to $8,000+, Maintenance Retainer from $350/mo, Play Store Release QA $20, Google Play Launch Pack $600
- Restaurant & Hotel Local SEO (`technical-seo` category): Hospitality Local SEO Setup $300 one time, Monthly SEO & Social Retainer from $300/mo custom quote
- AI Automation (`ai-automation` category): Website AI Chatbot $400, WhatsApp AI Assistant $800, AI Agent Pro custom quote; AI Lead Automation Sprint $600, AI Workflow Automation $1,200, AI Operations Retainer from $400/mo; AI Discovery Sprint $500, Custom AI Build custom quote
- Mobile App package: $1,500 one time
- Business Website package: $650 one time (design, build, on page SEO, content writing)
- Website + Infrastructure Bundle: $850 one time (adds domain/DNS, hosting, SSL, CDN, backups, CI/CD)
- Organic social growth: $100 up to 5K followers / 30 days, $200 up to 10K / 60 days, content engine $150
- Android Release QA: $20 one time; App Launch Pack: $600 one time
- Google Maps Setup: $10 one time per business (Google Business Profile creation, optimization, verification support)
- Technical SEO: audit $350, implementation sprint $750, ecommerce audit $400 / sprint $900, content plan $200 / pack $600, local SEO setup $250

## Contact channels

- WhatsApp number resolves from `siteConfig.whatsappE164`, then `NEXT_PUBLIC_WHATSAPP_NUMBER`, then a fallback.
- Telegram links use `NEXT_PUBLIC_TELEGRAM_USERNAME` (a `t.me/<handle>` username, NOT a phone number). Set it in env; without it the code falls back to the WhatsApp number for backwards compatibility.
- `src/lib/contact-links.ts` holds the shared URL builders used by FloatingContact, WhatsAppButton, TelegramButton, the service detail page, checkout, and the lead form success handoff.

## Compliance note

Review-related services must remain compliant with platform policies. The site should not promise fake reviews, purchased reviews, or fabricated testimonials. Social growth services must describe organic audience growth only: no purchased followers, fake engagement, bots, sub4sub, or engagement pods. All public copy describes compliant review growth, reputation systems, and organic social growth.
