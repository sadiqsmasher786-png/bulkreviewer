import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarDays, CheckCircle2, Clock3 } from "lucide-react";
import { BLOG_POSTS, getBlogPostBySlug } from "@/data/blog";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { TelegramButton } from "@/components/TelegramButton";
import { GuideOfferBox } from "@/components/GuideOfferBox";

// Blog posts are content pages: prerender once and let the CDN serve them from
// the edge for a week, revalidating in the background afterwards.
export const revalidate = 604800;

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://bulkreviewer.com";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords.split(",").map((k) => k.trim()),
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: `${post.title} | BulkReviewer`,
      description: post.description,
      url: `/blog/${post.slug}`,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.h1,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Organization", name: "BulkReviewer" },
    publisher: { "@type": "Organization", name: "BulkReviewer" },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${siteUrl}/blog/${post.slug}` },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/blog` },
      { "@type": "ListItem", position: 3, name: post.h1, item: `${siteUrl}/blog/${post.slug}` },
    ],
  };

  const faqJsonLd = post.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;

  return (
    <div className="container-x py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }} />
      {faqJsonLd ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} /> : null}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c") }} />
      <div className="mx-auto max-w-3xl">
        <nav className="flex items-center gap-2 text-sm text-slate-500" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-blue-600">Blog</Link>
          <span>/</span>
          <span className="font-semibold text-slate-800">{post.category}</span>
        </nav>

        <div className="mt-8">
          <span className="badge badge-blue">{post.category}</span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            {post.h1}
          </h1>
          <p className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500">
            <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4" /> {new Date(`${post.date}T00:00:00`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</span>
            <span className="inline-flex items-center gap-1.5"><Clock3 className="h-4 w-4" /> {post.readMinutes} min read</span>
          </p>
          <p className="mt-6 text-lg leading-8 text-slate-600">{post.intro}</p>
        </div>

        <div className="mt-12 space-y-12">
          {post.sections.map((section, i) => (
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

        <GuideOfferBox category={post.category} slug={post.slug} />

        {post.faqs?.length ? (
          <section className="mt-14">
            <h2 className="font-display text-2xl font-bold text-slate-950 sm:text-3xl">Frequently asked questions</h2>
            <div className="mt-6 space-y-4">
              {post.faqs.map((f) => (
                <details key={f.q} className="card group p-5">
                  <summary className="cursor-pointer list-none font-semibold text-slate-900 marker:hidden">
                    {f.q}
                  </summary>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{f.a}</p>
                </details>
              ))}
            </div>
          </section>
        ) : null}

        {post.related && post.related.length > 0 ? (
          <section className="mt-14">
            <h2 className="font-display text-2xl font-bold text-slate-950 sm:text-3xl">Related</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {post.related.map((r) => (
                <Link key={r.href} href={r.href} className="card group flex items-center justify-between p-4 transition hover:border-blue-200">
                  <span className="text-sm font-semibold text-slate-800 group-hover:text-blue-700">{r.label}</span>
                  <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-blue-600" />
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        <div className="mt-14 rounded-3xl border border-blue-100 bg-blue-50 p-8">
          <h2 className="font-display text-2xl font-bold text-slate-950">{post.ctaTitle}</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">{post.ctaText}</p>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Order or get pricing instantly on WhatsApp or Telegram. Just send us your requirements and we will reply with a clear quote.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href="/services" className="btn-primary">
              View services <ArrowRight className="h-4 w-4" />
            </Link>
            <WhatsAppButton
              message={post.ctaMessage}
              label="WhatsApp us"
            />
            <TelegramButton
              message={post.ctaMessage}
              label="Telegram us"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
