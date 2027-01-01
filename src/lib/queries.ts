import { and, asc, count, desc, eq, inArray } from "drizzle-orm";
import { db } from "@/db/drizzle";
import { invoices, leads, orders, serviceCategories, servicePackages, services, siteConfig, users } from "@/db/schema";

const emptyArray: any[] = [];

export async function getSiteConfig() {
  if (!db) return null;
  const [row] = await db.select().from(siteConfig).where(eq(siteConfig.id, 1)).limit(1);
  return row ?? null;
}

export async function getPublishedServices() {
  if (!db) return emptyArray;
  return db.select().from(services).where(eq(services.isPublished, true)).orderBy(asc(services.sortOrder), asc(services.name));
}

export async function getServiceBySlug(slug: string) {
  if (!db) return null;
  const [service] = await db.select().from(services).where(and(eq(services.slug, slug), eq(services.isPublished, true))).limit(1);
  if (!service) return null;
  const packages = await db.select().from(servicePackages).where(and(eq(servicePackages.serviceId, service.id), eq(servicePackages.isPublished, true))).orderBy(asc(servicePackages.sortOrder), asc(servicePackages.priceCents));
  return { ...service, packages };
}

export async function getPublishedPackages() {
  if (!db) return emptyArray;
  return db.select().from(servicePackages).where(eq(servicePackages.isPublished, true)).orderBy(asc(servicePackages.sortOrder), asc(servicePackages.priceCents));
}

export async function getAllServiceCategories() {
  if (!db) return emptyArray;
  return db.select().from(serviceCategories).where(eq(serviceCategories.isPublished, true)).orderBy(asc(serviceCategories.sortOrder), asc(serviceCategories.name));
}

export async function getPublishedPackagesForServices(serviceIds: number[]) {
  if (!db || serviceIds.length === 0) return emptyArray;
  return db.select().from(servicePackages).where(and(eq(servicePackages.isPublished, true), inArray(servicePackages.serviceId, serviceIds))).orderBy(asc(servicePackages.priceCents));
}

export async function getFeaturedServices() {
  if (!db) return emptyArray;
  return db.select().from(services).where(and(eq(services.isPublished, true), eq(services.isFeatured, true))).orderBy(asc(services.sortOrder), asc(services.name)).limit(6);
}

export async function getAllServicesAdmin() {
  if (!db) return emptyArray;
  return db.select().from(services).orderBy(desc(services.updatedAt));
}

export async function getAllPackagesAdmin() {
  if (!db) return emptyArray;
  return db.select().from(servicePackages).orderBy(desc(servicePackages.updatedAt));
}

export async function getOrdersForUser(userId: number) {
  if (!db) return emptyArray;
  return db.select().from(orders).where(eq(orders.userId, userId)).orderBy(desc(orders.createdAt));
}

export async function getOrderForUser(userId: number, publicRefValue: string) {
  if (!db) return null;
  const [order] = await db.select().from(orders).where(and(eq(orders.userId, userId), eq(orders.publicRef, publicRefValue))).limit(1);
  if (!order) return null;
  const [pkg] = await db.select().from(servicePackages).where(eq(servicePackages.id, order.packageId)).limit(1);
  const [invoice] = await db.select().from(invoices).where(eq(invoices.orderId, order.id)).limit(1);
  return { order, package: pkg ?? null, invoice: invoice ?? null };
}

export async function getOrderByTrackingToken(trackingToken: string) {
  if (!db) return null;
  const [order] = await db.select().from(orders).where(eq(orders.trackingToken, trackingToken)).limit(1);
  if (!order) return null;
  const [pkg] = await db.select().from(servicePackages).where(eq(servicePackages.id, order.packageId)).limit(1);
  const [invoice] = await db.select().from(invoices).where(eq(invoices.orderId, order.id)).limit(1);
  return { order, package: pkg ?? null, invoice: invoice ?? null };
}

export async function getAdminOverview() {
  if (!db) return { leadCount: 0, orderCount: 0, paidOrderCount: 0, recentOrders: emptyArray, recentLeads: emptyArray };
  const [leadCount] = await db.select({ value: count() }).from(leads);
  const [orderCount] = await db.select({ value: count() }).from(orders);
  const [paidOrders] = await db.select({ value: count() }).from(orders).where(eq(orders.paymentStatus, "paid"));
  const recentOrders = await db.select().from(orders).orderBy(desc(orders.createdAt)).limit(8);
  const recentLeads = await db.select().from(leads).orderBy(desc(leads.createdAt)).limit(8);
  return { leadCount: Number(leadCount?.value ?? 0), orderCount: Number(orderCount?.value ?? 0), paidOrderCount: Number(paidOrders?.value ?? 0), recentOrders, recentLeads };
}

export async function getAllOrdersAdmin() {
  if (!db) return emptyArray;
  return db.select().from(orders).orderBy(desc(orders.createdAt));
}

export async function getAllLeadsAdmin() {
  if (!db) return emptyArray;
  return db.select().from(leads).orderBy(desc(leads.createdAt));
}

export async function getAllUsersAdmin() {
  if (!db) return emptyArray;
  return db.select({ id: users.id, email: users.email, name: users.name, role: users.role, isActive: users.isActive, createdAt: users.createdAt }).from(users).orderBy(desc(users.createdAt));
}

export async function getServicePackageBySlug(slug: string) {
  if (!db) return null;
  const [pkg] = await db.select().from(servicePackages).where(and(eq(servicePackages.slug, slug), eq(servicePackages.isPublished, true))).limit(1);
  if (!pkg) return null;
  const [service] = await db.select().from(services).where(eq(services.id, pkg.serviceId)).limit(1);
  return { package: pkg, service: service ?? null };
}
