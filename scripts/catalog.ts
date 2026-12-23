export const CATALOG = [
  {
    categorySlug: "review-growth",
    name: "Buy Google Reviews",
    slug: "buy-google-reviews",
    summary: "Buy Google reviews from $12 each. Orders over 50 reviews drop to $10 each and orders over 100 reviews drop to $9 each. Verified accounts, gradual delivery over 7 to 14 days, 24/7 support.",
    description: "Buy Google reviews to boost your Google Business Profile visibility. Pricing is simple and tiered: $12 per review for up to 50 reviews, $10 per review for 51 to 100 reviews, and $9 per review for orders over 100 reviews. Our verified reviewers help you rank higher in local search results and Google Maps, driving more customers to your business. Every package includes verified Google accounts, gradual delivery over 7 to 14 days, and 24/7 customer support. No upfront payment required. Order securely online or chat with us on WhatsApp or Telegram.",
    packages: [
      { name: "25 Google Reviews", slug: "google-reviews-25", priceCents: 30000, billingType: "one_time", deliveryTime: "7 to 14 days", features: ["25 verified Google reviews", "$12 per review, $300 total", "Gradual delivery over 7 to 14 days", "Verified Google accounts", "24/7 customer support"] },
      { name: "50 Google Reviews", slug: "google-reviews-50", priceCents: 60000, billingType: "one_time", deliveryTime: "7 to 14 days", features: ["50 verified Google reviews", "$12 per review, $600 total", "Gradual delivery over 7 to 14 days", "Verified Google accounts", "24/7 customer support", "Priority support"] },
      { name: "100 Google Reviews", slug: "google-reviews-100", priceCents: 100000, billingType: "one_time", deliveryTime: "7 to 14 days", features: ["100 verified Google reviews", "$10 per review, $1,000 total", "Gradual delivery over 7 to 14 days", "Verified Google accounts", "24/7 customer support", "Priority support"] },
      { name: "150 Google Reviews", slug: "google-reviews-150", priceCents: 135000, billingType: "one_time", deliveryTime: "7 to 14 days", features: ["150 verified Google reviews", "$9 per review, $1,350 total", "Gradual delivery over 7 to 14 days", "Verified Google accounts", "24/7 customer support", "Dedicated account manager"] },
    ],
  },
  {
    categorySlug: "review-growth",
    name: "Google Review Growth",
    slug: "google-review-growth",
    summary: "Pay per result Google review growth at $12 per unique verified review.",
    description: "We grow your Google review profile with real customers through compliant funnels, review links, QR placements, and follow up flows. Pricing is performance based: $12 for every unique verified Google review we deliver for your business. Packages are negotiable for volume, so contact us on WhatsApp to discuss your target.",
    packages: [
      { name: "Google Reviews Starter", slug: "google-reviews-starter", priceCents: 1200, billingType: "performance", deliveryTime: "Ongoing", features: ["$12 per unique verified Google review", "Review link + QR setup", "Post service follow up flow", "Weekly progress report", "No fake or incentivized reviews"] },
      { name: "Google Reviews Growth", slug: "google-reviews-growth", priceCents: 1200, billingType: "performance", deliveryTime: "Ongoing", features: ["Everything in Starter", "Multi location support", "Review response management", "Monthly reputation report", "Volume discounts negotiable"] },
    ],
  },
  {
    categorySlug: "review-growth",
    name: "Multi-Platform Review Growth",
    slug: "multi-platform-review-growth",
    summary: "Performance-based reviews for Google, Trustpilot, Yelp & Facebook.",
    description: "Project-based reputation growth across Google, Trustpilot, Yelp, and Facebook. We charge per unique verified review delivered, with volume-based rates negotiable over WhatsApp. All work follows each platform's review policies. No fake reviews, no purchased accounts.",
    packages: [
      { name: "Trustpilot Reviews", slug: "trustpilot-reviews", priceCents: 1600, billingType: "performance", deliveryTime: "Ongoing", features: ["$16 per unique verified Trustpilot review", "Business profile optimization", "Review funnel setup", "Progress reporting"] },
      { name: "Yelp Reviews", slug: "yelp-reviews", priceCents: 1600, billingType: "performance", deliveryTime: "Ongoing", features: ["$16 per unique verified Yelp review", "Profile cleanup guidance", "Customer follow-up flow", "Monthly summary"] },
      { name: "Facebook Reviews", slug: "facebook-reviews", priceCents: 1600, billingType: "performance", deliveryTime: "Ongoing", features: ["$16 per unique verified Facebook review", "Page review link setup", "Follow-up templates", "Reporting dashboard"] },
    ],
  },
  {
    categorySlug: "review-growth",
    name: "Review Monitoring & Response",
    slug: "review-monitoring-response",
    summary: "Monitor reviews and respond professionally across key platforms.",
    description: "A managed reputation workflow for monitoring customer reviews, drafting compliant responses, tracking sentiment, and improving review operations without fake engagement. This is a project based service, so contact us on WhatsApp for a custom scope.",
    packages: [
      { name: "Review Care Plan", slug: "review-care-plan", priceCents: 0, billingType: "custom_quote", deliveryTime: "Custom", features: ["Review monitoring", "Response management", "Sentiment tracking", "Monthly summary report", "Custom pricing over WhatsApp"] },
    ],
  },
  {
    categorySlug: "technical-seo",
    name: "Technical SEO Audit",
    slug: "technical-seo-audit",
    summary: "Find crawl, speed, indexation, schema, and canonical issues.",
    description: "A technical SEO audit covering robots, sitemaps, canonicals, structured data, page speed, mobile usability, and indexation blockers. This is a project based service and the final scope is confirmed on WhatsApp.",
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
    description: "Practical Android testing for APK/AAB releases, device compatibility, crash reproduction, UX issues, performance checks, and store-readiness validation. This is a project based engagement, so contact us on WhatsApp.",
    packages: [
      { name: "Release QA", slug: "android-release-qa", priceCents: 2000, billingType: "one_time", deliveryTime: "16 business days", features: ["Smoke test suite", "Crash/bug report", "Device compatibility notes", "Release recommendation"] },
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
    description: "Discovery and development of custom POS software including billing, inventory, receipts, reports, roles, offline support planning, and integrations. This is a project based service and we improve your business presence with a system built around your workflow.",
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
    name: "App Development",
    slug: "app-development",
    summary: "Custom web apps, mobile apps, and business software built around your idea.",
    description: "We design and build apps of every type: web applications, Android and iOS mobile apps, Progressive Web Apps, admin dashboards, APIs, and integrations. Every project starts with a clear scope, honest timeline, and fixed or milestone based pricing. Share your idea on WhatsApp or Telegram and we will recommend the right package.",
    packages: [
      { name: "Web Application", slug: "web-application-package", priceCents: 150000, billingType: "one_time", deliveryTime: "30 business days", features: ["Custom web app build", "Responsive UI", "Accounts and dashboard", "Deployment support", "30 days post launch support"] },
      { name: "Mobile App", slug: "mobile-app-package", priceCents: 300000, billingType: "one_time", deliveryTime: "45 business days", features: ["Android and iOS app", "Native or cross platform build", "Backend and API", "App store submission support", "45 days post launch support"] },
      { name: "Custom Business App", slug: "custom-business-app", priceCents: 800000, billingType: "one_time", deliveryTime: "Custom", features: ["Full discovery and architecture", "Multi module build", "Integrations and automations", "Team training", "Dedicated project manager"] },
    ],
  },
  {
    categorySlug: "software-development",
    name: "Assignment & Project Assistance",
    slug: "assignment-project-assistance",
    summary: "Academic assignments, course projects, and technical projects delivered on time.",
    description: "We help students and professionals complete assignments, course projects, mini projects, final year projects, and technical builds across programming, web development, databases, and related subjects. Every order is scoped, priced upfront, and delivered with documentation. Message us on WhatsApp or Telegram with your requirements and deadline for a quote.",
    packages: [
      { name: "Single Assignment", slug: "single-assignment", priceCents: 4000, billingType: "one_time", deliveryTime: "3 to 5 days", features: ["One assignment or mini task", "Clean documented code or writeup", "One revision included", "Deadline focused delivery"] },
      { name: "Course Project", slug: "course-project-package", priceCents: 12000, billingType: "one_time", deliveryTime: "7 to 10 days", features: ["Full course project build", "Source code and documentation", "Two revisions included", "Setup and run guide"] },
      { name: "Final Year / Thesis Project", slug: "final-year-project", priceCents: 40000, billingType: "one_time", deliveryTime: "Custom", features: ["End to end project delivery", "Documentation and report", " viva or demo support", "Multiple revisions included"] },
    ],
  },
  {
    categorySlug: "software-development",
    name: "Website Development",
    slug: "website-development",
    summary: "High-performance marketing websites and web applications.",
    description: "Custom website and web app development with modern UI, CMS/admin options, SEO foundations, analytics, and deployment support. This is a project based service, so discuss your scope on WhatsApp.",
    packages: [
      { name: "Business Website", slug: "business-website-package", priceCents: 180000, billingType: "one_time", deliveryTime: "20 business days", features: ["Custom design", "Responsive build", "SEO basics", "Launch support"] },
      { name: "Web App MVP", slug: "web-app-mvp", priceCents: 450000, billingType: "one_time", deliveryTime: "Custom", features: ["Product scope", "MVP development", "Auth/accounts", "Deployment support"] },
    ],
  },
];
