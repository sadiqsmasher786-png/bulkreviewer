import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | BulkReviewer",
  description:
    "BulkReviewer is a practical growth studio helping businesses improve search visibility, customer reviews, mobile app quality, and custom software with clear deliverables and transparent pricing.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="container-x py-16">
      <div className="max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">About</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-slate-950 sm:text-5xl">A practical growth studio for modern businesses.</h1>
        <div className="mt-8 space-y-5 text-lg leading-8 text-slate-600">
          <p>BulkReviewer helps companies improve the systems that drive trust and growth: search visibility, customer reviews, mobile quality, and custom software.</p>
          <p>We focus on clear deliverables, secure checkout, transparent scope, and work that can be measured after launch.</p>
        </div>
      </div>
    </div>
  );
}
