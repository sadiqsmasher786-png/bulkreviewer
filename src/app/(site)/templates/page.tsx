import type { Metadata } from "next";
import { getSeoPagesByFamily } from "@/data/seo-pages";
import { SeoFamilyIndex } from "@/components/SeoFamilyIndex";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Free Templates | WhatsApp Scripts, Review Requests and Bios",
  description: "Copy and paste templates for WhatsApp messages, Google review requests, social media bios, and follow ups that you can use today.",
  alternates: { canonical: "/templates" },
};

export default function TemplatesIndexPage() {
  const pages = getSeoPagesByFamily("template");
  return (
    <SeoFamilyIndex
      eyebrow="Templates"
      title="Ready to use templates."
      description="Copy and paste scripts for WhatsApp, Google review requests, social bios, and follow ups. Adapt them to your business in minutes."
      pages={pages}
      indexPath="/templates"
      indexName="Templates"
    />
  );
}
