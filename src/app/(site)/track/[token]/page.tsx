import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getOrderByTrackingToken } from "@/lib/queries";
import { formatMoney } from "@/lib/utils";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Track Your Order | BulkReviewer",
  description: "Check the status of your BulkReviewer order.",
  robots: { index: false, follow: false },
};

function statusLabel(value: string) {
  return value.replaceAll("_", " ");
}

export default async function TrackOrderPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const data = await getOrderByTrackingToken(token);
  if (!data) notFound();

  const { order, package: pkg, invoice } = data;
  const amountLabel = order.amountCents > 0 ? formatMoney(order.amountCents, order.currency) : "Custom quote";
  const createdAt = new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(order.createdAt);

  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="text-center">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
          Order tracking
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold text-slate-950">
          {order.publicRef}
        </h1>
        <p className="mt-3 text-slate-600">
          Keep this private link safe. It shows only your order status.
        </p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        <div className="card p-6">
          <h2 className="text-lg font-bold text-slate-950">Order summary</h2>
          <div className="mt-5 space-y-3 text-sm text-slate-600">
            <div className="flex justify-between gap-4">
              <span>Package</span>
              <span className="text-right font-semibold text-slate-900">
                {pkg?.name || "Package"}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span>Amount</span>
              <span className="font-semibold text-slate-900">
                {amountLabel}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span>Order status</span>
              <span className="font-semibold capitalize text-slate-900">
                {statusLabel(order.status)}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span>Payment status</span>
              <span className="font-semibold capitalize text-slate-900">
                {statusLabel(order.paymentStatus)}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span>Created</span>
              <span className="font-semibold text-slate-900">{createdAt}</span>
            </div>
            {invoice ? (
              <div className="flex justify-between gap-4">
                <span>Invoice</span>
                <span className="font-semibold text-slate-900">
                  {invoice.invoiceNumber}
                </span>
              </div>
            ) : null}
          </div>
        </div>

        <div className="card p-6">
          <h2 className="text-lg font-bold text-slate-950">What happens next</h2>
          <ol className="mt-5 space-y-4 text-sm text-slate-600">
            <li className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
                1
              </span>
              <span>
                We confirm your order and payment details.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
                2
              </span>
              <span>
                Our team starts delivery and keeps you updated.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
                3
              </span>
              <span>
                You approve the final result before we mark it complete.
              </span>
            </li>
          </ol>
          <div className="mt-6 flex flex-wrap gap-3">
            <WhatsAppButton
              label="Ask about this order"
              variant="solid"
              message={`Hi, I need help with BulkReviewer order ${order.publicRef}.`}
            />
            <Link href="/services" className="btn-secondary">
              Browse services
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
