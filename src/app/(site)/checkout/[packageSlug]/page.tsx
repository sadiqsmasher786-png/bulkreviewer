import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2, Send } from "lucide-react";
import { getPublishedPackages, getServicePackageBySlug } from "@/lib/queries";
import { formatMoney } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { TurnstileField } from "@/components/TurnstileField";

export const revalidate = 3600;

export async function generateStaticParams() {
  try {
    const pkgs = await getPublishedPackages();
    return pkgs.map((p: any) => ({ packageSlug: p.slug }));
  } catch {
    return [];
  }
}

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function CheckoutPage({ params }: { params: Promise<{ packageSlug: string }> }) {
  const { packageSlug } = await params;
  const data = await getServicePackageBySlug(packageSlug);
  if (!data) notFound();
  const { package: pkg, service } = data;
  const isPerformance = pkg.billingType === "performance";
  const isQuote = pkg.billingType === "custom_quote" || pkg.priceCents === 0;
  const useStripe = pkg.billingType === "one_time" && process.env.CHECKOUT_PROVIDER === "stripe" && Boolean(process.env.STRIPE_SECRET_KEY && process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY && process.env.STRIPE_WEBHOOK_SECRET);
  const priceLabel = isPerformance && pkg.priceCents > 0
    ? `${formatMoney(pkg.priceCents, pkg.currency)} custom rate`
    : isQuote ? "Custom quote" : formatMoney(pkg.priceCents, pkg.currency);

  return (
    <div className="container-x py-16">
      <div className="mx-auto max-w-5xl">
        <nav className="flex items-center gap-2 text-sm text-slate-500">
          <Link href="/services" className="hover:text-blue-600">Services</Link>
          <span>/</span>
          {service ? <Link href={`/services/${service.slug}`} className="hover:text-blue-600">{service.name}</Link> : null}
          <span>/</span>
          <span className="font-semibold text-slate-800">Checkout</span>
        </nav>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Checkout</p>
            <h1 className="mt-3 font-display text-4xl font-bold text-slate-950">{pkg.name}</h1>
            <p className="mt-3 text-slate-600">{service?.name || "Service package"} · {pkg.deliveryTime || "Custom timeline"}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-slate-500">{isPerformance ? "Rate" : isQuote ? "Pricing" : "Total"}</p>
            <p className="text-3xl font-bold text-slate-950">{priceLabel}</p>
            <span className="badge badge-blue mt-1">{isPerformance ? "performance based" : pkg.billingType.replace("_", " ")}</span>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="card p-6">
            <h2 className="text-lg font-bold text-slate-950">Your details</h2>
            <p className="mt-1 text-sm text-slate-500">We’ll use these to confirm your order and send updates.</p>
            <form action="/api/checkout" method="post" className="mt-6 space-y-4">
              <input type="hidden" name="packageSlug" value={pkg.slug} />
              <div className="grid gap-4 sm:grid-cols-2">
                <div><label className="label">Full name *</label><input name="customerName" className="input" required placeholder="Your name" /></div>
                <div><label className="label">Email *</label><input name="customerEmail" type="email" className="input" required placeholder="you@company.com" /></div>
                <div><label className="label">Phone</label><input name="customerPhone" className="input" placeholder="+1 555 000 0000" /></div>
                <div><label className="label">Company</label><input name="companyName" className="input" placeholder="Company name" /></div>
              </div>
              <div><label className="label">Project notes</label><textarea name="notes" className="input min-h-28" placeholder="Tell us about your goals, timeline, or links we should know about…" /></div>
              {useStripe ? null : (
                <fieldset>
                  <legend className="label">Payment method</legend>
                  <div className="mt-2 grid gap-3 sm:grid-cols-2">
                    <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 p-3 transition has-checked:border-blue-500 has-checked:bg-blue-50">
                      <input type="radio" name="paymentMethod" value="bank_transfer" defaultChecked className="h-4 w-4 accent-blue-600" />
                      <span className="text-sm font-semibold text-slate-800">Bank transfer</span>
                    </label>
                    <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 p-3 transition has-checked:border-blue-500 has-checked:bg-blue-50">
                      <input type="radio" name="paymentMethod" value="paypal" className="h-4 w-4 accent-blue-600" />
                      <span className="text-sm font-semibold text-slate-800">PayPal</span>
                    </label>
                  </div>
                  <p className="mt-2 text-xs text-slate-500">We accept bank transfer and PayPal only. Payment details are shared after you send your order.</p>
                </fieldset>
              )}
              <TurnstileField name="turnstileToken" action="checkout" className="pt-1" />
              {useStripe ? (
                <button className="btn-primary w-full" type="submit">Continue to Stripe</button>
              ) : (
                <div className="grid gap-3 sm:grid-cols-2">
                  <button className="btn-whatsapp" type="submit" name="contactChannel" value="whatsapp"><WhatsAppIcon className="h-4 w-4" /> Send via WhatsApp</button>
                  <button className="btn-secondary" type="submit" name="contactChannel" value="telegram"><Send className="h-4 w-4" /> Send via Telegram</button>
                </div>
              )}
            </form>
            <p className="mt-4 text-xs text-slate-500">Need something custom? <Link href="/contact" className="text-blue-600 hover:underline">Request a quote</Link>.</p>
          </div>

          <div className="space-y-6">
            <div className="card p-6">
              <h2 className="text-lg font-bold text-slate-950">Order summary</h2>
              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <p className="font-semibold text-slate-950">{pkg.name}</p>
                  <p className="mt-1 text-sm text-slate-500">{service?.name || "Service"} · {pkg.deliveryTime || "Custom"}</p>
                </div>
                <p className="font-bold text-slate-950">{priceLabel}</p>
              </div>
              <div className="my-4 border-t border-slate-100" />
              <ul className="space-y-2 text-sm text-slate-700">
                {(pkg.features as string[]).map((feature: any) => <li key={feature} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-600" />{feature}</li>)}
              </ul>
            </div>
            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5 text-sm leading-6 text-blue-900">
              <strong>What happens next?</strong> After you submit, we confirm your order on WhatsApp, agree on scope and timeline, then deliver the work with a report.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
