import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CalendarDays, Clock3, Newspaper } from "lucide-react";
import { BLOG_CATEGORIES, SORTED_BLOG_POSTS, blogPostToIndexEntry } from "@/data/blog";

export const metadata: Metadata = {
  title: "Blog & News | BulkReviewer",
  description:
    "News, product updates, and practical articles from BulkReviewer: SEO tips, review growth strategies, app development insights, and service announcements.",
  keywords: ["bulkreviewer blog", "seo news", "digital marketing articles", "app development news"],
  alternates: { canonical: "/blog" },
};

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://bulkreviewer.com";

const posts = SORTED_BLOG_POSTS.map(blogPostToIndexEntry);

const collectionJsonLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "BulkReviewer Blog",
  description:
    "News, product updates, and practical articles on SEO, reviews, app development, and digital marketing.",
  url: `${siteUrl}/blog`,
  publisher: { "@type": "Organization", name: "BulkReviewer" },
  blogPost: posts.map((p, i) => ({
    "@type": "BlogPosting",
    position: i + 1,
    headline: p.title,
    url: `${siteUrl}${p.href}`,
    datePublished: p.date,
  })),
};

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogPage() {
  return (
    <div className="container-x py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd).replace(/</g, "\\u003c") }} />
      <div className="max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Blog & News</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-slate-950 sm:text-5xl">
          Updates, insights, and practical guides from our team.
        </h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          Service announcements, product updates, and articles on SEO, review growth, app
          development, and digital marketing, written by the people doing the work.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {BLOG_CATEGORIES.map((c) => (
          <span key={c} className="badge badge-blue">{c}</span>
        ))}
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {posts.map((post) => (
          <Link key={post.href} href={post.href} className="card group flex flex-col p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
            <div className="flex items-center justify-between gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <Newspaper className="h-5 w-5" />
              </div>
              <span className="badge badge-blue">{post.tag}</span>
            </div>
            <h2 className="mt-4 text-xl font-bold text-slate-950 group-hover:text-blue-700">{post.title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{post.description}</p>
            <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5" /> {formatDate(post.date)}</span>
              <span className="inline-flex items-center gap-1.5"><Clock3 className="h-3.5 w-3.5" /> {post.readMinutes} min read</span>
            </p>
            <p className="mt-5 text-sm font-semibold text-blue-600">Read <ArrowRight className="ml-1 inline h-4 w-4" /></p>
          </Link>
        ))}
      </div>
    </div>
  );
}
