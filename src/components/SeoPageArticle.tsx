import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { SeoPage } from "@/data/seo-pages";
import { familyRoute } from "@/lib/seo-families";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://bulkreviewer.com";

function buildJsonLd(page: SeoPage) {
  const canonical = `${SITE_URL}${page.path}`;
  const route = familyRoute(page.family);
  const graph: Record<string, unknown>[] = [
    {
      "@type": "FAQPage",
      mainEntity: page.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: route.label, item: `${SITE_URL}${route.prefix}` },
        { "@type": "ListItem", position: 3, name: page.h1, item: canonical },
      ],
    },
  ];

  if (page.family === "solution") {
    graph.unshift({
      "@type": "Service",
      name: page.h1,
      description: page.description,
      url: canonical,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: "Worldwide",
    });
  } else if (page.family === "glossary") {
    graph.unshift({
      "@type": "DefinedTerm",
      name: page.h1.replace(/^What is /, "").replace(/\?$/, ""),
      description: page.description,
      url: canonical,
      inDefinedTermSet: `${SITE_URL}/glossary`,
    });
  } else {
    graph.unshift({
      "@type": "Article",
      headline: page.h1,
      description: page.description,
      dateModified: page.updatedAt,
      mainEntityOfPage: canonical,
      author: { "@id": `${SITE_URL}/#organization` },
      publisher: { "@id": `${SITE_URL}/#organization` },
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

export function SeoPageArticle({ page }: { page: SeoPage }) {
  const route = familyRoute(page.family);
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";
  const whatsappHref = whatsapp
    ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(page.ctaWhatsappMessage)}`
    : null;
  const badge =
    page.family === "solution"
      ? "Solution"
      : page.family === "glossary"
        ? "Glossary"
        : page.family === "answer"
          ? "Answer"
          : page.family === "compare"
            ? "Comparison"
            : page.family === "cost"
              ? "Pricing"
              : page.family === "template"
                ? "Template"
                : "Resource";

  return (
    <div className="container-x py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(page)).replace(/</g, "\\u003c") }}
      />
      <article className="mx-auto max-w-4xl">
        <nav className="flex items-center gap-2 text-sm text-slate-500" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <span>/</span>
          <Link href={route.prefix} className="hover:text-blue-600">{route.label}</Link>
          <span>/</span>
          <span className="font-semibold text-slate-800">{page.h1}</span>
        </nav>

        <div className="mt-8">
          <span className="badge badge-blue">{badge}</span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">{page.h1}</h1>
          <p className="mt-3 text-sm text-slate-500">Updated {page.updatedLabel}</p>
          <p className="mt-6 text-lg leading-8 text-slate-600">{page.intro}</p>
        </div>

        <div className="mt-12 space-y-12">
          {page.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-2xl font-bold text-slate-950 sm:text-3xl">{section.heading}</h2>
              <p className="mt-4 text-base leading-8 text-slate-600">{section.body}</p>
              {section.bullets ? (
                <ul className="mt-5 space-y-3">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3 text-base leading-7 text-slate-600">
                      <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald-600" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>

        <section className="mt-14">
          <h2 className="font-display text-2xl font-bold text-slate-950 sm:text-3xl">Frequently asked questions</h2>
          <div className="mt-6 space-y-4">
            {page.faqs.map((faq) => (
              <details key={faq.q} className="card group p-5">
                <summary className="cursor-pointer list-none font-semibold text-slate-900 marker:hidden">{faq.q}</summary>
                <p className="mt-3 text-sm leading-7 text-slate-600">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-14 rounded-3xl bg-slate-950 p-8 text-white">
          <h2 className="font-display text-2xl font-bold">{page.ctaTitle}</h2>
          <p className="mt-3 text-slate-300">{page.ctaText}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={page.ctaHref} className="btn-primary inline-flex items-center gap-2">
              View packages <ArrowRight className="h-4 w-4" />
            </Link>
            {whatsappHref ? (
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                WhatsApp us
              </a>
            ) : (
              <Link href="/contact" className="btn-secondary">Contact us</Link>
            )}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-lg font-bold text-slate-900">Related resources</h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {page.related.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-block rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-blue-200 hover:text-blue-700">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  );
}
