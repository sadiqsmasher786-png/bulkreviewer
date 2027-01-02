import type { Metadata } from "next";
import { getSeoPagesByFamily } from "@/data/seo-pages";
import { SeoFamilyIndex } from "@/components/SeoFamilyIndex";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Pricing Guides | What SEO, Reviews, Websites and Apps Cost",
  description: "Transparent pricing guides for SEO, Google reviews, websites, apps, and marketing services. Real numbers, no hidden fees.",
  alternates: { canonical: "/cost" },
};

export default function CostIndexPage() {
  const pages = getSeoPagesByFamily("cost");
  return (
    <SeoFamilyIndex
      eyebrow="Pricing"
      title="What things actually cost."
      description="Clear pricing guides for the services business owners ask about most. Real numbers, honest ranges, no sales pitch."
      pages={pages}
      indexPath="/cost"
      indexName="Pricing Guides"
    />
  );
}
