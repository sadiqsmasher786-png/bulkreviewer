import type { Metadata } from "next";
import { getSeoPagesByFamily } from "@/data/seo-pages";
import { SeoFamilyIndex } from "@/components/SeoFamilyIndex";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Questions and Answers | SEO, Reviews, Websites and Apps",
  description: "Direct answers to common questions about SEO, Google reviews, websites, apps, pricing, and timelines. Clear answers, no fluff.",
  alternates: { canonical: "/answers" },
};

export default function AnswersIndexPage() {
  const pages = getSeoPagesByFamily("answer");
  return (
    <SeoFamilyIndex
      eyebrow="Answers"
      title="Questions, answered."
      description="Straight answers to the questions business owners ask most about SEO, reviews, websites, apps, and pricing."
      pages={pages}
      indexPath="/answers"
      indexName="Questions and Answers"
    />
  );
}
