import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getOrderForUser } from "@/lib/queries";
import { formatMoney } from "@/lib/utils";

export default async function OrderDetailPage({ params }: { params: Promise<{ publicRef: string }> }) {
  const session = await getSession();
  if (!session || session.role !== "client") redirect("/login");
  const { publicRef } = await params;
  const data = await getOrderForUser(session.userId, publicRef);
  if (!data) notFound();
  const { order, package: pkg, invoice } = data;
  return (
    <div className="container-x py-16">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Order</p>
          <h1 className="mt-2 font-display text-4xl font-bold text-slate-950">{order.publicRef}</h1>
        </div>
        <Link href="/account/orders" className="btn-secondary">Back to orders</Link>
      </div>
      <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="card p-6">
          <h2 className="text-lg font-bold text-slate-950">Summary</h2>
          <div className="mt-5 space-y-3 text-sm text-slate-600">
            <div className="flex justify-between"><span>Package</span><span className="font-semibold text-slate-900">{pkg?.name || "Package"}</span></div>
            <div className="flex justify-between"><span>Amount</span><span className="font-semibold text-slate-900">{formatMoney(order.amountCents, order.currency)}</span></div>
            <div className="flex justify-between"><span>Status</span><span className="font-semibold text-slate-900">{order.status.replace("_", " ")}</span></div>
            <div className="flex justify-between"><span>Payment</span><span className="font-semibold text-slate-900">{order.paymentStatus}</span></div>
            {invoice ? <div className="flex justify-between"><span>Invoice</span><span className="font-semibold text-slate-900">{invoice.invoiceNumber}</span></div> : null}
          </div>
        </div>
        <div className="card p-6">
          <h2 className="text-lg font-bold text-slate-950">Timeline</h2>
          <div className="mt-5 space-y-4">
            {["Order created", "Payment confirmed", "Work started", "Delivered"].map((step: any, index: any) => (
              <div key={step} className="flex items-center gap-3 text-sm">
                <div className={`h-3 w-3 rounded-full ${index === 0 ? "bg-blue-600" : "bg-slate-300"}`} />
                <span className={index === 0 ? "font-semibold text-slate-900" : "text-slate-500"}>{step}</span>
              </div>
            ))}
          </div>
          {order.notes ? <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600"><span className="font-semibold text-slate-900">Notes:</span> {order.notes}</div> : null}
        </div>
      </div>
    </div>
  );
}