import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Checkout Cancelled | BulkReviewer",
  robots: { index: false, follow: false },
};

export default function CheckoutCancelPage() {
  return (
    <div className="container-x py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="font-display text-4xl font-bold text-slate-950">Checkout cancelled</h1>
        <p className="mt-4 text-lg text-slate-600">No payment was completed. You can return to the package page and try again.</p>
        <Link href="/services" className="btn-primary mt-8">Browse services</Link>
      </div>
    </div>
  );
}
