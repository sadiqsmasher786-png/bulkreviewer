import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import Stripe from "stripe";
import { db } from "@/db/drizzle";
import { invoices, orders, paymentEvents, payments } from "@/db/schema";
import { getStripe } from "@/lib/stripe";
import { publicRef } from "@/lib/utils";

async function markOrderPaid(orderId: number, paymentIntentId: string | null, sessionId: string | null) {
  const [order] = await db.select().from(orders).where(eq(orders.id, orderId)).limit(1);
  if (!order) return;
  const paymentStatus = "paid";
  const status = order.status === "pending_payment" ? "paid" : order.status;
  await db.update(orders).set({ paymentStatus, status, updatedAt: new Date() }).where(eq(orders.id, orderId));
  if (sessionId) await db.update(payments).set({ status: "paid", providerPaymentIntentId: paymentIntentId, updatedAt: new Date() }).where(eq(payments.providerSessionId, sessionId));
  const [existingInvoice] = await db.select().from(invoices).where(eq(invoices.orderId, orderId)).limit(1);
  if (!existingInvoice) {
    await db.insert(invoices).values({ orderId, invoiceNumber: `INV-${order.publicRef}`, status: "issued", notes: "Generated after successful Stripe payment." });
  }
}

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get("stripe-signature");
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!webhookSecret || !signature) return NextResponse.json({ error: "Missing webhook config" }, { status: 400 });

  let event: Stripe.Event;
  try {
    event = getStripe().webhooks.constructEvent(body, signature, webhookSecret);
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  try {
    await db.insert(paymentEvents).values({ provider: "stripe", eventType: event.type, idempotencyKey: `${event.id}:${event.type}`, payload: event as unknown as Record<string, unknown> }).onConflictDoNothing();
  } catch {
    // idempotent
  }

  const object = event.data.object as Stripe.Checkout.Session | Stripe.PaymentIntent;
  if (event.type === "checkout.session.completed") {
    const session = object as Stripe.Checkout.Session;
    const orderId = Number(session.metadata?.orderId || session.client_reference_id || 0);
    if (orderId) await markOrderPaid(orderId, typeof session.payment_intent === "string" ? session.payment_intent : null, session.id);
  }

  if (event.type === "payment_intent.succeeded") {
    const intent = object as Stripe.PaymentIntent;
    const sessionId = typeof intent.metadata?.checkoutSessionId === "string" ? intent.metadata.checkoutSessionId : null;
    if (sessionId) {
      const [payment] = await db.select().from(payments).where(eq(payments.providerSessionId, sessionId)).limit(1);
      if (payment) await markOrderPaid(payment.orderId, intent.id, sessionId);
    }
  }

  if (event.type === "payment_intent.payment_failed" || event.type === "charge.refunded") {
    const intent = object as Stripe.PaymentIntent;
    const sessionId = typeof intent.metadata?.checkoutSessionId === "string" ? intent.metadata.checkoutSessionId : null;
    if (sessionId) {
      const [payment] = await db.select().from(payments).where(eq(payments.providerSessionId, sessionId)).limit(1);
      if (payment) await db.update(payments).set({ status: event.type === "charge.refunded" ? "refunded" : "failed", updatedAt: new Date() }).where(eq(payments.id, payment.id));
    }
  }

  return NextResponse.json({ received: true });
}
