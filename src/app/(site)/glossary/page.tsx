import type { Metadata } from "next";
import { getSeoPagesByFamily } from "@/data/seo-pages";
import { SeoFamilyIndex } from "@/components/SeoFamilyIndex";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "SEO Glossary | 300+ Marketing Terms Explained",
  description: "Plain English definitions for SEO, local SEO, reviews, social media, web development, and marketing terms. Every term explained with examples and practical tips.",
  alternates: { canonical: "/glossary" },
};

export default function GlossaryIndexPage() {
  const pages = getSeoPagesByFamily("glossary").sort((a, b) => a.h1.localeCompare(b.h1));
  return (
    <SeoFamilyIndex
      eyebrow="Glossary"
      title="SEO and marketing terms, explained."
      description="Short, practical definitions for the words you see in SEO, reviews, social media, and web development. No jargon, just clear answers."
      pages={pages}
      indexPath="/glossary"
      indexName="SEO Glossary"
    />
  );
}
