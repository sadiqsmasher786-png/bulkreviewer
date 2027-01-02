import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSeoPageByPath } from "@/data/seo-pages";
import { SeoPageArticle } from "@/components/SeoPageArticle";
import { seoSlugMetadata, seoSlugParams } from "@/lib/seo-families";

export const revalidate = 86400;
export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return seoSlugParams("cost", "/cost");
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return seoSlugMetadata("cost", "/cost", params);
}

export default async function CostPage({ params }: Props) {
  const { slug } = await params;
  const page = getSeoPageByPath(`/cost/${slug}`);
  if (!page) notFound();
  return <SeoPageArticle page={page} />;
}
