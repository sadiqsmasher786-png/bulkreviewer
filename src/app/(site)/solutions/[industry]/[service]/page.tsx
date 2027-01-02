import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSeoPageByPath, getSeoPagesByFamily } from "@/data/seo-pages";
import { SeoPageArticle } from "@/components/SeoPageArticle";

export const revalidate = 86400;
export const dynamicParams = false;

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://bulkreviewer.com";

type Props = {
  params: Promise<{ industry: string; service: string }>;
};

export function generateStaticParams() {
  return getSeoPagesByFamily("solution").map((page) => ({
    industry: page.params.industry,
    service: page.params.service,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { industry, service } = await params;
  const page = getSeoPageByPath(`/solutions/${industry}/${service}`);
  if (!page) return { robots: { index: false, follow: false } };

  return {
    title: page.title,
    description: page.description,
    keywords: [page.h1, "google review growth", "local seo", "customer reviews", "google business profile"],
    alternates: { canonical: page.path },
    openGraph: {
      title: `${page.title} | BulkReviewer`,
      description: page.description,
      url: page.path,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${page.title} | BulkReviewer`,
      description: page.description,
    },
  };
}

export default async function SolutionPage({ params }: Props) {
  const { industry, service } = await params;
  const page = getSeoPageByPath(`/solutions/${industry}/${service}`);
  if (!page) notFound();

  return <SeoPageArticle page={page} />;
}
