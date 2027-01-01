import Link from "next/link";

type Offer = {
  badge: string;
  title: string;
  subtitle: string;
  cta: string;
  href: string;
};

const DEFAULT_OFFER: Offer = {
  badge: "Fixed pricing",
  title: "Need this done for your business without the hassle?",
  subtitle:
    "Get clear prices, fast delivery, and direct WhatsApp support from our team.",
  cta: "Browse all packages",
  href: "/services",
};

const OFFER_MAP: Record<string, Offer> = {
  reviews: {
    badge: "Free tool plus setup",
    title: "Want real Google reviews without risking your profile?",
    subtitle:
      "Use our free calculator, then we can set up a compliant review request system for your business.",
    cta: "Open review calculator",
    href: "/tools/review-score-calculator",
  },
  seo: {
    badge: "Fast start: $10",
    title: "Need your Google Business Profile fixed this week?",
    subtitle:
      "We set up categories, hours, photos, and local signals so nearby customers can find you.",
    cta: "Order Google Maps setup",
    href: "/checkout/google-maps-setup-package",
  },
  android: {
    badge: "Play Store ready: $20",
    title: "Stuck on Google Play release or closed testing?",
    subtitle:
      "Get a fast release QA check, or move to our full launch pack when you are ready.",
    cta: "Get Play Store QA",
    href: "/checkout/play-store-release-qa",
  },
  ai: {
    badge: "24/7 lead capture",
    title: "Want an assistant that answers customers while you work?",
    subtitle:
      "Website chatbots start at $400 and WhatsApp assistants start at $800.",
    cta: "View AI packages",
    href: "/services/ai-chatbot",
  },
  web: {
    badge: "Industry websites",
    title: "Ready for a website that brings in customers?",
    subtitle:
      "We build fast industry sites with booking, ordering, and local SEO built in.",
    cta: "View website packages",
    href: "/services/website-development",
  },
  social: {
    badge: "Organic growth",
    title: "Want steady content and audience growth?",
    subtitle:
      "We plan content, improve profiles, and help you grow on the platforms that matter.",
    cta: "View social growth",
    href: "/services/organic-social-growth",
  },
  software: {
    badge: "Custom software",
    title: "Need a tool built for how your business works?",
    subtitle:
      "From POS systems to automation, we scope, build, and support custom software.",
    cta: "View software services",
    href: "/services/pos-software-development",
  },
  content: {
    badge: "Content that ranks",
    title: "Need blog posts, web copy, or product descriptions?",
    subtitle:
      "Our writers produce SEO ready content with clear briefs and fast turnaround.",
    cta: "View content packages",
    href: "/services/seo-content-writing",
  },
};

function resolveOffer(category?: string, slug?: string): Offer {
  const text = `${category ?? ""} ${slug ?? ""}`.toLowerCase();

  if (text.includes("review") || text.includes("reputation") || text.includes("rating")) {
    return OFFER_MAP.reviews;
  }
  if (text.includes("android") || text.includes("app") || text.includes("play") || text.includes("ios")) {
    return OFFER_MAP.android;
  }
  if (text.includes("ai") || text.includes("chatbot") || text.includes("automation") || text.includes("workflow")) {
    return OFFER_MAP.ai;
  }
  if (text.includes("seo") || text.includes("google maps") || text.includes("local") || text.includes("search")) {
    return OFFER_MAP.seo;
  }
  if (text.includes("social") || text.includes("instagram") || text.includes("facebook") || text.includes("youtube") || text.includes("tiktok")) {
    return OFFER_MAP.social;
  }
  if (text.includes("content") || text.includes("copy") || text.includes("blog") || text.includes("writing") || text.includes("description")) {
    return OFFER_MAP.content;
  }
  if (text.includes("software") || text.includes("pos") || text.includes("custom") || text.includes("app development")) {
    return OFFER_MAP.software;
  }
  if (text.includes("website") || text.includes("web") || text.includes("ecommerce") || text.includes("landing")) {
    return OFFER_MAP.web;
  }

  const key = category?.toLowerCase() ?? "";
  return OFFER_MAP[key] ?? DEFAULT_OFFER;
}

export function GuideOfferBox({
  category,
  slug,
  className = "",
}: {
  category?: string;
  slug?: string;
  className?: string;
}) {
  const offer = resolveOffer(category, slug);

  return (
    <aside
      className={`my-8 rounded-2xl border border-slate-200 bg-slate-50 p-6 ${className}`}
    >
      <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
        {offer.badge}
      </span>
      <h3 className="mt-3 text-xl font-bold text-slate-900">{offer.title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{offer.subtitle}</p>
      <div className="mt-4 flex flex-wrap gap-3">
        <Link
          href={offer.href}
          className="rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          {offer.cta}
        </Link>
        <Link
          href="/contact"
          className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
        >
          Get a free quote
        </Link>
      </div>
    </aside>
  );
}
