import type { Metadata } from "next";
import { getSeoPagesByFamily } from "@/data/seo-pages";
import { SeoFamilyIndex } from "@/components/SeoFamilyIndex";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Comparisons | Services, Packages and Approaches",
  description: "Honest side by side comparisons of SEO services, review growth options, website packages, and marketing approaches to help you choose.",
  alternates: { canonical: "/compare" },
};

export default function CompareIndexPage() {
  const pages = getSeoPagesByFamily("compare");
  return (
    <SeoFamilyIndex
      eyebrow="Compare"
      title="Side by side comparisons."
      description="We compare the options so you can pick the right service, package, or approach for your business without the guesswork."
      pages={pages}
      indexPath="/compare"
      indexName="Comparisons"
    />
  );
}
