export const CATALOG = [
  {
    categorySlug: "review-growth",
    name: "Google Review Growth",
    slug: "google-review-growth",
    summary: "Pay-per-result Google review growth — $16 per unique verified review.",
    description: "We grow your Google review profile with real customers through compliant funnels, review links, QR placements, and follow-up flows. Pricing is performance-based: $16 for every unique verified Google review we deliver for your business. Packages are negotiable for volume — contact us on WhatsApp to discuss your target.",
    packages: [
      { name: "Google Reviews — Starter", slug: "google-reviews-starter", priceCents: 1600, billingType: "performance", deliveryTime: "Ongoing", features: ["$16 per unique verified Google review", "Review link + QR setup", "Post-service follow-up flow", "Weekly progress report", "No fake or incentivized reviews"] },
      { name: "Google Reviews — Growth", slug: "google-reviews-growth", priceCents: 1600, billingType: "performance", deliveryTime: "Ongoing", features: ["Everything in Starter", "Multi-location support", "Review response management", "Monthly reputation report", "Volume discounts negotiable"] },
    ],
  },
  {
    categorySlug: "review-growth",
    name: "Multi-Platform Review Growth",
    slug: "multi-platform-review-growth",
    summary: "Performance-based reviews for Google, Trustpilot, Yelp, Facebook & TripAdvisor.",
    description: "Project-based reputation growth across Google, Trustpilot, Yelp, Facebook, and TripAdvisor. We charge per unique verified review delivered, with volume-based rates negotiable over WhatsApp. All work follows each platform's review policies — no fake reviews, no purchased accounts.",
    packages: [
      { name: "Trustpilot Reviews", slug: "trustpilot-reviews", priceCents: 1600, billingType: "performance", deliveryTime: "Ongoing", features: ["$16 per unique verified Trustpilot review", "Business profile optimization", "Review funnel setup", "Progress reporting"] },
      { name: "Yelp Reviews", slug: "yelp-reviews", priceCents: 1600, billingType: "performance", deliveryTime: "Ongoing", features: ["$16 per unique verified Yelp review", "Profile cleanup guidance", "Customer follow-up flow", "Monthly summary"] },
      { name: "Facebook Reviews", slug: "facebook-reviews", priceCents: 1600, billingType: "performance", deliveryTime: "Ongoing", features: ["$16 per unique verified Facebook review", "Page review link setup", "Follow-up templates", "Reporting dashboard"] },
      { name: "TripAdvisor Reviews", slug: "tripadvisor-reviews", priceCents: 1600, billingType: "performance", deliveryTime: "Ongoing", features: ["$16 per unique verified TripAdvisor review", "Listing optimization", "Review collection flow", "Performance report"] },
    ],
  },
  {
    categorySlug: "review-growth",
    name: "Review Monitoring & Response",
    slug: "review-monitoring-response",
    summary: "Monitor reviews and respond professionally across key platforms.",
    description: "A managed reputation workflow for monitoring customer reviews, drafting compliant responses, tracking sentiment, and improving review operations without fake engagement. Project-based — contact us on WhatsApp for a custom scope.",
    packages: [
      { name: "Review Care Plan", slug: "review-care-plan", priceCents: 0, billingType: "custom_quote", deliveryTime: "Custom", features: ["Review monitoring", "Response management", "Sentiment tracking", "Monthly summary report", "Custom pricing over WhatsApp"] },
    ],
  },
  {
    categorySlug: "technical-seo",
    name: "Technical SEO Audit",
    slug: "technical-seo-audit",
    summary: "Find crawl, speed, indexation, schema, and canonical issues.",
    description: "A technical SEO audit covering robots, sitemaps, canonicals, structured data, page speed, mobile usability, and indexation blockers. Project-based — final scope confirmed on WhatsApp.",
    packages: [
      { name: "Standard Audit", slug: "technical-seo-standard-audit", priceCents: 35000, billingType: "one_time", deliveryTime: "5 business days", features: ["Full technical audit", "Prioritized issue list", "Schema recommendations", "Implementation roadmap"] },
    ],
  },
  {
    categorySlug: "technical-seo",
    name: "SEO Implementation Sprint",
    slug: "seo-implementation-sprint",
    summary: "Fix technical SEO issues and improve search readiness.",
    description: "Implementation support for technical SEO fixes including schema markup, metadata cleanup, sitemap/robots updates, redirect mapping, and performance improvements. Scope and pricing negotiable over WhatsApp.",
    packages: [
      { name: "Sprint Package", slug: "seo-implementation-sprint-package", priceCents: 75000, billingType: "one_time", deliveryTime: "15 business days", features: ["Technical fixes", "Schema implementation", "Redirect plan", "QA and reporting"] },
    ],
  },
  {
    categorySlug: "app-testing",
    name: "Android App Testing",
    slug: "android-app-testing",
    summary: "Device testing, crash triage, and release validation for Android apps.",
    description: "Practical Android testing for APK/AAB releases, device compatibility, crash reproduction, UX issues, performance checks, and store-readiness validation. Project-based engagement — contact us on WhatsApp.",
    packages: [
      { name: "Release QA", slug: "android-release-qa", priceCents: 45000, billingType: "one_time", deliveryTime: "7 business days", features: ["Smoke test suite", "Crash/bug report", "Device compatibility notes", "Release recommendation"] },
    ],
  },
  {
    categorySlug: "app-testing",
    name: "App Store Launch Support",
    slug: "app-store-launch-support",
    summary: "Listing, testing, and submission support for mobile launches.",
    description: "Support for preparing Android app releases: metadata review, screenshot checklist, policy checks, testing notes, and launch QA. Custom scope available on WhatsApp.",
    packages: [
      { name: "Launch Pack", slug: "app-launch-pack", priceCents: 60000, billingType: "one_time", deliveryTime: "10 business days", features: ["Listing checklist", "Policy review", "Test report", "Submission support"] },
    ],
  },
  {
    categorySlug: "software-development",
    name: "POS Software Development",
    slug: "pos-software-development",
    summary: "Custom point-of-sale systems for retail, food, and service businesses.",
    description: "Discovery and development of custom POS software including billing, inventory, receipts, reports, roles, offline support planning, and integrations. Project-based — we improve your business presence with a system built around your workflow.",
    packages: [
      { name: "POS Discovery", slug: "pos-discovery", priceCents: 80000, billingType: "one_time", deliveryTime: "5 business days", features: ["Workflow mapping", "Feature scope", "Technical proposal", "Delivery estimate"] },
      { name: "POS MVP Build", slug: "pos-mvp-build", priceCents: 350000, billingType: "one_time", deliveryTime: "Custom", features: ["MVP implementation", "Admin panel", "Billing workflow", "Deployment support"] },
    ],
  },
  {
    categorySlug: "software-development",
    name: "Business Automation",
    slug: "business-automation",
    summary: "Automate repetitive workflows across orders, reporting, and operations.",
    description: "Custom automation for lead routing, order workflows, reporting, notifications, integrations, and internal operations. Project-based scope confirmed over WhatsApp.",
    packages: [
      { name: "Automation Sprint", slug: "automation-sprint", priceCents: 120000, billingType: "one_time", deliveryTime: "15 business days", features: ["Workflow audit", "Automation build", "Integration support", "Documentation"] },
    ],
  },
  {
    categorySlug: "software-development",
    name: "Website Development",
    slug: "website-development",
    summary: "High-performance marketing websites and web applications.",
    description: "Custom website and web app development with modern UI, CMS/admin options, SEO foundations, analytics, and deployment support. Project-based — discuss your scope on WhatsApp.",
    packages: [
      { name: "Business Website", slug: "business-website-package", priceCents: 180000, billingType: "one_time", deliveryTime: "20 business days", features: ["Custom design", "Responsive build", "SEO basics", "Launch support"] },
      { name: "Web App MVP", slug: "web-app-mvp", priceCents: 450000, billingType: "one_time", deliveryTime: "Custom", features: ["Product scope", "MVP development", "Auth/accounts", "Deployment support"] },
    ],
  },
];
