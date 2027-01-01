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

- `/google-reviews` — sales landing page with packages, FAQ, and JSON-LD
- `/services/[slug]` — per-service pages generated from the catalog
- `/guides` — editorial guide hub
- `/tools/review-score-calculator` — interactive calculator with WebApplication schema
- `sitemap.xml` (ISR, hourly) and `robots.txt` are generated automatically

## Content guides

Long-form guides live under `src/app/(site)/guides/` and each ships with metadata, keywords, canonical URL, Article and FAQPage JSON-LD, OG/Twitter cards, and a sitemap entry. Newer guides also include BreadcrumbList JSON-LD, a Keep reading related guides section, and a CollectionPage + ItemList schema on the `/guides` index. The site footer links the flagship guides and the Google Maps setup service for internal linking.

- `/guides/seo-ranking-guide` — complete SEO playbook: technical foundations, keyword research, content, links, local SEO, timelines, pricing
- `/guides/instagram-organic-growth` — Instagram algorithm, profile SEO, Reels, hashtags, engagement, authentic growth, pricing
- `/guides/facebook-page-growth` — Facebook algorithm, page setup, groups, Facebook SEO, Reels, authentic followers and likes, pricing
- `/guides/android-app-testing-guide` — QA test types, pre release checklist, Play Store rejection reasons, app development pricing
- `/guides/android-release-qa-guide` — release QA scope, smoke tests, crash reports, device compatibility, store readiness, $20 Release QA and $600 launch pack pricing
- `/guides/website-development-guide` — $650 business website package, $850 infrastructure bundle, domain/DNS, edge, hosting, managed services, CI/CD
- `/guides/instagram-followers-explained` — real vs fake followers, engagement rate benchmarks, safe growth
- `/guides/facebook-page-likes-vs-followers` — likes vs followers difference, algorithm signals, safe growth
- `/guides/social-media-growth-strategy` — Instagram + Facebook combined strategy, repurposing, pricing
- `/guides/android-app-development-cost` — app pricing drivers, hidden costs, timelines, $1,500 and $8,000 packages
- `/guides/website-redesign-seo-guide` — redesign without losing rankings, redirects, content migration
- `/guides/seo-content-writing-guide` — search intent, E-E-A-T, briefs, content packages ($200 plan, $600 pack)
- `/guides/technical-seo-checklist` — crawlability, indexation, canonicals, Core Web Vitals, structured data
- `/guides/google-reviews-local-seo` — review signals, local pack ranking, safe review growth
- `/guides/app-development-guide` — app types, costs, process, and developer selection
- `/guides/assignment-project-guide` — briefs, pricing, timelines, and quality checks
- `/guides/buy-google-reviews-guide` — safe review buying, fake review risks, pacing, review packages ($9 to $12 per review)
- `/guides/google-maps-setup-guide` — Google Business Profile creation, verification, categories, photos, mistakes, $10 done for you setup
- `/guides/google-maps-ranking-guide` — relevance, distance, and prominence, profile optimization, reviews, citations, 90 day plan

## Pricing notes (catalog source of truth: `scripts/catalog.ts`)

- Mobile App package: $1,500 one time
- Business Website package: $650 one time (design, build, on page SEO, content writing)
- Website + Infrastructure Bundle: $850 one time (adds domain/DNS, hosting, SSL, CDN, backups, CI/CD)
- Organic social growth: $100 up to 5K followers / 30 days, $200 up to 10K / 60 days, content engine $150
- Android Release QA: $20 one time; App Launch Pack: $600 one time
- Google Maps Setup: $10 one time per business (Google Business Profile creation, optimization, verification support)

## Compliance note

Review-related services must remain compliant with platform policies. The site should not promise fake reviews, purchased reviews, or fabricated testimonials. Social growth services must describe organic audience growth only: no purchased followers, fake engagement, bots, sub4sub, or engagement pods. All public copy describes compliant review growth, reputation systems, and organic social growth.
