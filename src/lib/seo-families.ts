import type { Metadata } from "next";
import { getSeoPageByPath, getSeoPagesByFamily } from "@/data/seo-pages";
import type { SeoPageFamily } from "@/data/seo-pages";

export const SEO_FAMILY_ROUTES: Record<
  Exclude<SeoPageFamily, "solution" | "tool">,
  { prefix: string; label: string; plural: string }
> = {
  glossary: { prefix: "/glossary", label: "Glossary", plural: "SEO glossary" },
  answer: { prefix: "/answers", label: "Answers", plural: "Questions and answers" },
  compare: { prefix: "/compare", label: "Compare", plural: "Comparisons" },
  cost: { prefix: "/cost", label: "Cost guides", plural: "Pricing guides" },
  template: { prefix: "/templates", label: "Templates", plural: "Templates" },
};

export function familyRoute(family: SeoPageFamily) {
  if (family === "solution") return { prefix: "/solutions", label: "Solutions", plural: "Solutions" };
  if (family === "tool") return { prefix: "/tools", label: "Tools", plural: "Tools" };
  return SEO_FAMILY_ROUTES[family];
}

export function seoSlugParams(family: SeoPageFamily, prefix: string) {
  return getSeoPagesByFamily(family).map((page) => ({
    slug: page.path.slice(prefix.length + 1),
  }));
}

export async function seoSlugMetadata(
  family: SeoPageFamily,
  prefix: string,
  params: Promise<{ slug: string }>,
): Promise<Metadata> {
  const { slug } = await params;
  const page = getSeoPageByPath(`${prefix}/${slug}`);
  if (!page) return { robots: { index: false, follow: false } };
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: page.path },
    openGraph: { title: `${page.title} | BulkReviewer`, description: page.description, url: page.path, type: "article" },
    twitter: { card: "summary_large_image", title: `${page.title} | BulkReviewer`, description: page.description },
  };
}
