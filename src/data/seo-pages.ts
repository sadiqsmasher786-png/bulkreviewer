import { buildProgrammaticPages } from "./seo/generate";

export type SeoPageFamily = "solution" | "tool" | "glossary" | "template" | "compare" | "answer" | "cost";

export type SeoSection = {
  heading: string;
  body: string;
  bullets?: string[];
};

export type SeoFaq = {
  q: string;
  a: string;
};

export type SeoPage = {
  family: SeoPageFamily;
  path: string;
  params: Record<string, string>;
  title: string;
  description: string;
  h1: string;
  intro: string;
  updatedAt: string;
  updatedLabel: string;
  linkedServiceSlugs: string[];
  sections: SeoSection[];
  faqs: SeoFaq[];
  related: { href: string; label: string }[];
  ctaTitle: string;
  ctaText: string;
  ctaHref: string;
  ctaWhatsappMessage: string;
};

const UPDATED_AT = "2027-01-02T00:00:00.000Z";
const UPDATED_LABEL = "January 2027";
const REVIEW_SERVICE_HREF = "/services/buy-google-reviews";

function solutionPage(input: {
  industry: string;
  industryLabel: string;
  websiteSlug: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  sections: SeoSection[];
  faqs: SeoFaq[];
  related?: { href: string; label: string }[];
  ctaTitle: string;
  ctaText: string;
  ctaWhatsappMessage: string;
}): SeoPage {
  const path = `/solutions/${input.industry}/google-review-growth`;
  return {
    family: "solution",
    path,
    params: { industry: input.industry, service: "google-review-growth" },
    title: input.title,
    description: input.description,
    h1: input.h1,
    intro: input.intro,
    updatedAt: UPDATED_AT,
    updatedLabel: UPDATED_LABEL,
    linkedServiceSlugs: [input.websiteSlug, "buy-google-reviews", "google-maps-setup", "local-seo-growth"],
    sections: input.sections,
    faqs: input.faqs,
    related: input.related ?? [
      { href: "/google-reviews", label: "Google Review Growth Packages" },
      { href: "/tools/review-score-calculator", label: "Free Review Score Calculator" },
      { href: `/services/${input.websiteSlug}`, label: `${input.industryLabel} Website Package` },
      { href: "/guides/google-reviews-local-seo", label: "Google Reviews and Local SEO Guide" },
    ],
    ctaTitle: input.ctaTitle,
    ctaText: input.ctaText,
    ctaHref: REVIEW_SERVICE_HREF,
    ctaWhatsappMessage: input.ctaWhatsappMessage,
  };
}

const SOLUTION_PAGES: SeoPage[] = [
  solutionPage({
    industry: "restaurants",
    industryLabel: "Restaurant",
    websiteSlug: "restaurant-website",
    title: "Restaurant Google Review Growth System | Real Customer Reviews",
    description: "Help diners find your restaurant on Google Maps with QR table stands, WhatsApp follow ups, and Google Business Profile cleanup for real reviews.",
    h1: "Google Review Growth System for Restaurants",
    intro: "Diners compare Google Maps ratings, food photos, and recent reviews before they choose where to eat. Our review system helps real guests leave honest reviews while your team keeps serving customers.",
    sections: [
      {
        heading: "Why restaurants lose diners on Google Maps",
        body: "A strong kitchen still sits below weaker rivals when the Google Business Profile has the wrong cuisine categories, old hours, or too few recent reviews. Diners sort by rating and recency before they open your menu.",
        bullets: [
          "Missing or wrong cuisine categories hide you from near me searches",
          "Old reviews make active restaurants look closed or inconsistent",
          "Fake review schemes can remove reviews and show a public warning on your profile",
        ],
      },
      {
        heading: "How the restaurant review system works",
        body: "We combine table touchpoints with polite digital follow ups sent to real guests. The goal is steady review velocity that looks natural and stays compliant with Google policies.",
        bullets: [
          "QR review cards for tables, menus, counters, and takeaway bags",
          "WhatsApp and SMS request templates for bookings, delivery, and walk ins",
          "Google Business Profile cleanup for categories, photos, hours, and menu links",
        ],
      },
      {
        heading: "What you can launch first",
        body: "Start with the $10 Google Maps Setup to fix profile problems, then move to the Starter or Growth Review System when you are ready for QR materials and follow up flows.",
      },
    ],
    faqs: [
      {
        q: "Are these reviews from real restaurant guests?",
        a: "Yes. Reviews come from your genuine dine in, takeaway, or delivery customers who choose to share honest feedback.",
      },
      {
        q: "Is this safe for my Google Business Profile?",
        a: "Yes. We do not use bots, fake accounts, paid reviews, or review gating. Every guest gets a fair invitation to leave an honest review.",
      },
      {
        q: "How fast will we see new reviews?",
        a: "Most restaurants see the first wave of new customer reviews within 5 to 7 days after QR materials go live and the first follow up batch is sent.",
      },
      {
        q: "Do I need new hardware or a new POS?",
        a: "No. We can work with your existing booking form, order sheet, or WhatsApp Business number. QR cards and message templates are ready to use.",
      },
      {
        q: "Can we start small before a bigger package?",
        a: "Yes. Start with the $10 Google Maps Setup or the $300 Starter Review System, then expand after you see the first results.",
      },
    ],
    ctaTitle: "Ready to grow real restaurant reviews?",
    ctaText: "Start with the $10 Google Maps Setup or request the Starter Review System for QR materials and follow up templates.",
    ctaWhatsappMessage: "Hi BulkReviewer, I run a restaurant and want help growing real Google Maps reviews.",
  }),
  solutionPage({
    industry: "clinics",
    industryLabel: "Clinic",
    websiteSlug: "clinic-website",
    title: "Clinic Google Review Growth System | Trust Patient Reviews",
    description: "Help patients choose your clinic on Google Maps with compliant review requests, profile cleanup, and clear local SEO signals for healthcare trust.",
    h1: "Google Review Growth System for Clinics",
    intro: "Patients check Google before they book. A clean profile, recent reviews, and fast answers help your clinic look trustworthy before the first call.",
    sections: [
      {
        heading: "Why clinics need steady review flow",
        body: "Medical decisions feel risky, so patients read several reviews before they trust a clinic. A profile with few recent reviews pushes people toward rivals even when your care quality is strong.",
        bullets: [
          "Correct categories and services help you appear for treatment near me searches",
          "Recent reviews reduce doubt about wait times, staff, and cleanliness",
          "Polite follow ups after visits keep review activity steady without pressure",
        ],
      },
      {
        heading: "How the clinic review system works",
        body: "We set up direct review links, QR cards for reception and after visit messages, and simple WhatsApp or SMS templates that ask real patients for honest feedback.",
        bullets: [
          "Reception QR cards and discharge message templates",
          "Google Business Profile cleanup for services, hours, and contact details",
          "Owner reply templates that keep responses calm and professional",
        ],
      },
      {
        heading: "What you can launch first",
        body: "Begin with the $10 Google Maps Setup to confirm your profile is correct, then add the Starter Review System for QR materials and request templates.",
      },
    ],
    faqs: [
      {
        q: "Can we ask patients for reviews?",
        a: "Yes, when the request is fair and honest. We invite every patient to share their real experience and we never filter who may leave a review.",
      },
      {
        q: "Is this compliant with healthcare advertising rules?",
        a: "We focus on review collection and profile accuracy. We do not publish patient stories, before and after claims, or medical promises.",
      },
      {
        q: "How do we handle sensitive patient feedback?",
        a: "Private feedback can be routed to your team before a public review is posted. Public replies stay short, calm, and non clinical.",
      },
      {
        q: "What if our clinic has several locations?",
        a: "We can start with one location, then roll the same system to other branches with separate review links and reports.",
      },
      {
        q: "How fast can we start?",
        a: "The Google Maps Setup is ready in 1 to 2 business days. Review systems are usually live within 3 to 7 days depending on materials.",
      },
    ],
    ctaTitle: "Ready to build patient trust on Google?",
    ctaText: "Start with the $10 Google Maps Setup or request a clinic review system with QR cards and follow up templates.",
    ctaWhatsappMessage: "Hi BulkReviewer, I run a clinic and want help growing real Google reviews.",
  }),
  solutionPage({
    industry: "salons",
    industryLabel: "Salon",
    websiteSlug: "salon-website",
    title: "Salon Google Review Growth System | More Bookings From Maps",
    description: "Grow real Google reviews for your salon with table QR cards, booking follow ups, and profile cleanup that turns searchers into appointments.",
    h1: "Google Review Growth System for Salons",
    intro: "Salon clients book with their eyes and their phones. Fresh photos, clear services, and recent reviews help your salon stand out in local search.",
    sections: [
      {
        heading: "Why salons stall on Google Maps",
        body: "Clients compare ratings, photos, and opening hours in seconds. If your profile looks empty or outdated, even great stylists lose bookings to nearby rivals.",
        bullets: [
          "Old photos and missing services make it hard to trust your work",
          "Few recent reviews make busy salons look inactive",
          "Wrong categories hide you from hair, nails, and beauty near me searches",
        ],
      },
      {
        heading: "How the salon review system works",
        body: "We place QR cards at reception, mirrors, and checkout, then send polite follow ups after appointments through WhatsApp or SMS.",
        bullets: [
          "QR cards for reception, mirrors, and product counters",
          "Follow up templates for bookings, color services, and bridal clients",
          "Google Business Profile cleanup for services, photos, and hours",
        ],
      },
      {
        heading: "What you can launch first",
        body: "Fix the basics with the $10 Google Maps Setup, then add the Starter Review System for QR materials and request templates.",
      },
    ],
    faqs: [
      {
        q: "Can we ask clients after every appointment?",
        a: "Yes. A short polite message after the visit works best. We keep the wording friendly and never pressure clients for a perfect rating.",
      },
      {
        q: "Will this help bookings or only ratings?",
        a: "Both. Better reviews improve trust, and profile cleanup helps more people find your services in local search.",
      },
      {
        q: "Do you support bridal or package bookings?",
        a: "Yes. We can tailor follow up messages for bridal trials, packages, and regular appointments.",
      },
      {
        q: "What if a client leaves a bad review?",
        a: "We help you reply calmly and invite the client to share details privately so you can fix the issue.",
      },
      {
        q: "How much does it cost to start?",
        a: "Start with the $10 Google Maps Setup or the $300 Starter Review System, then scale after you see results.",
      },
    ],
    ctaTitle: "Ready to fill more salon chairs?",
    ctaText: "Start with the $10 Google Maps Setup or request QR cards and follow up templates for your salon.",
    ctaWhatsappMessage: "Hi BulkReviewer, I run a salon and want help growing real Google reviews.",
  }),
  solutionPage({
    industry: "hotels",
    industryLabel: "Hotel",
    websiteSlug: "hotel-website",
    title: "Hotel Google Review Growth System | More Direct Bookings",
    description: "Help travelers trust your hotel on Google Maps with compliant review requests, profile cleanup, and local SEO signals that support direct bookings.",
    h1: "Google Review Growth System for Hotels",
    intro: "Travelers read reviews before they book. A strong Google profile with recent honest reviews helps your hotel win direct bookings and reduce reliance on commissions.",
    sections: [
      {
        heading: "Why hotels need review velocity",
        body: "Guests compare several properties in minutes. Recent reviews, clear amenities, and accurate hours help your hotel look active and reliable in local search.",
        bullets: [
          "Correct categories and amenities improve visibility for hotel near me searches",
          "Recent reviews answer questions about cleanliness, staff, and check in",
          "Steady review flow looks natural and protects your profile from suspicion",
        ],
      },
      {
        heading: "How the hotel review system works",
        body: "We set up review links for guest messages, QR cards for reception and rooms, and templates for post stay follow ups through WhatsApp or SMS.",
        bullets: [
          "Post stay message templates for WhatsApp and SMS",
          "QR cards for reception, rooms, and breakfast areas",
          "Google Business Profile cleanup for amenities, photos, and policies",
        ],
      },
      {
        heading: "What you can launch first",
        body: "Start with the $10 Google Maps Setup to fix profile basics, then add the Starter Review System for guest follow ups and QR materials.",
      },
    ],
    faqs: [
      {
        q: "Can we ask guests for reviews after checkout?",
        a: "Yes. A polite post stay message works well. We invite honest feedback and never offer rewards for positive reviews.",
      },
      {
        q: "Does this help direct bookings?",
        a: "It helps. Better reviews improve trust, and a clean profile supports direct traffic instead of only relying on third party channels.",
      },
      {
        q: "Can you handle multiple room types or locations?",
        a: "Yes. We can set up separate review flows for properties or room categories while keeping reporting simple.",
      },
      {
        q: "What about negative guest feedback?",
        a: "We help you respond professionally and route private concerns to your team before they become public disputes.",
      },
      {
        q: "How fast can we start?",
        a: "The Google Maps Setup is ready in 1 to 2 business days. Review systems are usually live within 3 to 7 days.",
      },
    ],
    ctaTitle: "Ready to win more direct hotel bookings?",
    ctaText: "Start with the $10 Google Maps Setup or request a hotel review system with guest follow ups.",
    ctaWhatsappMessage: "Hi BulkReviewer, I run a hotel and want help growing real Google reviews.",
  }),
  solutionPage({
    industry: "real-estate",
    industryLabel: "Real Estate",
    websiteSlug: "real-estate-website",
    title: "Real Estate Google Review Growth System | Agent Trust",
    description: "Help buyers and sellers trust your real estate brand on Google Maps with compliant review requests, profile cleanup, and local SEO support.",
    h1: "Google Review Growth System for Real Estate",
    intro: "Property decisions are high value and emotional. Recent reviews and a clean profile help buyers and sellers trust your brand before they call.",
    sections: [
      {
        heading: "Why real estate needs visible trust",
        body: "Clients compare agents and agencies by reviews, response speed, and local knowledge. A thin profile makes even strong teams look less credible.",
        bullets: [
          "Correct categories help you appear for realtor and agency near me searches",
          "Recent reviews answer questions about communication and follow through",
          "Steady review flow supports trust without looking manufactured",
        ],
      },
      {
        heading: "How the real estate review system works",
        body: "We set up direct review links, QR materials for offices and open houses, and polite follow up templates for buyers, sellers, and landlords.",
        bullets: [
          "QR cards for offices, open houses, and sign boards",
          "Follow up templates for buyers, sellers, tenants, and landlords",
          "Google Business Profile cleanup for services, areas, and contact details",
        ],
      },
      {
        heading: "What you can launch first",
        body: "Fix the basics with the $10 Google Maps Setup, then add the Starter Review System for office QR cards and request templates.",
      },
    ],
    faqs: [
      {
        q: "Can we ask past clients for reviews?",
        a: "Yes. Past clients can receive a polite invitation to share their real experience. We never pressure anyone for a positive rating.",
      },
      {
        q: "Does this work for agents and agencies?",
        a: "Yes. We can support a single agent, a team, or a multi location agency with separate review links and reports.",
      },
      {
        q: "Can you help with service area pages too?",
        a: "Yes. Local SEO support can add location pages and citation cleanup so your profile matches the areas you serve.",
      },
      {
        q: "What if a review mentions a transaction problem?",
        a: "We help you reply calmly and invite the client to share details privately so your team can resolve it.",
      },
      {
        q: "How much does it cost to start?",
        a: "Start with the $10 Google Maps Setup or the $300 Starter Review System, then expand after you see results.",
      },
    ],
    ctaTitle: "Ready to build trust with property clients?",
    ctaText: "Start with the $10 Google Maps Setup or request QR cards and follow up templates for your real estate brand.",
    ctaWhatsappMessage: "Hi BulkReviewer, I work in real estate and want help growing real Google reviews.",
  }),
  solutionPage({
    industry: "construction",
    industryLabel: "Construction",
    websiteSlug: "construction-website",
    title: "Construction Google Review Growth System | Contractor Trust",
    description: "Help homeowners trust your construction business on Google Maps with compliant review requests, profile cleanup, and local SEO support.",
    h1: "Google Review Growth System for Construction",
    intro: "Homeowners risk a lot when they hire a contractor. Recent reviews and a clear profile help your business look reliable before the first quote.",
    sections: [
      {
        heading: "Why contractors need visible proof",
        body: "Construction work is expensive and personal. Clients look for recent reviews, clear service areas, and fast responses before they trust a builder or renovator.",
        bullets: [
          "Correct categories help you appear for builder, roofer, and contractor near me searches",
          "Recent reviews answer questions about punctuality, cleanup, and communication",
          "Steady review flow supports trust without looking manufactured",
        ],
      },
      {
        heading: "How the construction review system works",
        body: "We set up direct review links, QR cards for site offices and vehicles, and follow up templates for completed jobs and repeat clients.",
        bullets: [
          "QR cards for site offices, vehicles, and invoices",
          "Follow up templates for completed jobs, quotes, and maintenance visits",
          "Google Business Profile cleanup for services, service areas, and photos",
        ],
      },
      {
        heading: "What you can launch first",
        body: "Start with the $10 Google Maps Setup to fix profile basics, then add the Starter Review System for site QR cards and request templates.",
      },
    ],
    faqs: [
      {
        q: "Can we ask clients after a job is finished?",
        a: "Yes. A polite message after handover works well. We invite honest feedback and never offer rewards for positive reviews.",
      },
      {
        q: "Does this help with service area searches?",
        a: "Yes. Profile cleanup and local SEO support help you appear for the areas you actually serve.",
      },
      {
        q: "Can you handle multiple crews or locations?",
        a: "Yes. We can set up separate review flows for teams, branches, or service areas while keeping reporting simple.",
      },
      {
        q: "What if a client leaves a bad review?",
        a: "We help you reply calmly and invite the client to share details privately so your team can fix the issue.",
      },
      {
        q: "How much does it cost to start?",
        a: "Start with the $10 Google Maps Setup or the $300 Starter Review System, then expand after you see results.",
      },
    ],
    ctaTitle: "Ready to win more construction jobs?",
    ctaText: "Start with the $10 Google Maps Setup or request QR cards and follow up templates for your contracting business.",
    ctaWhatsappMessage: "Hi BulkReviewer, I run a construction business and want help growing real Google reviews.",
  }),
  solutionPage({
    industry: "schools",
    industryLabel: "School",
    websiteSlug: "school-website",
    title: "School Google Review Growth System | Parent Trust",
    description: "Help parents trust your school on Google Maps with compliant review requests, profile cleanup, and local SEO signals for admissions.",
    h1: "Google Review Growth System for Schools",
    intro: "Parents read reviews before they choose a school. A clean profile and recent honest feedback help your school look safe, active, and worth visiting.",
    sections: [
      {
        heading: "Why schools need visible trust",
        body: "Admissions decisions are emotional and high stakes. Parents compare ratings, photos, and recent comments before they book a visit or call the office.",
        bullets: [
          "Correct categories help you appear for school and academy near me searches",
          "Recent reviews answer questions about staff, safety, and communication",
          "Steady review flow supports trust without looking manufactured",
        ],
      },
      {
        heading: "How the school review system works",
        body: "We set up review links for parent meetings, open days, and after term messages, plus templates for WhatsApp or SMS follow ups.",
        bullets: [
          "QR cards for reception, open days, and parent meetings",
          "Follow up templates for admissions, events, and term ends",
          "Google Business Profile cleanup for programs, hours, and contact details",
        ],
      },
      {
        heading: "What you can launch first",
        body: "Start with the $10 Google Maps Setup to fix profile basics, then add the Starter Review System for parent follow ups and QR materials.",
      },
    ],
    faqs: [
      {
        q: "Can we ask parents for reviews?",
        a: "Yes. A polite invitation after open days or parent meetings works well. We invite honest feedback and never pressure families.",
      },
      {
        q: "Does this help admissions?",
        a: "It helps. Better reviews improve trust, and a clean profile supports more qualified inquiries.",
      },
      {
        q: "Can you handle multiple campuses?",
        a: "Yes. We can set up separate review flows for campuses or programs while keeping reporting simple.",
      },
      {
        q: "What if a parent leaves a bad review?",
        a: "We help you reply calmly and invite the parent to share details privately so your team can resolve it.",
      },
      {
        q: "How much does it cost to start?",
        a: "Start with the $10 Google Maps Setup or the $300 Starter Review System, then expand after you see results.",
      },
    ],
    ctaTitle: "Ready to build parent trust?",
    ctaText: "Start with the $10 Google Maps Setup or request QR cards and follow up templates for your school.",
    ctaWhatsappMessage: "Hi BulkReviewer, I run a school and want help growing real Google reviews.",
  }),
  solutionPage({
    industry: "gyms",
    industryLabel: "Gym",
    websiteSlug: "gym-website",
    title: "Gym Google Review Growth System | More Signups",
    description: "Help members choose your gym on Google Maps with compliant review requests, profile cleanup, and local SEO signals that drive signups.",
    h1: "Google Review Growth System for Gyms",
    intro: "Gym members choose based on atmosphere, results, and trust. Recent reviews and a clean profile help more people walk through your door.",
    sections: [
      {
        heading: "Why gyms need review proof",
        body: "Fitness decisions are personal. Prospective members read reviews about trainers, equipment, and community before they commit to a membership.",
        bullets: [
          "Correct categories help you appear for gym and fitness center near me searches",
          "Recent reviews answer questions about cleanliness, trainers, and class quality",
          "Steady review flow supports trust without looking manufactured",
        ],
      },
      {
        heading: "How the gym review system works",
        body: "We set up review links for member check ins, class exits, and after trial sessions, plus templates for WhatsApp or SMS follow ups.",
        bullets: [
          "QR cards for reception, lockers, and class exits",
          "Follow up templates for trials, memberships, and challenges",
          "Google Business Profile cleanup for classes, hours, and amenities",
        ],
      },
      {
        heading: "What you can launch first",
        body: "Start with the $10 Google Maps Setup to fix profile basics, then add the Starter Review System for member follow ups and QR materials.",
      },
    ],
    faqs: [
      {
        q: "Can we ask members for reviews?",
        a: "Yes. A polite message after a trial or class works well. We invite honest feedback and never pressure members for a perfect rating.",
      },
      {
        q: "Does this help memberships or class signups?",
        a: "Both. Better reviews improve trust, and a clean profile helps more people discover your gym in local search.",
      },
      {
        q: "Can you handle multiple locations?",
        a: "Yes. We can set up separate review flows for branches while keeping reporting simple.",
      },
      {
        q: "What if a member leaves a bad review?",
        a: "We help you reply calmly and invite the member to share details privately so your team can fix the issue.",
      },
      {
        q: "How much does it cost to start?",
        a: "Start with the $10 Google Maps Setup or the $300 Starter Review System, then expand after you see results.",
      },
    ],
    ctaTitle: "Ready to fill more gym memberships?",
    ctaText: "Start with the $10 Google Maps Setup or request QR cards and follow up templates for your gym.",
    ctaWhatsappMessage: "Hi BulkReviewer, I run a gym and want help growing real Google reviews.",
  }),
  solutionPage({
    industry: "automotive",
    industryLabel: "Automotive",
    websiteSlug: "automotive-website",
    title: "Automotive Google Review Growth System | Service Trust",
    description: "Help car owners trust your workshop on Google Maps with compliant review requests, profile cleanup, and local SEO support.",
    h1: "Google Review Growth System for Automotive",
    intro: "Car owners choose workshops by reviews, prices, and trust. A clean profile and recent feedback help your garage win more service jobs.",
    sections: [
      {
        heading: "Why automotive shops need visible proof",
        body: "Car repair is expensive and stressful. Clients look for recent reviews about honesty, pricing, and turnaround before they hand over keys.",
        bullets: [
          "Correct categories help you appear for mechanic, garage, and detailing near me searches",
          "Recent reviews answer questions about pricing, communication, and quality",
          "Steady review flow supports trust without looking manufactured",
        ],
      },
      {
        heading: "How the automotive review system works",
        body: "We set up review links for service check outs, waiting areas, and follow up messages, plus templates for WhatsApp or SMS.",
        bullets: [
          "QR cards for reception, waiting areas, and invoices",
          "Follow up templates for service, repairs, and detailing",
          "Google Business Profile cleanup for services, hours, and contact details",
        ],
      },
      {
        heading: "What you can launch first",
        body: "Start with the $10 Google Maps Setup to fix profile basics, then add the Starter Review System for workshop QR cards and request templates.",
      },
    ],
    faqs: [
      {
        q: "Can we ask customers after service?",
        a: "Yes. A polite message after pickup works well. We invite honest feedback and never pressure customers for a perfect rating.",
      },
      {
        q: "Does this help service bookings?",
        a: "Yes. Better reviews improve trust, and a clean profile helps more drivers find your workshop in local search.",
      },
      {
        q: "Can you handle multiple bays or locations?",
        a: "Yes. We can set up separate review flows for locations or service teams while keeping reporting simple.",
      },
      {
        q: "What if a customer leaves a bad review?",
        a: "We help you reply calmly and invite the customer to share details privately so your team can fix the issue.",
      },
      {
        q: "How much does it cost to start?",
        a: "Start with the $10 Google Maps Setup or the $300 Starter Review System, then expand after you see results.",
      },
    ],
    ctaTitle: "Ready to win more service jobs?",
    ctaText: "Start with the $10 Google Maps Setup or request QR cards and follow up templates for your automotive business.",
    ctaWhatsappMessage: "Hi BulkReviewer, I run an automotive business and want help growing real Google reviews.",
  }),
  solutionPage({
    industry: "professional-services",
    industryLabel: "Professional Services",
    websiteSlug: "professional-services-website",
    title: "Professional Services Google Review Growth System | Client Trust",
    description: "Help clients trust your firm on Google Maps with compliant review requests, profile cleanup, and local SEO support for consultants and agencies.",
    h1: "Google Review Growth System for Professional Services",
    intro: "Clients hire firms they trust. Recent reviews and a clear profile help consultants, lawyers, accountants, and agencies win more projects.",
    sections: [
      {
        heading: "Why professional firms need review proof",
        body: "Services are intangible, so clients rely on reputation. Reviews answer questions about communication, delivery, and value before the first call.",
        bullets: [
          "Correct categories help you appear for consultant, agency, and accountant near me searches",
          "Recent reviews answer questions about responsiveness and results",
          "Steady review flow supports trust without looking manufactured",
        ],
      },
      {
        heading: "How the professional services review system works",
        body: "We set up review links for project close outs, meetings, and follow up messages, plus templates for WhatsApp or SMS.",
        bullets: [
          "QR cards for offices, meetings, and invoices",
          "Follow up templates for projects, retainers, and referrals",
          "Google Business Profile cleanup for services, areas, and credentials",
        ],
      },
      {
        heading: "What you can launch first",
        body: "Start with the $10 Google Maps Setup to fix profile basics, then add the Starter Review System for client follow ups and QR materials.",
      },
    ],
    faqs: [
      {
        q: "Can we ask clients for reviews?",
        a: "Yes. A polite message after a project or meeting works well. We invite honest feedback and never pressure clients for a perfect rating.",
      },
      {
        q: "Does this work for consultants and agencies?",
        a: "Yes. We can support solo consultants, small firms, and multi location agencies with separate review links and reports.",
      },
      {
        q: "Can you help with case studies or credentials?",
        a: "Yes. Profile cleanup can highlight services and credentials, while review systems build ongoing trust signals.",
      },
      {
        q: "What if a client leaves a bad review?",
        a: "We help you reply calmly and invite the client to share details privately so your team can resolve it.",
      },
      {
        q: "How much does it cost to start?",
        a: "Start with the $10 Google Maps Setup or the $300 Starter Review System, then expand after you see results.",
      },
    ],
    ctaTitle: "Ready to build client trust?",
    ctaText: "Start with the $10 Google Maps Setup or request QR cards and follow up templates for your professional services firm.",
    ctaWhatsappMessage: "Hi BulkReviewer, I run a professional services firm and want help growing real Google reviews.",
  }),
];

export const SEO_PAGES: SeoPage[] = [
  ...SOLUTION_PAGES,
  ...buildProgrammaticPages(new Set(SOLUTION_PAGES.map((page) => page.path))),
];

export function getSeoPageByPath(path: string): SeoPage | undefined {
  return SEO_PAGES.find((page) => page.path === path);
}

export function getSeoPagesByFamily(family: SeoPageFamily): SeoPage[] {
  return SEO_PAGES.filter((page) => page.family === family);
}
