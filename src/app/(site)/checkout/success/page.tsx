import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Order Submitted | BulkReviewer",
  robots: { index: false, follow: false },
};

export default function CheckoutSuccessPage() {
  return (
    <div className="container-x py-20">
      <div className="mx-auto max-w-2xl text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 text-2xl">✓</div>
        <h1 className="mt-6 font-display text-4xl font-bold text-slate-950">Payment submitted</h1>
        <p className="mt-4 text-lg text-slate-600">Your order has been created. Stripe webhook confirmation will update the final payment status automatically.</p>
        <div className="mt-8 flex justify-center gap-4">
          <Link href="/account/orders" className="btn-primary">View orders</Link>
          <Link href="/services" className="btn-secondary">Back to services</Link>
        </div>
      </div>
    </div>
  );
}
