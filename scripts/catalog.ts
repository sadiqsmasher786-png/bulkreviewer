type CatalogPackage = {
  name: string;
  slug: string;
  priceCents: number;
  billingType: string;
  deliveryTime: string;
  features: string[];
};

type CatalogItem = {
  categorySlug: string;
  name: string;
  slug: string;
  summary: string;
  description: string;
  packages: CatalogPackage[];
};

const BASE_SITE_FEATURES = [
  "Mobile-first responsive design",
  "SSL security and fast page load optimization",
  "On-page SEO fundamentals and Google Maps embed where relevant",
  "Prefilled WhatsApp and Telegram contact buttons",
  "Post-launch handover and support",
];

type VerticalTier = {
  name: string;
  priceCents: number;
  deliveryTime: string;
  features: string[];
  quoteOnly?: boolean;
};

type VerticalConfig = {
  slug: string;
  name: string;
  industry: string;
  summary: string;
  description: string;
  starter: VerticalTier;
  business: VerticalTier;
  pro?: VerticalTier;
};

function websiteVertical(cfg: VerticalConfig): CatalogItem {
  const packages: CatalogPackage[] = [
    {
      name: cfg.starter.name,
      slug: `${cfg.slug}-starter`,
      priceCents: cfg.starter.priceCents,
      billingType: "one_time",
      deliveryTime: cfg.starter.deliveryTime,
      features: [...cfg.starter.features, ...BASE_SITE_FEATURES],
    },
    {
      name: cfg.business.name,
      slug: `${cfg.slug}-business`,
      priceCents: cfg.business.priceCents,
      billingType: "one_time",
      deliveryTime: cfg.business.deliveryTime,
      features: [...cfg.business.features, ...BASE_SITE_FEATURES],
    },
  ];
  if (cfg.pro) {
    packages.push({
      name: cfg.pro.name,
      slug: `${cfg.slug}-pro`,
      priceCents: cfg.pro.priceCents,
      billingType: cfg.pro.quoteOnly ? "custom_quote" : "one_time",
      deliveryTime: cfg.pro.deliveryTime,
      features: [...cfg.pro.features, ...BASE_SITE_FEATURES],
    });
  }
  return {
    categorySlug: "website-packages",
    name: cfg.name,
    slug: cfg.slug,
    summary: cfg.summary,
    description: cfg.description,
    packages,
  };
}

const WEBSITE_VERTICALS: CatalogItem[] = [
  websiteVertical({
    slug: "restaurant-website",
    name: "Restaurant Website Design",
    industry: "restaurant",
    summary: "Commission-free WhatsApp ordering, fast HTML menus, and local Google Maps SEO for restaurants and cafes.",
    description: "A dedicated restaurant website puts your live menu on Google Search, routes direct orders to WhatsApp or checkout with zero commission, and makes table bookings effortless on mobile. Choose a Starter Menu Site, a full Restaurant Business Site with local SEO, or Restaurant Pro with online ordering and multi-branch support. Message us on WhatsApp or Telegram for a quote.",
    starter: {
      name: "Starter Menu Site",
      priceCents: 35000,
      deliveryTime: "3 to 5 days",
      features: [
        "One-page categorized HTML menu (no slow PDFs)",
        "Opening hours and interactive Google Maps embed",
        "One-tap WhatsApp order and call buttons",
      ],
    },
    business: {
      name: "Restaurant Business Site",
      priceCents: 65000,
      deliveryTime: "7 to 10 days",
      features: [
        "Multi-page menu with dish categories and pricing",
        "Online order inquiry and table contact forms",
        "Google Maps embed and customer reviews showcase",
        "Local restaurant on-page SEO targeting",
      ],
    },
    pro: {
      name: "Restaurant Pro",
      priceCents: 120000,
      deliveryTime: "10 to 18 days",
      features: [
        "Full online ordering cart flow (COD or card prep)",
        "Table reservation request system",
        "Multi-location branch pages",
        "Restaurant JSON-LD structured data and SEO blog",
      ],
    },
  }),
  websiteVertical({
    slug: "hotel-website",
    name: "Hotel & Resort Website Design",
    industry: "hotel or resort",
    summary: "Drive direct commission-free room bookings with fast room galleries, inquiry flows, and local search visibility.",
    description: "Stop paying 15-25% OTA commissions on every booking. A professional hotel website showcases rooms, amenities, and location, then converts visitors into direct bookings via WhatsApp, Telegram, or an inquiry form. Packages range from a $500 showcase site to a $1,800 multilingual booking-ready platform. Get a quote on WhatsApp or Telegram.",
    starter: {
      name: "Hotel Starter",
      priceCents: 50000,
      deliveryTime: "3 to 5 days",
      features: [
        "Room showcase and core amenities overview",
        "High-speed compressed photo gallery",
        "Location map and direct WhatsApp booking inquiry",
      ],
    },
    business: {
      name: "Hotel Business",
      priceCents: 90000,
      deliveryTime: "7 to 12 days",
      features: [
        "Dedicated room type pages with rates and policies",
        "Structured room booking inquiry flow",
        "Guest testimonials and nearby attractions section",
        "Local hotel SEO and Google Maps setup",
      ],
    },
    pro: {
      name: "Hotel Pro",
      priceCents: 180000,
      deliveryTime: "14 to 21 days",
      features: [
        "Booking engine integration preparation",
        "Multi-room and seasonal rate layouts",
        "Multilingual-ready page architecture",
        "Full Hotel JSON-LD SEO and Google Business setup",
      ],
    },
  }),
  websiteVertical({
    slug: "ecommerce-website",
    name: "E-commerce & Online Store Development",
    industry: "online store",
    summary: "Fast mobile storefronts with cart checkout, COD or Stripe payments, and SEO-ready product pages.",
    description: "Launch a fast online store built for direct sales: product categories, shopping cart, cash on delivery or Stripe checkout, order notifications, and product schema markup so your items can appear in Google Shopping results. Packages from $600 for up to 25 products to custom Pro builds for large catalogs. Message us on WhatsApp or Telegram for a quote.",
    starter: {
      name: "Store Starter",
      priceCents: 60000,
      deliveryTime: "5 to 8 days",
      features: [
        "Up to 25 products with clean category pages",
        "Shopping cart with COD, WhatsApp, or Stripe checkout",
        "Order confirmation notifications",
      ],
    },
    business: {
      name: "Store Business",
      priceCents: 120000,
      deliveryTime: "10 to 15 days",
      features: [
        "Up to 150 products with search and filters",
        "Payment gateway and shipping rules setup",
        "Product schema markup and SEO category pages",
      ],
    },
    pro: {
      name: "Store Pro",
      priceCents: 250000,
      deliveryTime: "Custom",
      quoteOnly: true,
      features: [
        "Unlimited catalog with admin inventory dashboard",
        "Promo codes, customer accounts, and analytics",
        "Core Web Vitals speed tuning and conversion tracking",
        "From $2,500 depending on catalog size and integrations",
      ],
    },
  }),
  websiteVertical({
    slug: "clinic-website",
    name: "Clinic & Dental Website Design",
    industry: "clinic or dental practice",
    summary: "Build patient trust and capture appointment bookings directly from local Google searches.",
    description: "A modern clinic website builds instant trust with patients: treatment pages, doctor profiles, opening hours, Google Maps, and one-tap WhatsApp appointment booking. Local healthcare SEO helps you rank for the treatments people search for in your city. Packages from $500. Get a quote on WhatsApp or Telegram.",
    starter: {
      name: "Clinic Starter",
      priceCents: 50000,
      deliveryTime: "4 to 6 days",
      features: [
        "Core treatments list and lead doctor profile",
        "Clinic hours, Google Maps embed, and click-to-call",
        "Direct WhatsApp appointment booking button",
      ],
    },
    business: {
      name: "Clinic Business",
      priceCents: 90000,
      deliveryTime: "8 to 12 days",
      features: [
        "Dedicated treatment and specialty pages",
        "Online appointment request form with notifications",
        "Verified patient reviews and local clinic SEO",
      ],
    },
    pro: {
      name: "Clinic Pro",
      priceCents: 150000,
      deliveryTime: "12 to 18 days",
      features: [
        "Multi-doctor directory and multi-branch support",
        "Patient intake forms and insurance/FAQ sections",
        "Medical SEO blog and local schema markup",
      ],
    },
  }),
  websiteVertical({
    slug: "salon-website",
    name: "Salon & Spa Website Design",
    industry: "salon or spa",
    summary: "Showcase treatments, transparent service pricing, and instant mobile appointment booking.",
    description: "A clean salon and spa website turns Instagram browsers into booked appointments: categorized service menus with prices, visual galleries, team showcases, and WhatsApp booking links that work in one tap. Packages from $400 with local SEO included. Message us on WhatsApp or Telegram for a quote.",
    starter: {
      name: "Salon Starter",
      priceCents: 40000,
      deliveryTime: "3 to 5 days",
      features: [
        "Categorized service and pricing menu",
        "Photo gallery and Google Maps embed",
        "Instant WhatsApp appointment link",
      ],
    },
    business: {
      name: "Salon Business",
      priceCents: 75000,
      deliveryTime: "6 to 10 days",
      features: [
        "Dedicated treatment pages and stylist showcase",
        "Online appointment request form",
        "Client reviews and local salon SEO",
      ],
    },
    pro: {
      name: "Salon Pro",
      priceCents: 120000,
      deliveryTime: "10 to 15 days",
      features: [
        "Online booking calendar integration",
        "Bridal/spa packages and gift voucher pages",
        "Google review funnel and SEO articles",
      ],
    },
  }),
  websiteVertical({
    slug: "real-estate-website",
    name: "Real Estate Website Development",
    industry: "real estate agency",
    summary: "Showcase verified listings, capture qualified buyer leads, and rank for neighborhood searches.",
    description: "A real estate website is a lead machine: searchable property listings, detailed property pages with galleries, agent profiles, and WhatsApp lead routing that sends every inquiry straight to the right agent. Rank for city and neighborhood searches with area SEO pages. Packages from $600. Get a quote on WhatsApp or Telegram.",
    starter: {
      name: "Agency Starter",
      priceCents: 60000,
      deliveryTime: "4 to 7 days",
      features: [
        "Agency profile and featured properties showcase",
        "Direct WhatsApp and Telegram property inquiry",
        "Office location map and agent contact block",
      ],
    },
    business: {
      name: "Agency Business",
      priceCents: 110000,
      deliveryTime: "10 to 15 days",
      features: [
        "Searchable property listings with filters",
        "Dedicated property detail pages with galleries",
        "Neighborhood SEO landing pages and agent profiles",
      ],
    },
    pro: {
      name: "Real Estate Pro",
      priceCents: 200000,
      deliveryTime: "Custom",
      quoteOnly: true,
      features: [
        "Admin listing management dashboard",
        "Interactive map-based property discovery",
        "Programmatic city/area SEO architecture and lead routing",
        "From $2,000 depending on listing volume and portal features",
      ],
    },
  }),
  websiteVertical({
    slug: "construction-website",
    name: "Construction & Contractor Website Design",
    industry: "construction or contractor company",
    summary: "Turn local project searches into estimate requests with portfolio galleries and service-area SEO.",
    description: "Contractors win work from their website: project portfolios with before/after photos, dedicated service pages, trust badges, quote request forms, and service-area SEO pages that rank for 'near me' searches in every city you cover. Packages from $450. Message us on WhatsApp or Telegram for a quote.",
    starter: {
      name: "Contractor Starter",
      priceCents: 45000,
      deliveryTime: "4 to 6 days",
      features: [
        "Core services overview and licensing/trust badges",
        "Completed project photo gallery",
        "Direct WhatsApp estimate button and service area map",
      ],
    },
    business: {
      name: "Contractor Business",
      priceCents: 85000,
      deliveryTime: "8 to 12 days",
      features: [
        "Dedicated service pages and before/after portfolios",
        "Structured project estimate request form",
        "Local contractor SEO and client testimonials",
      ],
    },
    pro: {
      name: "Construction Pro",
      priceCents: 140000,
      deliveryTime: "12 to 18 days",
      features: [
        "Multi-city service area SEO landing pages",
        "Downloadable company profile PDF section",
        "Lead tracking dashboard and project case studies",
      ],
    },
  }),
  websiteVertical({
    slug: "school-website",
    name: "School & Academy Website Design",
    industry: "school or training academy",
    summary: "Streamline student admissions, course discovery, and parent communication with a professional site.",
    description: "Schools and academies need a website that answers every parent's question before they call: programs, fees, faculty, admissions process, campus location, and news. Capture admission inquiries through structured forms and rank locally for course searches. Packages from $500. Get a quote on WhatsApp or Telegram.",
    starter: {
      name: "Academy Starter",
      priceCents: 50000,
      deliveryTime: "5 to 7 days",
      features: [
        "Programs overview and admissions requirements",
        "Campus Google Maps embed and hours",
        "WhatsApp admissions inquiry button",
      ],
    },
    business: {
      name: "Academy Business",
      priceCents: 95000,
      deliveryTime: "8 to 14 days",
      features: [
        "Dedicated course and department pages",
        "Online admission inquiry form and faculty profiles",
        "Announcements/events section and local SEO",
      ],
    },
    pro: {
      name: "School Pro",
      priceCents: 160000,
      deliveryTime: "14 to 21 days",
      features: [
        "Downloadable prospectus and fee structure pages",
        "Parent/student portal integration prep",
        "Full education SEO blog and structured schema",
      ],
    },
  }),
  websiteVertical({
    slug: "professional-services-website",
    name: "Professional Services Website Design",
    industry: "law, accounting, or consulting firm",
    summary: "Credibility-focused websites for lawyers, accountants, and consultants that convert visitors into paid consultations.",
    description: "Professional firms sell trust. A well-built website presents your practice areas, credentials, case results, and team clearly, then converts visitors into consultation bookings through contact forms and WhatsApp. Packages from $450 with local SEO. Message us on WhatsApp or Telegram for a quote.",
    starter: {
      name: "Practice Starter",
      priceCents: 45000,
      deliveryTime: "4 to 6 days",
      features: [
        "Practice areas overview and credentials",
        "Team/partner profiles and contact form",
        "WhatsApp and Telegram consultation CTAs",
      ],
    },
    business: {
      name: "Firm Business",
      priceCents: 85000,
      deliveryTime: "8 to 12 days",
      features: [
        "Dedicated service pages per practice area",
        "Case results/testimonials and consultation booking",
        "Local SEO and Google Business Profile setup",
      ],
    },
    pro: {
      name: "Firm Pro",
      priceCents: 150000,
      deliveryTime: "12 to 18 days",
      features: [
        "Resource library and insights articles",
        "Multi-partner profiles and schema markup",
        "Lead qualification funnel and intake forms",
      ],
    },
  }),
  websiteVertical({
    slug: "gym-website",
    name: "Gym & Fitness Studio Website Design",
    industry: "gym or fitness studio",
    summary: "Class schedules, membership plans, and instant trial-pass booking that fills your floor.",
    description: "Gyms and fitness studios need a website that answers 'what classes, when, how much, and how do I try it?' in under 30 seconds: class schedules, membership comparison, trainer profiles, and a WhatsApp trial-pass button that turns browsers into walk-ins. Packages from $400. Get a quote on WhatsApp or Telegram.",
    starter: {
      name: "Studio Starter",
      priceCents: 40000,
      deliveryTime: "3 to 5 days",
      features: [
        "Class schedule and membership plans overview",
        "Location map and facilities gallery",
        "WhatsApp free trial pass button",
      ],
    },
    business: {
      name: "Studio Business",
      priceCents: 75000,
      deliveryTime: "6 to 10 days",
      features: [
        "Trainer profiles and membership comparison tables",
        "Free trial request form with notifications",
        "Client transformations gallery and local SEO",
      ],
    },
    pro: {
      name: "Fitness Pro",
      priceCents: 125000,
      deliveryTime: "10 to 15 days",
      features: [
        "Class booking integration and timetables",
        "Transformation gallery and nutrition/blog section",
        "Full local SEO and Google review funnel",
      ],
    },
  }),
  websiteVertical({
    slug: "automotive-website",
    name: "Automotive & Car Services Website Design",
    industry: "auto repair or car services business",
    summary: "Service booking, vehicle showcase, and local SEO that fills your service bays.",
    description: "Auto businesses need a website that builds trust fast: clear service menus, repair categories, before/after galleries, transparent pricing hints, and WhatsApp estimate buttons that capture service bookings and test-drive inquiries. Packages from $450. Message us on WhatsApp or Telegram for a quote.",
    starter: {
      name: "Auto Starter",
      priceCents: 45000,
      deliveryTime: "4 to 6 days",
      features: [
        "Services overview and operating hours",
        "Google Maps embed and click-to-call",
        "WhatsApp estimate and booking button",
      ],
    },
    business: {
      name: "Auto Business",
      priceCents: 85000,
      deliveryTime: "8 to 12 days",
      features: [
        "Service booking form and repair catalog pages",
        "Vehicle showcase or portfolio gallery",
        "Customer reviews and local automotive SEO",
      ],
    },
    pro: {
      name: "Auto Pro",
      priceCents: 150000,
      deliveryTime: "12 to 18 days",
      features: [
        "Searchable vehicle inventory or repair booking system",
        "Multi-location service area pages",
        "Lead tracking and SEO content blog",
      ],
    },
  }),
  websiteVertical({
    slug: "travel-website",
    name: "Travel & Tour Agency Website Design",
    industry: "travel or tour agency",
    summary: "Tour package showcase, destination pages, and custom-trip request forms that book travelers directly.",
    description: "Travel agencies win on visuals and trust: categorized tour packages, destination guides, itinerary highlights, testimonials, and custom trip request forms that turn browsers into booked travelers without OTA commissions. Packages from $500 with travel SEO. Get a quote on WhatsApp or Telegram.",
    starter: {
      name: "Agency Starter",
      priceCents: 50000,
      deliveryTime: "4 to 7 days",
      features: [
        "Tour packages showcase and itinerary highlights",
        "Destinations gallery and testimonials",
        "WhatsApp booking inquiry button",
      ],
    },
    business: {
      name: "Travel Business",
      priceCents: 95000,
      deliveryTime: "8 to 14 days",
      features: [
        "Categorized destination pages with details",
        "Custom trip request form with notifications",
        "Travel blog section and local SEO",
      ],
    },
    pro: {
      name: "Travel Pro",
      priceCents: 180000,
      deliveryTime: "14 to 21 days",
      features: [
        "Dynamic package filtering and seasonal offers",
        "Multi-currency display and booking prep",
        "Full travel SEO content and schema markup",
      ],
    },
  }),
  websiteVertical({
    slug: "portfolio-website",
    name: "Portfolio & Personal Brand Website",
    industry: "freelancer or personal brand",
    summary: "A fast, sharp digital portfolio that turns browsers into clients, speaking gigs, and collaborations.",
    description: "Freelancers, consultants, and creatives need a portfolio that loads instantly and makes hiring you obvious: featured work, case studies, testimonials, blog articles, and direct WhatsApp/Telegram contact. Packages from $300. Message us on WhatsApp or Telegram for a quote.",
    starter: {
      name: "Portfolio Starter",
      priceCents: 30000,
      deliveryTime: "2 to 4 days",
      features: [
        "Bio, skills, and featured work showcase",
        "Resume/CV download and social links",
        "Direct WhatsApp and Telegram inquiry buttons",
      ],
    },
    business: {
      name: "Personal Brand Pro",
      priceCents: 60000,
      deliveryTime: "5 to 8 days",
      features: [
        "Dedicated case study pages and articles blog",
        "Lead capture form and booking link integration",
        "Personal brand SEO and Open Graph optimization",
      ],
    },
  }),
];

const ANDROID_APP_SERVICES: CatalogItem[] = [
  {
    categorySlug: "android-apps",
    name: "Android App Development",
    slug: "android-app-development",
    summary: "Native Android apps for startups, restaurants, hotels, and stores — from $1,500 MVPs to custom ordering and booking apps.",
    description: "We design and build Android apps that put your business in your customers' pockets: native apps with backend APIs, user accounts, push notifications, and Google Play Store launch support. Choose an MVP app from $1,500, a full Business Android App at $3,000, or a custom Food Delivery / Hotel Booking app suite quoted on WhatsApp or Telegram.",
    packages: [
      {
        name: "MVP Android App",
        slug: "mvp-android-app",
        priceCents: 150000,
        billingType: "one_time",
        deliveryTime: "2 to 4 weeks",
        features: [
          "Single-platform native Android app (Kotlin)",
          "Core user flows and user authentication",
          "Backend API and database connection",
          "Google Play Store build and submission prep",
        ],
      },
      {
        name: "Business Android App",
        slug: "business-android-app",
        priceCents: 300000,
        billingType: "one_time",
        deliveryTime: "4 to 6 weeks",
        features: [
          "Complete customer-facing Android app",
          "User accounts, profiles, and push notifications",
          "Web admin dashboard to manage content and orders",
          "Analytics, crash reporting, and Play Store release",
        ],
      },
      {
        name: "Food Delivery / Hotel Booking App",
        slug: "food-delivery-booking-app",
        priceCents: 0,
        billingType: "custom_quote",
        deliveryTime: "6 to 10 weeks",
        features: [
          "Customer app: menu or rooms, cart or booking, live status",
          "Owner/kitchen or front-desk management panel",
          "COD, WhatsApp, or online payment gateway integration",
          "Central admin dashboard and full Play Store launch",
          "Starting at $4,500 — final quote on WhatsApp or Telegram",
        ],
      },
      {
        name: "Custom E-commerce & Marketplace App",
        slug: "custom-android-app",
        priceCents: 0,
        billingType: "custom_quote",
        deliveryTime: "Custom",
        features: [
          "Multi-vendor or custom workflow Android app",
          "Payment gateways and real-time sync",
          "Custom API architecture and database design",
          "Full QA, Play Store launch, and handover",
          "Typically $5,000 to $8,000+ — quoted per scope",
        ],
      },
      {
        name: "App Maintenance Retainer",
        slug: "app-maintenance-retainer",
        priceCents: 0,
        billingType: "custom_quote",
        deliveryTime: "Monthly",
        features: [
          "Android SDK and Google Play policy updates",
          "Crash monitoring and priority bug fixes",
          "Minor UI and feature updates each month",
          "Direct WhatsApp and Telegram support channel",
          "From $350/month — scope confirmed on WhatsApp",
        ],
      },
      {
        name: "Add-On: Play Store Release QA",
        slug: "play-store-release-qa",
        priceCents: 2000,
        billingType: "one_time",
        deliveryTime: "24 to 48 hours",
        features: [
          "App bundle and permissions check",
          "Google Play policy compliance checklist",
          "Store listing readiness review",
        ],
      },
      {
        name: "Add-On: Google Play Launch Pack",
        slug: "google-play-launch-pack",
        priceCents: 60000,
        billingType: "one_time",
        deliveryTime: "5 to 7 days",
        features: [
          "Store screenshots and feature graphic design",
          "ASO-optimized app title and description",
          "Closed testing compliance setup",
          "Production submission and review support",
        ],
      },
    ],
  },
];

const AI_AUTOMATION_SERVICES: CatalogItem[] = [
  {
    categorySlug: "ai-automation",
    name: "AI Chatbot & WhatsApp Assistant",
    slug: "ai-chatbot",
    summary: "AI chatbots that answer customers 24/7 on your website and WhatsApp — trained on your menu, services, and FAQs, from $400 setup.",
    description: "Never lose a customer to slow replies again. Our AI chatbots answer questions, capture leads, take orders and booking inquiries, and hand off to a human when needed — on your website, WhatsApp, or both. Train it on your menu, services, pricing, and FAQs so answers are always accurate. Packages from $400 one time, with custom AI agents quoted on WhatsApp or Telegram.",
    packages: [
      {
        name: "Website AI Chatbot",
        slug: "website-ai-chatbot",
        priceCents: 40000,
        billingType: "one_time",
        deliveryTime: "5 to 7 days",
        features: [
          "Chat widget embedded on your website",
          "Trained on your content, services, and FAQs",
          "Lead capture and contact form handoff",
          "Human takeover when a visitor needs you",
        ],
      },
      {
        name: "WhatsApp AI Assistant",
        slug: "whatsapp-ai-assistant",
        priceCents: 80000,
        billingType: "one_time",
        deliveryTime: "7 to 10 days",
        features: [
          "Everything in Website AI Chatbot",
          "Auto-replies on your business WhatsApp number",
          "Menu or service aware answers for restaurants, hotels, clinics",
          "Order and booking inquiry capture with notifications",
          "Conversation log and lead export",
        ],
      },
      {
        name: "AI Agent Pro",
        slug: "ai-agent-pro",
        priceCents: 0,
        billingType: "custom_quote",
        deliveryTime: "Custom",
        features: [
          "Multi-channel: website, WhatsApp, Telegram, Instagram DM",
          "CRM and calendar integration",
          "Automated booking, ordering, and follow-up flows",
          "Custom knowledge base and brand voice training",
          "Quoted per channel and workflow on WhatsApp or Telegram",
        ],
      },
    ],
  },
  {
    categorySlug: "ai-automation",
    name: "AI Business Automation",
    slug: "ai-business-automation",
    summary: "Automate lead replies, follow-ups, reports, and repetitive work with AI — sprints from $600, retainers from $400/mo.",
    description: "Put your repetitive operations on autopilot: AI-qualified leads, automated follow-up sequences, document and report processing, smart notifications, and integrations across the tools you already use. Starts with an automation sprint from $600, or an ongoing AI operations retainer quoted on WhatsApp or Telegram.",
    packages: [
      {
        name: "AI Lead Automation Sprint",
        slug: "ai-lead-automation-sprint",
        priceCents: 60000,
        billingType: "one_time",
        deliveryTime: "10 business days",
        features: [
          "AI lead qualification and scoring",
          "Automated follow-up message sequences",
          "CRM or spreadsheet sync",
          "Lead routing to WhatsApp or email",
          "Setup documentation and handover",
        ],
      },
      {
        name: "AI Workflow Automation",
        slug: "ai-workflow-automation",
        priceCents: 120000,
        billingType: "one_time",
        deliveryTime: "15 business days",
        features: [
          "Document and invoice processing automation",
          "Automated reports and dashboards",
          "Smart notifications and alerts",
          "Integrations with your existing tools",
          "Workflow audit and implementation plan",
        ],
      },
      {
        name: "AI Operations Retainer",
        slug: "ai-operations-retainer",
        priceCents: 0,
        billingType: "custom_quote",
        deliveryTime: "Monthly",
        features: [
          "Ongoing AI agent management and tuning",
          "Knowledge base and prompt updates",
          "New automation builds each month",
          "Performance reporting and recommendations",
          "From $400/month — scope confirmed on WhatsApp or Telegram",
        ],
      },
    ],
  },
  {
    categorySlug: "ai-automation",
    name: "Custom AI Integration",
    slug: "custom-ai-integration",
    summary: "Custom AI builds for unique workflows: discovery sprint from $500, full integrations quoted per scope.",
    description: "When off-the-shelf tools do not fit, we design and build custom AI integrations: document understanding, data extraction, internal copilots, and AI features inside your web or mobile apps. Every project starts with a fixed-price discovery sprint so you know exactly what it will take before committing.",
    packages: [
      {
        name: "AI Discovery Sprint",
        slug: "ai-discovery-sprint",
        priceCents: 50000,
        billingType: "one_time",
        deliveryTime: "5 business days",
        features: [
          "Workflow and data audit",
          "AI feasibility assessment",
          "Architecture and cost proposal",
          "Fixed build estimate and timeline",
        ],
      },
      {
        name: "Custom AI Build",
        slug: "custom-ai-build",
        priceCents: 0,
        billingType: "custom_quote",
        deliveryTime: "Custom",
        features: [
          "Custom AI features inside web or mobile apps",
          "Document processing and data extraction",
          "Internal AI copilots for your team",
          "API and third-party integrations",
          "Quoted per scope on WhatsApp or Telegram",
        ],
      },
    ],
  },
];

const SEO_GROWTH_SERVICES: CatalogItem[] = [
  {
    categorySlug: "technical-seo",
    name: "Restaurant & Hotel Local SEO",
    slug: "restaurant-hotel-local-seo",
    summary: "Rank menus, dishes, and rooms on Google Maps and local search with a $300 done-for-you local SEO setup.",
    description: "Built specifically for restaurants, cafes, hotels, and resorts: we optimize your Google Business Profile for menu and room keywords, implement Restaurant or Hotel JSON-LD schema, set up a direct Google review link and QR funnel, and tune your pages for 'near me' searches. One time $300. Pair it with any website package or order standalone on WhatsApp or Telegram.",
    packages: [
      {
        name: "Hospitality Local SEO Setup",
        slug: "hospitality-local-seo-setup",
        priceCents: 30000,
        billingType: "one_time",
        deliveryTime: "4 to 6 days",
        features: [
          "Menu dish and room amenity keyword mapping",
          "Google Business Profile photo, menu, and attribute optimization",
          "Restaurant or Hotel JSON-LD structured data",
          "Direct Google review link and QR code funnel setup",
          "NAP consistency check across key directories",
        ],
      },
      {
        name: "Monthly SEO & Social Retainer",
        slug: "monthly-seo-social-retainer",
        priceCents: 0,
        billingType: "custom_quote",
        deliveryTime: "Monthly",
        features: [
          "2 to 4 SEO-targeted articles or area pages per month",
          "Weekly Google Business Profile updates and posts",
          "Monthly Search Console ranking and traffic report",
          "Optional social content calendar on the $600 scale tier",
          "From $300/month — scope confirmed on WhatsApp or Telegram",
        ],
      },
    ],
  },
];

const CONTENT_WRITING_SERVICES: CatalogItem[] = [
  {
    categorySlug: "content-writing",
    name: "SEO Content Writing",
    slug: "seo-content-writing",
    summary: "SEO blog articles and content plans written to rank on Google and convert readers into customers.",
    description: "Professional content writing for businesses that want Google traffic and pages that sell. We research keywords, match search intent, write in your brand voice, and deliver articles optimized for both search engines and real readers. Every order includes meta titles, meta descriptions, internal link suggestions, and one revision round. Message us on WhatsApp or Telegram for a custom quote.",
    packages: [
      {
        name: "Blog Starter Pack",
        slug: "blog-starter-pack",
        priceCents: 24000,
        billingType: "one_time",
        deliveryTime: "10 business days",
        features: [
          "Keyword research and search intent mapping for your niche",
          "4 SEO blog posts of 800 to 1200 words each",
          "Meta title and meta description for every post",
          "Internal linking suggestions and FAQ answers where useful",
          "One revision round included",
        ],
      },
      {
        name: "Blog Growth Pack",
        slug: "blog-growth-pack",
        priceCents: 45000,
        billingType: "one_time",
        deliveryTime: "15 business days",
        features: [
          "Everything in the Blog Starter Pack",
          "8 SEO blog posts plus a 30 day content calendar",
          "Competitor content gap analysis",
          "Category and service page copy refresh recommendations",
          "Two revision rounds included",
        ],
      },
      {
        name: "Monthly Blog Retainer",
        slug: "monthly-blog-retainer",
        priceCents: 39900,
        billingType: "monthly",
        deliveryTime: "Monthly",
        features: [
          "4 SEO blog posts per month on a rolling calendar",
          "Keyword performance review and topic refresh each month",
          "Meta titles, descriptions, and internal links included",
          "Direct WhatsApp and Telegram support channel",
          "Cancel or pause any month",
        ],
      },
    ],
  },
  {
    categorySlug: "content-writing",
    name: "Website Copywriting",
    slug: "website-copywriting",
    summary: "Conversion focused copy for homepages, service pages, landing pages, and sales pages.",
    description: "Words decide whether a visitor stays or leaves. Our website copywriting service writes clear, persuasive copy for homepages, service pages, landing pages, and sales pages, built around your offer, your audience, and your goals. Every package includes headline options, CTA copy, and meta tags ready to publish. Message us on WhatsApp or Telegram to discuss your project.",
    packages: [
      {
        name: "Landing Page Copy",
        slug: "landing-page-copy",
        priceCents: 18000,
        billingType: "one_time",
        deliveryTime: "5 business days",
        features: [
          "Headline, subhead, and hero section copy",
          "Benefit led body sections and objection handling",
          "FAQ section and call to action copy",
          "Meta title and meta description included",
          "One revision round included",
        ],
      },
      {
        name: "Website Copy Package",
        slug: "website-copy-package",
        priceCents: 55000,
        billingType: "one_time",
        deliveryTime: "15 business days",
        features: [
          "Homepage, about, services, and contact page copy",
          "One additional landing or service page",
          "Conversion focused headlines and CTAs on every page",
          "Meta titles and descriptions for all pages",
          "Two revision rounds included",
        ],
      },
      {
        name: "Sales Page Copy",
        slug: "sales-page-copy",
        priceCents: 0,
        billingType: "custom_quote",
        deliveryTime: "Custom",
        features: [
          "Long form sales page built around your offer",
          "Story, proof, and objection handling sections",
          "Guarantee, pricing, and FAQ copy",
          "Two revision rounds included",
          "Quoted per project on WhatsApp or Telegram",
        ],
      },
    ],
  },
  {
    categorySlug: "content-writing",
    name: "Product Description Writing",
    slug: "product-description-writing",
    summary: "SEO product descriptions and category copy for online stores that need to rank and sell.",
    description: "For ecommerce stores, generic product copy kills conversions and rankings. We write unique, benefit focused product descriptions with natural keyword placement, plus category page copy that helps collections rank. Delivered in batches with consistent brand voice. Message us on WhatsApp or Telegram for a quote on your catalog size.",
    packages: [
      {
        name: "50 Product Descriptions",
        slug: "50-product-descriptions",
        priceCents: 22000,
        billingType: "one_time",
        deliveryTime: "7 business days",
        features: [
          "50 unique product descriptions of 120 to 200 words",
          "Natural keyword placement for product search",
          "Benefit focused copy with feature details",
          "Consistent brand voice across the batch",
          "One revision round included",
        ],
      },
      {
        name: "Ecommerce Copy Pack",
        slug: "ecommerce-copy-pack",
        priceCents: 48000,
        billingType: "one_time",
        deliveryTime: "15 business days",
        features: [
          "100 product descriptions",
          "10 category page descriptions with intro copy",
          "Meta titles and descriptions for priority pages",
          "Alt text suggestions for product images",
          "Two revision rounds included",
        ],
      },
      {
        name: "Monthly Product Copy",
        slug: "monthly-product-copy",
        priceCents: 0,
        billingType: "custom_quote",
        deliveryTime: "Monthly",
        features: [
          "Ongoing product and category copy for new listings",
          "Seasonal refresh of top selling product pages",
          "Consistent voice and keyword mapping",
          "Monthly delivery report",
          "Priced per catalog size on WhatsApp or Telegram",
        ],
      },
    ],
  },
  {
    categorySlug: "content-writing",
    name: "Content Writing Retainer",
    slug: "content-writing-retainer",
    summary: "A dedicated writer for your blog, website, and marketing channels on a monthly retainer.",
    description: "A content retainer gives your business a consistent publishing schedule without hiring in house. We assign a dedicated writer, build a monthly content calendar across your blog, website, and marketing channels, and deliver everything with SEO basics included. Scope and pricing are confirmed on WhatsApp or Telegram based on your volume.",
    packages: [
      {
        name: "Monthly Content Retainer",
        slug: "monthly-content-retainer",
        priceCents: 0,
        billingType: "custom_quote",
        deliveryTime: "Monthly",
        features: [
          "Dedicated writer assigned to your account",
          "Monthly content calendar across blog and website",
          "Blog posts, web copy updates, and channel content",
          "SEO basics on every piece: titles, headings, links",
          "Direct WhatsApp and Telegram support",
          "Custom scope and pricing confirmed on WhatsApp",
        ],
      },
    ],
  },
];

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
    categorySlug: "technical-seo",
    name: "Local SEO Growth",
    slug: "local-seo-growth",
    summary: "Google Business Profile, local pack, citations, and location page SEO.",
    description: "Local SEO for businesses that need to show up in Google Maps, the local pack, and nearby searches. We improve profile completeness, NAP consistency, citations, location pages, review workflows, and local content signals. This is a project based service and ongoing retainers are quoted on WhatsApp.",
    packages: [
      { name: "Local SEO Setup", slug: "local-seo-setup", priceCents: 25000, billingType: "one_time", deliveryTime: "10 business days", features: ["Google Business Profile optimization", "NAP consistency check", "Citation cleanup list", "Location page checklist", "Review link and QR setup", "30 day local SEO plan"] },
      { name: "Local SEO Growth Retainer", slug: "local-seo-growth-retainer", priceCents: 0, billingType: "custom_quote", deliveryTime: "Monthly", features: ["Ongoing citation work", "Local content support", "Review response workflow", "Competitor tracking", "Monthly local SEO report", "Custom pricing over WhatsApp"] },
    ],
  },
  {
    categorySlug: "technical-seo",
    name: "Google Maps Setup for Your Business",
    slug: "google-maps-setup",
    summary: "Get your business on Google Maps with a complete Google Business Profile setup for $10 one time per business. Categories, photos, hours, description, and verification support included.",
    description: "Get your business listed on Google Maps with a complete Google Business Profile setup for $10 one time payment per business. We create or claim your profile, pick the right primary and secondary categories, add your address, phone number, opening hours, website, service area, logo, cover photo, gallery images, and a keyword friendly description, then guide you through Google's verification until your listing is live. This is ideal for new shops, restaurants, clinics, salons, contractors, consultants, and service businesses that want to appear in local search and the map pack without the setup hassle. Order securely at checkout or message us on WhatsApp or Telegram with your business details and we will get you on the map.",
    packages: [
      { name: "Google Maps Setup", slug: "google-maps-setup-package", priceCents: 1000, billingType: "one_time", deliveryTime: "1 to 2 business days", features: ["Google Business Profile created or claimed", "Primary and secondary categories selected", "Address, phone, hours, and website added", "Service area or service list setup", "Logo, cover photo, and gallery images", "Keyword friendly business description", "Verification support until listing is live", "One time $10 payment, no subscription"] },
    ],
  },
  {
    categorySlug: "technical-seo",
    name: "Ecommerce SEO",
    slug: "ecommerce-seo",
    summary: "Product, collection, and category SEO for online stores.",
    description: "SEO for ecommerce sites covering product and collection templates, keyword mapping, structured data, internal linking, faceted navigation cleanup, and indexation controls. Scope is confirmed after a short store review on WhatsApp.",
    packages: [
      { name: "Store SEO Audit", slug: "store-seo-audit", priceCents: 40000, billingType: "one_time", deliveryTime: "7 business days", features: ["Technical ecommerce audit", "Keyword and template map", "Schema recommendations", "Indexation and filter issues", "Prioritized fix list"] },
      { name: "Ecommerce SEO Sprint", slug: "ecommerce-seo-sprint", priceCents: 90000, billingType: "one_time", deliveryTime: "20 business days", features: ["Metadata template rollout", "Product schema implementation", "Internal linking plan", "Redirect and canonical cleanup", "QA and reporting"] },
    ],
  },
  {
    categorySlug: "technical-seo",
    name: "Content & Blog SEO",
    slug: "content-blog-seo",
    summary: "Keyword research, topical maps, and SEO content production.",
    description: "Content led SEO support for blogs, service pages, and editorial sites. We build keyword clusters, content briefs, on page optimization plans, and publish ready SEO articles with internal links and metadata.",
    packages: [
      { name: "Content SEO Plan", slug: "content-seo-plan", priceCents: 20000, billingType: "one_time", deliveryTime: "5 business days", features: ["Keyword research", "Topical map", "30 day editorial calendar", "Content briefs", "Competitor gap notes"] },
      { name: "SEO Content Pack", slug: "seo-content-pack", priceCents: 60000, billingType: "one_time", deliveryTime: "15 business days", features: ["4 SEO optimized articles", "Meta titles and descriptions", "Internal link plan", "Schema recommendations", "Editorial QA"] },
    ],
  },
  {
    categorySlug: "technical-seo",
    name: "SEO Retainer",
    slug: "seo-retainer",
    summary: "Ongoing technical SEO, content, and reporting support.",
    description: "A monthly SEO retainer for teams that need continuous monitoring, content support, technical upkeep, and reporting. Scope and pricing are customized on WhatsApp based on site size and goals.",
    packages: [
      { name: "Monthly SEO Retainer", slug: "monthly-seo-retainer", priceCents: 0, billingType: "custom_quote", deliveryTime: "Monthly", features: ["Technical SEO monitoring", "Content and metadata support", "Reporting dashboard", "Priority fixes", "Custom scope over WhatsApp"] },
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
      { name: "Mobile App", slug: "mobile-app-package", priceCents: 150000, billingType: "one_time", deliveryTime: "45 business days", features: ["Android and iOS app", "Native or cross platform build", "Backend and API", "App store submission support", "45 days post launch support"] },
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
      { name: "Business Website", slug: "business-website-package", priceCents: 65000, billingType: "one_time", deliveryTime: "15 business days", features: ["Custom design and responsive build", "On page SEO setup", "Content writing for key pages", "Contact forms and WhatsApp button", "Launch support"] },
      { name: "Website + Infrastructure Bundle", slug: "website-infrastructure-bundle", priceCents: 85000, billingType: "one_time", deliveryTime: "20 business days", features: ["Everything in Business Website", "Domain registration and DNS setup", "Hosting and SSL certificate", "CDN caching and edge security", "Database and backups", "Monitoring and CI/CD pipeline"] },
      { name: "Web App MVP", slug: "web-app-mvp", priceCents: 450000, billingType: "one_time", deliveryTime: "Custom", features: ["Product scope", "MVP development", "Auth/accounts", "Deployment support"] },
    ],
  },
  {
    categorySlug: "social-media-growth",
    name: "Organic Social Growth",
    slug: "organic-social-growth",
    summary: "Organic profile SEO, content systems, and real audience growth for social accounts.",
    description: "We help social accounts grow through compliant organic methods: profile SEO, keyword optimization, content pillars, posting workflows, engagement routines, and monthly reporting. Packages are structured around follower or subscriber goals for Instagram, Facebook, TikTok, LinkedIn, X, and YouTube. No purchased followers, fake engagement, bots, sub4sub, or engagement pods. Follower and subscriber targets are goals, not guarantees.",
    packages: [
      { name: "Organic Growth — Up to 5K Followers", slug: "organic-growth-5k-followers", priceCents: 10000, billingType: "one_time", deliveryTime: "30 days", features: ["One account profile SEO and keyword optimization", "Content pillars and 30 day posting plan", "Caption, hashtag, and hook templates", "Engagement and community workflow", "Weekly progress report", "No purchased followers or fake engagement"] },
      { name: "Organic Growth — Up to 10K Followers", slug: "organic-growth-10k-followers", priceCents: 20000, billingType: "one_time", deliveryTime: "60 days", features: ["Everything in the 5K plan", "Deeper keyword and competitor research", "60 day content calendar", "Collaboration and outreach plan", "Bi weekly optimization reviews", "No purchased followers or fake engagement"] },
      { name: "YouTube Growth — Up to 1K Subscribers", slug: "youtube-growth-1k-subscribers", priceCents: 10000, billingType: "one_time", deliveryTime: "45 days", features: ["Channel SEO and keyword optimization", "Title, description, and thumbnail checklist", "Content calendar for 12 videos", "Community tab and Shorts strategy", "Subscriber conversion report", "No sub4sub or fake views"] },
      { name: "YouTube Growth — Up to 5K Subscribers", slug: "youtube-growth-5k-subscribers", priceCents: 20000, billingType: "one_time", deliveryTime: "90 days", features: ["Everything in the 1K plan", "Advanced keyword and niche research", "90 day upload and repurpose plan", "Collaboration outreach templates", "Monthly analytics review", "No sub4sub or fake views"] },
      { name: "Content Engine Setup", slug: "social-content-engine-setup", priceCents: 15000, billingType: "one_time", deliveryTime: "5 to 7 days", features: ["Brand voice and content pillars", "30 post caption bank", "Hashtag and keyword bank", "Posting schedule template", "Engagement reply templates", "Platform-specific checklist"] },
      { name: "Managed Organic Growth", slug: "managed-organic-social-growth", priceCents: 0, billingType: "custom_quote", deliveryTime: "Custom", features: ["Monthly organic growth retainer", "Multi account support", "Content production support", "Community management", "Custom reporting", "Quote on WhatsApp"] },
    ],
  },
  ...WEBSITE_VERTICALS,
  ...ANDROID_APP_SERVICES,
  ...AI_AUTOMATION_SERVICES,
  ...SEO_GROWTH_SERVICES,
  ...CONTENT_WRITING_SERVICES,
];
