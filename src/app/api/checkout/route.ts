import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db/drizzle";
import { invoices, orders, payments, servicePackages, siteConfig, users } from "@/db/schema";
import { checkoutSchema } from "@/lib/validators";
import { getSession } from "@/lib/auth";
import { getStripe } from "@/lib/stripe";
import { formatMoney, publicRef } from "@/lib/utils";

function stripeEnabled() {
  return Boolean(process.env.STRIPE_SECRET_KEY && process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY && process.env.STRIPE_WEBHOOK_SECRET);
}

function useStripeFor(pkg: any) {
  return pkg.billingType === "one_time" && stripeEnabled();
}

function buildWhatsAppMessage(order: any, pkg: any) {
  const amountLine = pkg.billingType === "performance" && pkg.priceCents > 0
    ? `Rate: ${formatMoney(pkg.priceCents, order.currency)} per unique verified review (negotiable)`
    : pkg.billingType === "custom_quote" || pkg.priceCents === 0
      ? "Pricing: custom quote — negotiable"
      : `Amount: ${formatMoney(order.amountCents, order.currency)}`;
  const lines = [
    `New BulkReviewer order`,
    `Order: ${order.publicRef}`,
    `Package: ${pkg.name}`,
    amountLine,
    `Name: ${order.customerName}`,
    `Email: ${order.customerEmail}`,
    order.customerPhone ? `Phone: ${order.customerPhone}` : null,
    order.companyName ? `Company: ${order.companyName}` : null,
    order.notes ? `Notes: ${order.notes}` : null,
  ].filter(Boolean);
  return lines.join("\n");
}

export async function POST(request: Request) {
  const form = await request.formData();
  const parsed = checkoutSchema.safeParse(Object.fromEntries(form.entries()));
  if (!parsed.success) return NextResponse.redirect(new URL("/services", request.url), 303);

  const [pkg] = await db.select().from(servicePackages).where(eq(servicePackages.slug, parsed.data.packageSlug)).limit(1);
  if (!pkg || !pkg.isPublished) return NextResponse.redirect(new URL("/services", request.url), 303);

  const session = await getSession();
  let userId = session?.userId ?? null;
  if (!userId) {
    const [existing] = await db.select().from(users).where(eq(users.email, parsed.data.customerEmail)).limit(1);
    userId = existing?.id ?? null;
  }

  const ref = publicRef();
  const [order] = await db.insert(orders).values({
    publicRef: ref,
    userId,
    customerName: parsed.data.customerName,
    customerEmail: parsed.data.customerEmail,
    customerPhone: parsed.data.customerPhone || null,
    companyName: parsed.data.companyName || null,
    packageId: pkg.id,
    amountCents: pkg.priceCents,
    currency: pkg.currency,
    status: "pending_payment",
    paymentStatus: "pending",
    paymentProvider: useStripeFor(pkg) ? "stripe" : "whatsapp",
    notes: parsed.data.notes || null,
  }).returning();

  if (!useStripeFor(pkg)) {
    const [config] = await db.select().from(siteConfig).where(eq(siteConfig.id, 1)).limit(1);
    const whatsapp = config?.whatsappE164 || process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";
    const message = encodeURIComponent(buildWhatsAppMessage(order, pkg));
    const url = whatsapp ? `https://wa.me/${whatsapp}?text=${message}` : `/account/orders/${order.publicRef}`;
    return NextResponse.redirect(url, 303);
  }

  const stripe = getStripe();
  const origin = process.env.NEXT_PUBLIC_SITE_URL || new URL(request.url).origin;
  const checkoutSession = await stripe.checkout.sessions.create({
    mode: "payment",
    customer_email: parsed.data.customerEmail,
    line_items: [{
      quantity: 1,
      price_data: {
        currency: pkg.currency,
        unit_amount: pkg.priceCents,
        product_data: { name: pkg.name, description: pkg.description.slice(0, 500) },
      },
    }],
    metadata: { orderId: String(order.id), publicRef: order.publicRef },
    success_url: `${origin}/checkout/success?order=${order.publicRef}`,
    cancel_url: `${origin}/checkout/cancel`,
  });

  await db.insert(payments).values({
    orderId: order.id,
    provider: "stripe",
    providerSessionId: checkoutSession.id,
    amountCents: pkg.priceCents,
    currency: pkg.currency,
    status: "pending",
    rawMeta: { checkoutUrl: checkoutSession.url },
  });

  if (checkoutSession.url) return NextResponse.redirect(checkoutSession.url, 303);
  return NextResponse.redirect(new URL("/checkout/cancel", request.url), 303);
}
