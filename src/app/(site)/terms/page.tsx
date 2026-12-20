import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | BulkReviewer",
  description: "The terms that govern purchases and services provided by BulkReviewer.",
  alternates: { canonical: "/terms" },
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <div className="container-x py-16">
      <div className="max-w-3xl">
        <h1 className="font-display text-4xl font-bold text-slate-950">Terms of service</h1>
        <div className="mt-6 space-y-4 text-slate-600 leading-7">
          <p>By purchasing a service package, you agree to provide accurate project details and timely feedback required to deliver the work.</p>
          <p>Deliverables, timelines, and scope are defined in the selected package or custom proposal.</p>
          <p>We do not provide fake reviews, fabricated testimonials, or services that violate third-party platform policies.</p>
        </div>
      </div>
    </div>
  );
}
