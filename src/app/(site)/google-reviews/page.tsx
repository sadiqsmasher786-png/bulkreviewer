import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Clock3,
  LineChart,
  MapPin,
  MessageCircle,
  MousePointerClick,
  PackageCheck,
  Search,
  Send,
  ShieldCheck,
  Star,
  TrendingUp,
  Zap,
} from "lucide-react";
import { getServiceBySlug, getSiteConfig } from "@/lib/queries";
import { envTelegramUsername } from "@/lib/contact-links";
import { formatMoney } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

export const revalidate = 3600;

const SERVICE_SLUG = "buy-google-reviews";
const FALLBACK_PHONE = "447424129299";

const FALLBACK_PACKAGES = [
  { slug: "google-reviews-25", name: "25 Google Reviews", priceCents: 30000, deliveryTime: "7 to 14 days", popular: false },
  { slug: "google-reviews-50", name: "50 Google Reviews", priceCents: 60000, deliveryTime: "7 to 14 days", popular: true },
  { slug: "google-reviews-100", name: "100 Google Reviews", priceCents: 100000, deliveryTime: "7 to 14 days", popular: false },
  { slug: "google-reviews-150", name: "150 Google Reviews", priceCents: 135000, deliveryTime: "7 to 14 days", popular: false },
];

const PRICE_TIERS = [
  { range: "1 to 50 reviews", rate: "$12", per: "each" },
  { range: "51 to 100 reviews", rate: "$10", per: "each" },
  { range: "Over 100 reviews", rate: "$9", per: "each" },
];

const PACKAGE_FEATURES = [
  "Verified Google accounts",
  "Gradual delivery over 7 to 14 days",
  "Natural looking review patterns",
  "24/7 customer support",
  "Money back guarantee",
];

const FAQS = [
  {
    q: "How much do Google reviews cost?",
    a: "Google reviews are $12 each for up to 50 reviews, $10 each for 51 to 100 reviews, and $9 each for orders over 100 reviews. Packages are 25 reviews for $300, 50 for $600, 100 for $1,000, and 150 for $1,350. For larger custom volumes, message us on WhatsApp or Telegram for a quote.",
  },
  {
    q: "How long does delivery take?",
    a: "Reviews are delivered gradually over 7 to 14 days. This pacing keeps your review growth looking natural and protects your Google Business Profile from sudden spikes that can trigger filters.",
  },
  {
    q: "Are the reviews from real Google accounts?",
    a: "Yes. Every review is posted from a verified Google account with real profile history. We never use bots, fake accounts, or incentivized review schemes.",
  },
  {
    q: "Is it safe to buy Google reviews?",
    a: "We reduce risk with gradual delivery, realistic review formatting, and a careful posting pace. No method is completely risk free, so we recommend pairing your order with your own organic review collection for the healthiest profile.",
  },
  {
    q: "Do you offer a money back guarantee?",
    a: "Yes. If we cannot deliver the agreed number of reviews within the stated window, you are eligible for a refund on the undelivered portion. Details are in our refund policy.",
  },
  {
    q: "Can I customize the reviews?",
    a: "Absolutely. Share your business name, services, and anything you want mentioned, and our writers will craft authentic, platform compliant reviews tailored to your brand.",
  },
];

export const metadata: Metadata = {
  title: "Buy Google Reviews | From $9 Per Review, Verified and Gradual Delivery",
  description:
    "Buy Google reviews from $12 each. Orders over 50 reviews drop to $10 each and orders over 100 reviews drop to $9 each. Verified Google accounts, gradual delivery over 7 to 14 days, 24/7 support, and a money back guarantee. Boost your Google Business Profile and rank higher in local search and Google Maps.",
  keywords: [
    "buy google reviews",
    "google reviews service",
    "buy google reviews cheap",
    "google review packages",
    "google business profile reviews",
    "local seo reviews",
    "google maps ranking",
    "verified google reviews",
  ],
  alternates: { canonical: "/google-reviews" },
  twitter: {
    card: "summary_large_image",
    title: "Buy Google Reviews | From $9 Per Review",
    description: "Verified Google reviews with gradual delivery and 24/7 support. $12 each, $10 over 50, $9 over 100.",
  },
};

export default async function GoogleReviewsPage() {
  const [service, config] = await Promise.all([getServiceBySlug(SERVICE_SLUG), getSiteConfig()]);
  const phone = config?.whatsappE164 || process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || FALLBACK_PHONE;
  const waBase = `https://wa.me/${phone}`;
  const tgBase = `https://t.me/${envTelegramUsername() || phone}`;
  const waText = encodeURIComponent("Hi, I'm interested in buying Google reviews. Please share package details.");

  const dbPackages = service?.packages ?? [];
  const packages = dbPackages.length
    ? dbPackages.map((p: any) => ({
        slug: p.slug,
        name: p.name,
        priceCents: p.priceCents,
        deliveryTime: p.deliveryTime || "7 to 14 days",
        popular: p.slug === "google-reviews-50",
        features: (p.features as string[]) || PACKAGE_FEATURES,
      }))
    : FALLBACK_PACKAGES.map((p) => ({ ...p, features: PACKAGE_FEATURES }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "Buy Google Reviews",
        serviceType: "Google Review Service",
        description:
          "Buy verified Google reviews from $12 each with gradual delivery over 7 to 14 days. Orders over 50 reviews are $10 each and orders over 100 reviews are $9 each. Boost Google Business Profile visibility, local pack rankings, and customer trust.",
        provider: { "@type": "Organization", name: "BulkReviewer" },
        areaServed: "Worldwide",
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "USD",
          lowPrice: "300",
          highPrice: "1350",
          offerCount: packages.length,
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "/" },
          { "@type": "ListItem", position: 2, name: "Services", item: "/services" },
          { "@type": "ListItem", position: 3, name: "Buy Google Reviews", item: "/google-reviews" },
        ],
      },
    ],
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.35),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(16,185,129,0.18),transparent_30%)]" />
        <div className="container-x relative py-20 lg:py-28">
          <nav className="flex items-center gap-2 text-sm text-slate-400">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-white">Services</Link>
            <span>/</span>
            <span className="font-semibold text-slate-200">Google Reviews</span>
          </nav>
          <div className="mt-8 max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-medium text-blue-100">
              <BadgeCheck className="h-4 w-4" /> Local SEO review service
            </div>
            <h1 className="mt-6 font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Buy Google Reviews and dominate local search.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Grow your Google Business Profile with verified reviews delivered gradually over 7 to 14 days.
              Rank higher in local search and Google Maps, and turn more searchers into customers at just{" "}
              <span className="font-bold text-white">$12 per review or less</span>.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-slate-300">
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> No upfront payment required</span>
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> Money back guarantee</span>
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> 24/7 support</span>
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> Pay by bank transfer or PayPal</span>
            </div>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href={`${waBase}?text=${waText}`} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                <WhatsAppIcon className="h-4 w-4" /> Start on WhatsApp
              </a>
              <a href={tgBase} target="_blank" rel="noopener noreferrer" className="btn-secondary !bg-white/10 !text-white !border-white/20 hover:!bg-white/15">
                <Send className="h-4 w-4" /> Message on Telegram
              </a>
              <a href="#packages" className="btn-secondary !bg-white/10 !text-white !border-white/20 hover:!bg-white/15">
                View packages <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section id="packages" className="container-x scroll-mt-20 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Pricing</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-slate-950 sm:text-4xl">
            Choose your Google review package.
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            Simple pricing with no hidden fees. Every package includes verified Google accounts, gradual delivery,
            and 24/7 support. The more reviews you order, the lower your rate per review.
          </p>
        </div>
        <div className="mx-auto mt-8 grid max-w-3xl gap-4 sm:grid-cols-3">
          {PRICE_TIERS.map((tier) => (
            <div key={tier.range} className="card flex items-center justify-between gap-3 p-5">
              <div>
                <p className="text-sm font-bold text-slate-950">{tier.range}</p>
                <p className="text-xs text-slate-500">{tier.per}</p>
              </div>
              <p className="font-display text-2xl font-bold text-blue-600">{tier.rate}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {packages.map((pkg: any) => {
            const reviewCount = parseInt(pkg.name, 10) || 0;
            return (
              <div
                key={pkg.slug}
                className={`card relative flex flex-col p-6 ${pkg.popular ? "border-blue-400 shadow-lg ring-2 ring-blue-100" : ""}`}
              >
                {pkg.popular ? (
                  <span className="badge badge-blue absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap">Most popular</span>
                ) : null}
                <p className="font-display text-3xl font-bold text-slate-950">{reviewCount || "Custom"}</p>
                <p className="text-sm font-semibold text-slate-500">Google reviews</p>
                <div className="mt-4">
                  <p className="font-display text-3xl font-bold text-slate-950">{formatMoney(pkg.priceCents, "usd")}</p>
                  <p className="mt-1 text-sm font-medium text-blue-600">
                    {reviewCount ? `${formatMoney(pkg.priceCents / reviewCount)} / review` : "Custom quote"}
                  </p>
                </div>
                <p className="mt-3 text-xs text-slate-500">{pkg.deliveryTime}</p>
                <ul className="mt-5 flex-1 space-y-2 text-sm text-slate-700">
                  {PACKAGE_FEATURES.slice(0, 4).map((feature: string) => (
                    <li key={feature} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 grid gap-2">
                  <a
                    href={`${waBase}?text=${encodeURIComponent(`Hi, I'd like to order the ${pkg.name} package for $${(pkg.priceCents / 100).toLocaleString()}. Please confirm availability and next steps.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full ${pkg.popular ? "btn-whatsapp" : "btn-secondary"}`}
                  >
                    <WhatsAppIcon className="h-4 w-4" /> Order on WhatsApp
                  </a>
                  <a
                    href={tgBase}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary w-full"
                  >
                    <Send className="h-4 w-4" /> Order on Telegram
                  </a>
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-8 text-center text-sm text-slate-500">
          Pay securely by bank transfer or PayPal only. Payment details are shared after you place your order on WhatsApp or Telegram.
        </p>
        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-blue-100 bg-blue-50 p-6 sm:flex-row">
          <div className="flex items-start gap-3">
            <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
            <div>
              <p className="font-bold text-slate-950">Need 250 or more reviews, or a custom package?</p>
              <p className="text-sm text-slate-600">Volume pricing and multi location campaigns are available. We typically respond within minutes.</p>
            </div>
          </div>
          <div className="flex gap-3">
            <a href={`${waBase}?text=${encodeURIComponent("Hi, I need a custom Google reviews package for 250+ reviews.")}`} target="_blank" rel="noopener noreferrer" className="btn-whatsapp !px-5 !py-2.5 text-sm">
              WhatsApp
            </a>
            <a href={tgBase} target="_blank" rel="noopener noreferrer" className="btn-secondary !px-5 !py-2.5 text-sm">
              Telegram
            </a>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-slate-50 py-20">
        <div className="container-x">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Why growing brands choose us</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-slate-950 sm:text-4xl">
              Controlled review growth built for long term trust.
            </h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Zap, title: "Fast activation", text: "Launch your campaign quickly with clear planning and a monitored posting pace." },
              { icon: ShieldCheck, title: "Authentic delivery", text: "Review flow is paced to look natural, helping your profile stay stable over time." },
              { icon: TrendingUp, title: "Profile safe method", text: "Controlled pace and realistic formatting reduce avoidable risk to your profile." },
              { icon: Clock3, title: "Always on support", text: "Direct communication, campaign updates, and package guidance whenever you need it." },
            ].map((item: any) => (
              <div key={item.title} className="card p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-slate-950">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why buy */}
      <section className="container-x py-20">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Why buy Google reviews?</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-slate-950 sm:text-4xl">
              Google reviews are the number one factor in local purchase decisions.
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              Over 90% of consumers read online reviews before visiting a business. Your Google Business Profile rating
              directly impacts foot traffic and revenue. Businesses with 4 or more star ratings see 28% more clicks than
              competitors with lower ratings.
            </p>
            <Link href="/services" className="btn-primary mt-8">
              Explore all services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: MapPin, title: "Local Pack rankings", text: "Review quantity and quality are top ranking factors for Google's local 3 pack results." },
              { icon: Search, title: "Keyword relevance", text: "Reviews that mention your services help Google match you to relevant searches." },
              { icon: Star, title: "Star rating display", text: "Your rating appears in search results, lifting click through rates before users even visit." },
              { icon: LineChart, title: "Higher conversion", text: "More reviews build trust and reduce purchase hesitation at the point of decision." },
            ].map((item: any) => (
              <div key={item.title} className="card p-5">
                <item.icon className="h-5 w-5 text-blue-600" />
                <h3 className="mt-3 text-sm font-bold text-slate-950">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-slate-50 py-20">
        <div className="container-x">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Delivery protocol</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-slate-950 sm:text-4xl">Our 4 step process.</h2>
            <p className="mt-4 text-lg text-slate-600">From order to delivery, we make the entire process simple and transparent.</p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: MousePointerClick, step: "01", title: "Choose package", text: "Pick the package that matches your business needs and budget." },
              { icon: PackageCheck, step: "02", title: "Share details", text: "Give us your business information through secure checkout or WhatsApp." },
              { icon: MessageCircle, step: "03", title: "Review creation", text: "Our writers craft authentic, platform compliant reviews for your brand." },
              { icon: TrendingUp, step: "04", title: "Strategic delivery", text: "Reviews are posted gradually for a natural impact on your profile." },
            ].map((item: any) => (
              <div key={item.step} className="card p-6">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <span className="font-display text-2xl font-bold text-slate-200">{item.step}</span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-slate-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guide strip */}
      <section className="container-x py-16">
        <div className="rounded-3xl border border-slate-200 bg-white p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Free guide</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-slate-950">Learn how Google reviews actually move your rankings.</h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">
                Our guide covers what Google looks at, how review velocity works, and how to plan a safe review growth campaign.
              </p>
            </div>
            <Link href="/guides/google-reviews-local-seo" className="btn-secondary">
              Read the guide <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-x pb-20">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">FAQ</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-slate-950 sm:text-4xl">
              Common questions about Google review services.
            </h2>
          </div>
          <div className="mt-10 space-y-4">
            {FAQS.map((faq) => (
              <details key={faq.q} className="card group p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold text-slate-950">
                  {faq.q}
                  <span className="text-blue-600 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-7 text-slate-600">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="container-x pb-24">
        <div className="relative overflow-hidden rounded-3xl bg-slate-950 px-8 py-16 text-center text-white">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.3),transparent_50%)]" />
          <div className="relative">
            <h2 className="font-display text-3xl font-bold sm:text-4xl">Ready to dominate local search?</h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-300">
              Join hundreds of local businesses who grew their Google visibility with our review service.
              Message us now and we will reply within minutes.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a href={`${waBase}?text=${waText}`} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                <WhatsAppIcon className="h-4 w-4" /> Start WhatsApp Chat
              </a>
              <a href={tgBase} target="_blank" rel="noopener noreferrer" className="btn-secondary !bg-white/10 !text-white !border-white/20 hover:!bg-white/15">
                <Send className="h-4 w-4" /> Message on Telegram
              </a>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-slate-400">
              <span className="inline-flex items-center gap-2"><Clock3 className="h-4 w-4 text-emerald-400" /> 24/7 Support</span>
              <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-emerald-400" /> Money Back Guarantee</span>
              <span className="inline-flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-emerald-400" /> Platform Compliant</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
