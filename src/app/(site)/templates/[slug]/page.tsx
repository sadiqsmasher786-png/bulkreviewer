import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSeoPageByPath } from "@/data/seo-pages";
import { SeoPageArticle } from "@/components/SeoPageArticle";
import { seoSlugMetadata, seoSlugParams } from "@/lib/seo-families";

export const revalidate = 86400;
export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return seoSlugParams("template", "/templates");
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return seoSlugMetadata("template", "/templates", params);
}

export default async function TemplatePage({ params }: Props) {
  const { slug } = await params;
  const page = getSeoPageByPath(`/templates/${slug}`);
  if (!page) notFound();
  return <SeoPageArticle page={page} />;
}
