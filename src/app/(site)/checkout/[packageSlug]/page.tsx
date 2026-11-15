import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { getServicePackageBySlug } from "@/lib/queries";
import { formatMoney } from "@/lib/utils";

export default async function CheckoutPage({ params }: { params: Promise<{ packageSlug: string }> }) {
  const { packageSlug } = await params;
  const data = await getServicePackageBySlug(packageSlug);
  if (!data) notFound();
  const { package: pkg, service } = data;
  return (
    <div className="container-x py-16">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Checkout</p>
          <h1 className="mt-3 font-display text-4xl font-bold text-slate-950">{pkg.name}</h1>
          <p className="mt-3 text-slate-600">{service?.name || "Service package"} · {pkg.deliveryTime || "Custom timeline"}</p>
          <div className="card mt-8 p-6">
            <h2 className="text-lg font-bold text-slate-950">What’s included</h2>
            <ul className="mt-4 space-y-2 text-sm text-slate-700">
              {(pkg.features as string[]).map((feature: any) => <li key={feature} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-600" />{feature}</li>)}
            </ul>
          </div>
        </div>
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">{pkg.billingType === "performance" ? "Rate" : pkg.billingType === "custom_quote" || pkg.priceCents === 0 ? "Pricing" : "Total"}</p>
              <p className="mt-1 text-3xl font-bold text-slate-950">
                {pkg.billingType === "performance" && pkg.priceCents > 0 ? `${formatMoney(pkg.priceCents, pkg.currency)} / unique review` : pkg.billingType === "custom_quote" || pkg.priceCents === 0 ? "Custom quote" : formatMoney(pkg.priceCents, pkg.currency)}
              </p>
            </div>
            <span className="badge badge-blue">{pkg.billingType === "performance" ? "performance based" : pkg.billingType.replace("_", " ")}</span>
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-600">{pkg.billingType === "performance" ? "Performance-based pricing — you pay per unique verified review delivered. Packages are negotiable for volume; submit the form and we’ll continue on WhatsApp." : process.env.STRIPE_SECRET_KEY ? "Secure checkout is handled by Stripe. After payment, your order appears in your client account." : "Submit your order and we’ll continue the conversation on WhatsApp."}</p>
          <form action="/api/checkout" method="post" className="mt-6 space-y-4">
            <input type="hidden" name="packageSlug" value={pkg.slug} />
            <div><label className="label">Full name</label><input name="customerName" className="input" required /></div>
            <div><label className="label">Email</label><input name="customerEmail" type="email" className="input" required /></div>
            <div><label className="label">Phone</label><input name="customerPhone" className="input" /></div>
            <div><label className="label">Company</label><input name="companyName" className="input" /></div>
            <div><label className="label">Project notes</label><textarea name="notes" className="input min-h-28" /></div>
            <button className="btn-primary w-full" type="submit">{pkg.billingType === "one_time" && process.env.STRIPE_SECRET_KEY ? "Continue to Stripe" : "Send order via WhatsApp"}</button>
          </form>
          <p className="mt-4 text-xs text-slate-500">Need something custom? <Link href="/contact" className="text-blue-600 hover:underline">Request a quote</Link>.</p>
        </div>
      </div>
    </div>
  );
}