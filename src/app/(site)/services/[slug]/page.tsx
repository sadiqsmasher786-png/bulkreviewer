import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2, Clock3, PackageCheck, Send } from "lucide-react";
import { getPublishedServices, getServiceBySlug, getSiteConfig } from "@/lib/queries";
import { envTelegramUsername } from "@/lib/contact-links";
import { formatMoney } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

export const revalidate = 3600;

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export async function generateStaticParams() {
  try {
    const all = await getPublishedServices();
    return all.map((s: any) => ({ slug: s.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.name,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.name,
      description: service.summary,
      url: `/services/${service.slug}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: service.name,
      description: service.summary,
    },
  };
}

function isQuoteOnly(pkg: any) {
  return pkg.priceCents === 0 || pkg.billingType === "custom_quote";
}

function isPerformance(pkg: any) {
  return pkg.billingType === "performance";
}

// Best selling packages get a "Most popular" badge to give buyers a
// decision shortcut. Update this list as sales data comes in.
const POPULAR_PACKAGE_SLUGS = new Set([
  "blog-growth-pack",
  "website-copy-package",
  "ecommerce-copy-pack",
  "mvp-android-app",
  "business-website-package",
  "organic-growth-10k-followers",
]);

const TRUST_CHIPS = ["WhatsApp support", "Money back guarantee", "Secure checkout"];

function priceLabel(pkg: any) {
  if (isPerformance(pkg)) return pkg.priceCents > 0 ? `${formatMoney(pkg.priceCents, pkg.currency)} custom rate` : "Custom rate";
  if (isQuoteOnly(pkg)) return "Custom quote";
  return formatMoney(pkg.priceCents, pkg.currency);
}

function serviceFaqs(service: any) {
  const priced = service.packages.filter((pkg: any) => !isQuoteOnly(pkg) && !isPerformance(pkg) && pkg.priceCents > 0);
  const lowest = priced.length
    ? priced.reduce((min: any, pkg: any) => (pkg.priceCents < min.priceCents ? pkg : min), priced[0])
    : null;
  const delivery = service.packages[0]?.deliveryTime || "Custom timeline";
  return [
    {
      q: `How much does ${service.name} cost?`,
      a: lowest
        ? `Fixed packages start at ${formatMoney(lowest.priceCents, lowest.currency)}. Custom scopes are quoted on WhatsApp or Telegram after we confirm your goals.`
        : `Pricing for ${service.name} is custom. Message us on WhatsApp or Telegram with your scope and we will send a clear quote.`,
    },
    {
      q: `How long does ${service.name} take?`,
      a:
        delivery === "Custom timeline"
          ? `Scope and timeline are confirmed before work starts. Message us on WhatsApp or Telegram for ${service.name}.`
          : `Listed packages show delivery times on this page, and ${service.name} is usually ready in ${delivery.toLowerCase()}. Larger scopes are confirmed before work starts.`,
    },
    {
      q: `How do I order ${service.name}?`,
      a: `Choose a fixed package and use checkout, or message us on WhatsApp or Telegram with your details for a custom quote.`,
    },
    {
      q: `Can ${service.name} be customized for my business?`,
      a: `Yes. Tell us your goals, location, timeline, and budget. We will recommend the smallest package that fits and confirm scope before work starts.`,
    },
    {
      q: `Is ${service.name} safe and compliant?`,
      a: `We confirm scope before work starts, share clear deliverables, and keep claims honest. Growth packages focus on real customers and transparent reporting.`,
    },
  ];
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [service, config] = await Promise.all([getServiceBySlug(slug), getSiteConfig()]);
  if (!service) notFound();
  const whatsapp = config?.whatsappE164 || process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";
  const telegram = envTelegramUsername() || whatsapp;
  const fixedPricePackages = service.packages.filter((pkg: any) => !isQuoteOnly(pkg) && !isPerformance(pkg) && pkg.priceCents > 0);
  const faqs = serviceFaqs(service);
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.name,
    description: service.description || service.summary,
    provider: { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: "BulkReviewer", url: siteUrl },
    areaServed: "Worldwide",
    ...(fixedPricePackages.length
      ? {
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: (fixedPricePackages[0].currency || "usd").toUpperCase(),
            lowPrice: Math.min(...fixedPricePackages.map((pkg: any) => pkg.priceCents)) / 100,
            highPrice: Math.max(...fixedPricePackages.map((pkg: any) => pkg.priceCents)) / 100,
            offerCount: fixedPricePackages.length,
          },
        }
      : {}),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Services", item: `${siteUrl}/services` },
      { "@type": "ListItem", position: 3, name: service.name, item: `${siteUrl}/services/${service.slug}` },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq: any) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <div className="container-x py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <div className="max-w-4xl">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Service</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-slate-950 sm:text-5xl">{service.name}</h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">{service.summary}</p>
        <div className="mt-8 rounded-3xl bg-slate-50 p-6 text-slate-700 leading-7">{service.description}</div>
        <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50 p-5 text-sm leading-6 text-blue-900">
          <strong>Questions before you order?</strong> Message us on WhatsApp or Telegram to discuss scope, timeline, and pricing.
        </div>
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {[
          { icon: PackageCheck, title: "Choose a package", text: "Pick the package that matches your goal below." },
          { icon: WhatsAppIcon, title: "Send your order", text: "Checkout online or message us on WhatsApp with your details." },
          { icon: Clock3, title: "We deliver", text: "We confirm scope, complete the work, and share reports." },
        ].map((item: any) => (
          <div key={item.title} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600"><item.icon className="h-5 w-5" /></div>
            <div>
              <p className="text-sm font-bold text-slate-950">{item.title}</p>
              <p className="mt-1 text-xs leading-5 text-slate-500">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {service.packages.map((pkg: any) => {
          const quoteOnly = isQuoteOnly(pkg);
          return (
            <div key={pkg.id} className="card flex flex-col p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-2xl font-bold text-slate-950">{pkg.name}</h2>
                    {POPULAR_PACKAGE_SLUGS.has(pkg.slug) ? <span className="badge badge-green">Most popular</span> : null}
                  </div>
                  <p className="mt-2 text-sm text-slate-500">{pkg.deliveryTime || "Custom timeline"}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-slate-950">{priceLabel(pkg)}</p>
                  <p className="text-xs uppercase tracking-[0.16em] text-slate-500">{isPerformance(pkg) ? "performance based" : pkg.billingType.replace("_", " ")}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600">{pkg.description}</p>
              <ul className="mt-5 space-y-2 text-sm text-slate-700">
                {(pkg.features as string[]).map((feature: any) => <li key={feature} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-600" />{feature}</li>)}
              </ul>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {TRUST_CHIPS.map((chip) => (
                  <span key={chip} className="rounded-full bg-slate-100 px-2.5 py-1 text-[0.7rem] font-semibold text-slate-600">{chip}</span>
                ))}
              </div>
              {quoteOnly || isPerformance(pkg) ? (
                <div className="mt-6 flex flex-col gap-3">
                  {whatsapp ? (
                    <>
                      <a href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(`Hi BulkReviewer, I'm interested in the ${pkg.name} package (${service.name}). Pricing is negotiable, please share details.`)}`} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full"><WhatsAppIcon className="h-4 w-4" /> {isPerformance(pkg) ? "Start on WhatsApp" : "Request custom quote"}</a>
                      <a href={`https://t.me/${telegram}?text=${encodeURIComponent(`Hi BulkReviewer, I'm interested in the ${pkg.name} package (${service.name}). Pricing is negotiable, please share details.`)}`} target="_blank" rel="noopener noreferrer" className="btn-secondary w-full"><Send className="h-4 w-4" /> {isPerformance(pkg) ? "Start on Telegram" : "Message on Telegram"}</a>
                    </>
                  ) : (
                    <Link href="/contact" className="btn-primary w-full">{isPerformance(pkg) ? "Contact us" : "Request custom quote"}</Link>
                  )}
                </div>
              ) : (
                <div className="mt-6 flex flex-col gap-3">
                  <Link href={`/checkout/${pkg.slug}`} className="btn-primary w-full">Buy package</Link>
                  {whatsapp ? (
                    <div className="flex flex-col gap-2">
                      <p className="text-center text-xs font-medium text-slate-500">Prefer to chat first? Get a quote or ask questions.</p>
                      <div className="grid grid-cols-2 gap-2">
                        <a href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(`Hi BulkReviewer, I am interested in the ${pkg.name} package (${service.name}). Please share details.`)}`} target="_blank" rel="noopener noreferrer" className="btn-whatsapp justify-center !px-3 !py-2 text-xs"><WhatsAppIcon className="h-3.5 w-3.5" /> WhatsApp quote</a>
                        <a href={`https://t.me/${telegram}?text=${encodeURIComponent(`Hi BulkReviewer, I am interested in the ${pkg.name} package (${service.name}). Please share details.`)}`} target="_blank" rel="noopener noreferrer" className="btn-secondary justify-center !px-3 !py-2 text-xs" style={{ background: "#229ED9", borderColor: "#229ED9", color: "#fff" }}><Send className="h-3.5 w-3.5" /> Telegram quote</a>
                      </div>
                    </div>
                  ) : null}
                </div>
              )}
            </div>
          );
        })}
      </div>
      <section className="mt-14">
        <h2 className="font-display text-2xl font-bold text-slate-950 sm:text-3xl">Frequently asked questions</h2>
        <div className="mt-6 space-y-4">
          {faqs.map((faq: any) => (
            <details key={faq.q} className="card group p-5">
              <summary className="cursor-pointer list-none font-semibold text-slate-900 marker:hidden">
                {faq.q}
              </summary>
              <p className="mt-3 text-sm leading-7 text-slate-600">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
