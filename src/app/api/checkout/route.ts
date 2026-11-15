import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db/drizzle";
import { invoices, orders, payments, servicePackages, users } from "@/db/schema";
import { checkoutSchema } from "@/lib/validators";
import { getSession } from "@/lib/auth";
import { getStripe } from "@/lib/stripe";
import { formatMoney, publicRef } from "@/lib/utils";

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
    paymentProvider: "stripe",
    notes: parsed.data.notes || null,
  }).returning();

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
