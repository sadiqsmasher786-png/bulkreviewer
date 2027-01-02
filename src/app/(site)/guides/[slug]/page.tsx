import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, CalendarDays, CheckCircle2, Clock3 } from "lucide-react";
import { DYNAMIC_GUIDES, DEFAULT_GUIDE_UPDATED_AT, getDataGuideBySlug, STATIC_GUIDE_SLUGS } from "@/data/guides";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { TelegramButton } from "@/components/TelegramButton";
import { GuideOfferBox } from "@/components/GuideOfferBox";

// Guides are content pages: prerender once and let the CDN serve them from the
// edge for a week, revalidating in the background afterwards.
export const revalidate = 604800;

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://bulkreviewer.com";

// The root layout appends " | BulkReviewer" to titles, so stored titles must
// stay <=55 chars for the rendered SERP title to stay <=70. Descriptions cap
// at 165 chars. Both clamp at word boundaries.
function fitMetaTitle(text: string): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= 55) return clean;
  const cut = clean.slice(0, 55);
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > 20 ? cut.slice(0, lastSpace) : cut)
    .replace(/[,:;&|]+$/, "")
    .replace(/(\s+(and|the|for|with|a|an|to|of|in|on|your))+$/i, "")
    .trim();
}

function fitMetaDescription(text: string): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= 165) return clean;
  const cut = clean.slice(0, 164);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 90 ? cut.slice(0, lastSpace) : cut).replace(/[.,;:]+$/, "")}.`;
}

export function generateStaticParams() {
  return DYNAMIC_GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = getDataGuideBySlug(slug);
  if (!guide) return {};
  const metaTitle = fitMetaTitle(guide.title);
  const metaDescription = fitMetaDescription(guide.description);
  return {
    title: metaTitle,
    description: metaDescription,
    keywords: guide.keywords.split(",").map((k) => k.trim()),
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: {
      title: `${metaTitle} | BulkReviewer`,
      description: metaDescription,
      url: `/guides/${guide.slug}`,
      type: "article",
    },
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getDataGuideBySlug(slug);
  // Hand written static pages own these slugs; anything else unknown is a 404.
  if (!guide || STATIC_GUIDE_SLUGS.has(slug)) notFound();

  const guideUpdatedAt = guide.updatedAt ?? DEFAULT_GUIDE_UPDATED_AT;
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.h1,
    description: guide.description,
    datePublished: guideUpdatedAt,
    dateModified: guideUpdatedAt,
    author: { "@type": "Organization", name: "BulkReviewer", url: siteUrl },
    publisher: { "@id": `${siteUrl}/#organization` },
    image: `${siteUrl}/opengraph-image`,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${siteUrl}/guides/${guide.slug}` },
    articleSection: guide.tag,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Guides", item: `${siteUrl}/guides` },
      { "@type": "ListItem", position: 3, name: guide.h1, item: `${siteUrl}/guides/${guide.slug}` },
    ],
  };

  return (
    <div className="container-x py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c") }} />
      <div className="mx-auto max-w-3xl">
        <nav className="flex items-center gap-2 text-sm text-slate-500" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <span>/</span>
          <Link href="/guides" className="hover:text-blue-600">Guides</Link>
          <span>/</span>
          <span className="font-semibold text-slate-800">{guide.tag}</span>
        </nav>

        <div className="mt-8">
          <span className="badge badge-blue">{guide.tag}</span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            {guide.h1}
          </h1>
          <p className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500">
            <span className="inline-flex items-center gap-1.5"><Clock3 className="h-4 w-4" /> {guide.readMinutes} min read</span>
            <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4" /> Updated {guide.updated}</span>
            <span className="inline-flex items-center gap-1.5"><BookOpen className="h-4 w-4" /> {guide.tag}</span>
          </p>
          <p className="mt-6 text-lg leading-8 text-slate-600">{guide.intro}</p>
        </div>

        <div className="mt-12 space-y-12">
          {guide.sections.map((section, i) => (
            <section key={section.id} id={section.id} className="scroll-mt-24">
              <h2 className="font-display text-2xl font-bold text-slate-950 sm:text-3xl">
                {i + 1}. {section.title}
              </h2>
              {section.paragraphs?.map((p) => (
                <p key={p.slice(0, 40)} className="mt-4 text-base leading-8 text-slate-600">{p}</p>
              ))}
              {section.bullets ? (
                <ul className="mt-5 space-y-3">
                  {section.bullets.map((b) => (
                    <li key={b.slice(0, 40)} className="flex items-start gap-3 text-base leading-7 text-slate-600">
                      <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald-600" />
                      {b}
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>

        <GuideOfferBox category={guide.tag} slug={guide.slug} />

        <section className="mt-14">
          <h2 className="font-display text-2xl font-bold text-slate-950 sm:text-3xl">Frequently asked questions</h2>
          <div className="mt-6 space-y-4">
            {guide.faqs.map((f) => (
              <details key={f.q} className="card group p-5">
                <summary className="cursor-pointer list-none font-semibold text-slate-900 marker:hidden">
                  {f.q}
                </summary>
                <p className="mt-3 text-sm leading-7 text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {guide.related && guide.related.length > 0 ? (
          <section className="mt-14">
            <h2 className="font-display text-2xl font-bold text-slate-950 sm:text-3xl">Related guides</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {guide.related.map((r) => (
                <Link key={r.href} href={r.href} className="card group flex items-center justify-between p-4 transition hover:border-blue-200">
                  <span className="text-sm font-semibold text-slate-800 group-hover:text-blue-700">{r.label}</span>
                  <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-blue-600" />
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        <div className="mt-14 rounded-3xl border border-blue-100 bg-blue-50 p-8">
          <h2 className="font-display text-2xl font-bold text-slate-950">{guide.ctaTitle}</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">{guide.ctaText}</p>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Order or get pricing instantly on WhatsApp or Telegram, just send us your requirements and we will reply with a clear quote.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href="/services" className="btn-primary">
              View services <ArrowRight className="h-4 w-4" />
            </Link>
            <WhatsAppButton
              message={guide.ctaMessage}
              label="WhatsApp us"
            />
            <TelegramButton
              message={guide.ctaMessage}
              label="Telegram us"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
