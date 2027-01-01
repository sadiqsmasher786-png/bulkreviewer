import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Clock3,
  MapPin,
  MessageCircle,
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
  {
    slug: "google-reviews-25",
    name: "Starter Review System",
    priceCents: 30000,
    deliveryTime: "3 to 5 days",
    features: [
      "Google Business Profile optimization",
      "Direct Google review link and QR kit",
      "Compliant WhatsApp, SMS, and email request templates",
      "Owner reply templates",
      "30 day review monitoring",
    ],
  },
  {
    slug: "google-reviews-50",
    name: "Growth Review System",
    priceCents: 60000,
    deliveryTime: "5 to 7 days",
    features: [
      "Everything in Starter Review System",
      "Automated WhatsApp and SMS follow up setup",
      "Past customer request campaign",
      "30 day monitoring and reply templates",
      "Priority support",
    ],
  },
  {
    slug: "google-reviews-100",
    name: "Scale Review Engine",
    priceCents: 100000,
    deliveryTime: "7 to 10 days",
    features: [
      "Everything in Growth Review System",
      "Google, Trustpilot, and Facebook review flows",
      "Local SEO citation cleanup list",
      "Competitor rating tracker",
      "60 day support",
    ],
  },
  {
    slug: "google-reviews-150",
    name: "Authority Reputation Suite",
    priceCents: 135000,
    deliveryTime: "10 to 14 days",
    features: [
      "Everything in Scale Review Engine",
      "Multi location setup",
      "Monthly reputation report",
      "Negative experience recovery workflow",
      "Dedicated account manager",
    ],
  },
];

const TIER_META: Record<string, { bestFor: string; popular?: boolean }> = {
  "google-reviews-25": { bestFor: "New local businesses and single locations" },
  "google-reviews-50": { bestFor: "Busy local services that want automation", popular: true },
  "google-reviews-100": { bestFor: "Multi channel brands and higher volume teams" },
  "google-reviews-150": { bestFor: "Multi location businesses and agencies" },
};

const FAQS = [
  {
    q: "Is it safe to buy Google reviews?",
    a: "Buying fake Google reviews is not safe. Google can remove suspicious reviews, restrict new reviews for 30 to 60 days, and show a public warning on the business profile. The safer path is a system that helps your real customers leave genuine reviews.",
  },
  {
    q: "Do you sell fake reviews?",
    a: "No. We do not sell fake reviews, bot reviews, purchased accounts, or incentivized review schemes. Our packages set up compliant review requests for your real customers.",
  },
  {
    q: "What is included in the $300 Starter Review System?",
    a: "You get Google Business Profile optimization, a direct review link, QR materials, compliant WhatsApp, SMS, and email request templates, owner reply templates, and 30 day monitoring.",
  },
  {
    q: "How fast will we see new reviews?",
    a: "Most local businesses start seeing real customer reviews within the first week after launch, once the QR materials and request flows are live.",
  },
  {
    q: "Can I start with a smaller test first?",
    a: "Yes. Start with our $10 Google Maps Setup to fix your profile, or use the free review calculator to estimate how many real reviews you need.",
  },
  {
    q: "Which package should a restaurant choose?",
    a: "Most restaurants start with the Growth Review System because it adds automated follow up for past customers. Clinics, salons, and multi location brands usually choose Scale or Authority.",
  },
];

export const metadata: Metadata = {
  title: "Thinking About Buying Google Reviews? Safe Review Growth Systems | BulkReviewer",
  description:
    "Before you buy Google reviews and risk a profile warning, see how BulkReviewer helps local businesses earn real customer reviews with Google Business Profile optimization, QR kits, and WhatsApp review flows.",
  keywords: [
    "buy google reviews",
    "is it safe to buy google reviews",
    "google review service",
    "buy google reviews safe",
    "google business profile reviews",
    "local seo reviews",
    "google maps ranking",
    "google review growth",
  ],
  alternates: { canonical: "/google-reviews" },
  openGraph: {
    title: "Safe Alternative to Buying Google Reviews | BulkReviewer",
    description:
      "Turn real customers into lasting Google reviews without risking profile warnings or fake review removal.",
    url: "/google-reviews",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Safe Google Review Growth Systems",
    description:
      "A compliant way to grow real Google reviews with profile optimization, QR kits, and customer request flows.",
  },
};

export default async function GoogleReviewsPage() {
  const [service, config] = await Promise.all([getServiceBySlug(SERVICE_SLUG), getSiteConfig()]);
  const phone = config?.whatsappE164 || process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || FALLBACK_PHONE;
  const waBase = `https://wa.me/${phone}`;
  const tgBase = `https://t.me/${envTelegramUsername() || phone}`;
  const waText = encodeURIComponent(
    "Hi, I searched for Google review growth and want the safe real customer review system. Please send package details."
  );

  const dbPackages = service?.packages ?? [];
  const packages = (dbPackages.length ? dbPackages : FALLBACK_PACKAGES).map((p: any) => {
    const fallback = FALLBACK_PACKAGES.find((item) => item.slug === p.slug);
    const meta = TIER_META[p.slug] ?? {};
    return {
      slug: p.slug,
      name: p.name || fallback?.name || "Review system",
      priceCents: p.priceCents ?? fallback?.priceCents ?? 0,
      deliveryTime: p.deliveryTime || fallback?.deliveryTime || "Custom",
      bestFor: meta.bestFor || "Local businesses",
      popular: Boolean(meta.popular),
      features: (p.features as string[] | undefined) ?? fallback?.features ?? [],
    };
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "Google Review Growth System",
        serviceType: "Local Reputation and Review Growth",
        description:
          "Safe Google review growth for local businesses. We optimize the Google Business Profile, install direct review links and QR materials, and set up compliant WhatsApp, SMS, and email request flows for real customers.",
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
          { "@type": "ListItem", position: 3, name: "Google Reviews", item: "/google-reviews" },
        ],
      },
    ],
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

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
              <BadgeCheck className="h-4 w-4" /> Safe review growth for local businesses
            </div>
            <h1 className="mt-6 font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Thinking about buying Google reviews? Get real reviews that stay.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Buying fake reviews can trigger public warnings and removals. BulkReviewer installs a done for you
              review system that turns your real customers into lasting Google reviews, with profile optimization,
              QR materials, and WhatsApp follow up included.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-slate-300">
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> No fake reviews</span>
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> Fixed package prices</span>
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> WhatsApp and Telegram support</span>
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> Order tracking included</span>
            </div>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#packages" className="btn-primary">
                See review systems <ArrowRight className="h-4 w-4" />
              </a>
              <Link href="/checkout/google-maps-setup-package" className="btn-secondary !bg-white/10 !text-white !border-white/20 hover:!bg-white/15">
                Start small: $10 Maps setup
              </Link>
              <Link href="/tools/review-score-calculator" className="btn-secondary !bg-white/10 !text-white !border-white/20 hover:!bg-white/15">
                Free review calculator
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-3xl font-bold text-slate-950 sm:text-4xl">
            Buying fake reviews vs a real review system.
          </h2>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-[0.12em] text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-bold">Factor</th>
                  <th className="px-5 py-3 font-bold text-rose-700">Buying fake reviews</th>
                  <th className="px-5 py-3 font-bold text-emerald-700">BulkReviewer system</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <td className="px-5 py-4 font-semibold text-slate-950">Review permanence</td>
                  <td className="px-5 py-4">Often removed by Google filters within days</td>
                  <td className="px-5 py-4">Real reviews from your actual customers</td>
                </tr>
                <tr>
                  <td className="px-5 py-4 font-semibold text-slate-950">Profile safety</td>
                  <td className="px-5 py-4">Risks warning badges and review locks</td>
                  <td className="px-5 py-4">Built around Google Business Profile rules</td>
                </tr>
                <tr>
                  <td className="px-5 py-4 font-semibold text-slate-950">Long term ROI</td>
                  <td className="px-5 py-4">Stops when you stop paying</td>
                  <td className="px-5 py-4">The request system keeps working every month</td>
                </tr>
                <tr>
                  <td className="px-5 py-4 font-semibold text-slate-950">Customer trust</td>
                  <td className="px-5 py-4">Smart buyers notice unnatural patterns</td>
                  <td className="px-5 py-4">Reviews come from people who used your business</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="packages" className="container-x scroll-mt-20 pb-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Fixed pricing</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-slate-950 sm:text-4xl">
            Choose your review growth system.
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            Every package includes the setup, request materials, and support you need to collect real reviews
            from real customers. Start with Starter if you are new, or Growth if you want automation.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {packages.map((pkg: any) => (
            <div
              key={pkg.slug}
              className={`card relative flex flex-col p-6 ${pkg.popular ? "border-emerald-400 shadow-lg ring-2 ring-emerald-100" : ""}`}
            >
              {pkg.popular ? (
                <span className="badge badge-blue absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap">Most popular</span>
              ) : null}
              <h3 className="text-lg font-bold text-slate-950">{pkg.name}</h3>
              <p className="mt-1 text-sm text-slate-500">{pkg.bestFor}</p>
              <div className="mt-4">
                <p className="font-display text-3xl font-bold text-slate-950">{formatMoney(pkg.priceCents, "usd")}</p>
                <p className="mt-1 text-sm font-medium text-blue-600">{pkg.deliveryTime}</p>
              </div>
              <ul className="mt-5 flex-1 space-y-2 text-sm text-slate-700">
                {pkg.features.slice(0, 5).map((feature: string) => (
                  <li key={feature} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="mt-6 grid gap-2">
                <Link
                  href={`/checkout/${pkg.slug}`}
                  className={`w-full ${pkg.popular ? "btn-primary" : "btn-secondary"}`}
                >
                  Order {pkg.name}
                </Link>
                <a
                  href={`${waBase}?text=${encodeURIComponent(`Hi, I want the ${pkg.name} review system for ${formatMoney(pkg.priceCents, "usd")}. Please confirm next steps.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary w-full"
                >
                  <WhatsAppIcon className="h-4 w-4" /> Ask on WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-8 grid max-w-4xl gap-4 sm:grid-cols-2">
          <Link href="/checkout/google-maps-setup-package" className="card group flex items-center justify-between p-5 transition hover:border-blue-200">
            <div>
              <p className="text-sm font-bold text-slate-950">Start with $10 Google Maps setup</p>
              <p className="mt-1 text-sm text-slate-500">Fix categories, hours, photos, and local signals first.</p>
            </div>
            <ArrowRight className="h-5 w-5 text-slate-400 group-hover:text-blue-600" />
          </Link>
          <Link href="/tools/review-score-calculator" className="card group flex items-center justify-between p-5 transition hover:border-blue-200">
            <div>
              <p className="text-sm font-bold text-slate-950">Use the free review calculator</p>
              <p className="mt-1 text-sm text-slate-500">See how many real reviews you need to hit your target rating.</p>
            </div>
            <ArrowRight className="h-5 w-5 text-slate-400 group-hover:text-blue-600" />
          </Link>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="container-x">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Why reviews still matter</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-slate-950 sm:text-4xl">
              Reviews decide who gets the click.
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              When two businesses look similar, the one with fresher and stronger reviews usually wins the call,
              the visit, and the booking.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Zap, title: "Faster trust", text: "New reviews give buyers a reason to choose you today." },
              { icon: MapPin, title: "Local pack lift", text: "Review signals help your profile compete in nearby searches." },
              { icon: Star, title: "Higher click rate", text: "Ratings show in search results before customers even open your site." },
              { icon: TrendingUp, title: "Compounding proof", text: "Every real customer review makes the next sale easier." },
            ].map((item) => (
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

      <section className="container-x py-20">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">How it works</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-slate-950 sm:text-4xl">
              From search to real review engine in four steps.
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              We do not ask you to buy fake feedback. We build the system that makes it easy for happy customers
              to leave public proof.
            </p>
            <Link href="/services" className="btn-primary mt-8">
              Explore all services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: Search, title: "Profile audit", text: "We check your categories, photos, hours, and review gaps." },
              { icon: PackageCheck, title: "System install", text: "We set up review links, QR materials, and request flows." },
              { icon: MessageCircle, title: "Customer requests", text: "Your real customers get simple, compliant review asks." },
              { icon: ShieldCheck, title: "Monitor and improve", text: "We track replies, sentiment, and the next best action." },
            ].map((item) => (
              <div key={item.title} className="card p-5">
                <item.icon className="h-5 w-5 text-blue-600" />
                <h3 className="mt-3 text-sm font-bold text-slate-950">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="container-x">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">FAQ</p>
              <h2 className="mt-3 font-display text-3xl font-bold text-slate-950 sm:text-4xl">
                Common questions before you order.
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
        </div>
      </section>

      <section className="container-x pb-24">
        <div className="relative overflow-hidden rounded-3xl bg-slate-950 px-8 py-16 text-center text-white">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.3),transparent_50%)]" />
          <div className="relative">
            <h2 className="font-display text-3xl font-bold sm:text-4xl">Ready to grow real Google reviews?</h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-300">
              Pick a system, send your business details, and we will set up your review engine with clear next steps.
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
              <span className="inline-flex items-center gap-2"><Clock3 className="h-4 w-4 text-emerald-400" /> Fast setup</span>
              <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-emerald-400" /> Policy aligned</span>
              <span className="inline-flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-emerald-400" /> Real customer reviews</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
