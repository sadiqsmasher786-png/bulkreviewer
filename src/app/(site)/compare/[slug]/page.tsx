import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSeoPageByPath } from "@/data/seo-pages";
import { SeoPageArticle } from "@/components/SeoPageArticle";
import { seoSlugMetadata, seoSlugParams } from "@/lib/seo-families";

export const revalidate = 86400;
export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return seoSlugParams("compare", "/compare");
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return seoSlugMetadata("compare", "/compare", params);
}

export default async function ComparePage({ params }: Props) {
  const { slug } = await params;
  const page = getSeoPageByPath(`/compare/${slug}`);
  if (!page) notFound();
  return <SeoPageArticle page={page} />;
}
