import { relations } from "drizzle-orm";
import { boolean, index, integer, jsonb, pgTable, serial, text, timestamp, uniqueIndex, varchar } from "drizzle-orm/pg-core";

export const USER_ROLES = ["admin", "client"] as const;
export type UserRole = (typeof USER_ROLES)[number];

export const ORDER_STATUSES = ["pending_payment", "paid", "in_progress", "completed", "cancelled", "refunded"] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const PAYMENT_STATUSES = ["pending", "paid", "failed", "refunded"] as const;
export type PaymentStatus = (typeof PAYMENT_STATUSES)[number];

export const LEAD_STATUSES = ["new", "contacted", "qualified", "closed", "spam"] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  hashedPassword: varchar("hashed_password", { length: 255 }).notNull(),
  name: varchar("name", { length: 160 }).notNull(),
  phone: varchar("phone", { length: 40 }),
  role: varchar("role", { length: 20 }).default("client").notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const serviceCategories = pgTable("service_categories", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 120 }).notNull(),
  slug: varchar("slug", { length: 140 }).notNull().unique(),
  description: text("description"),
  sortOrder: integer("sort_order").default(0).notNull(),
  isPublished: boolean("is_published").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const services = pgTable("services", {
  id: serial("id").primaryKey(),
  categoryId: integer("category_id").references(() => serviceCategories.id, { onDelete: "restrict" }).notNull(),
  name: varchar("name", { length: 180 }).notNull(),
  slug: varchar("slug", { length: 220 }).notNull().unique(),
  summary: varchar("summary", { length: 300 }).notNull(),
  description: text("description").notNull(),
  icon: varchar("icon", { length: 80 }).default("sparkles"),
  coverImageUrl: varchar("cover_image_url", { length: 500 }),
  isFeatured: boolean("is_featured").default(false).notNull(),
  isPublished: boolean("is_published").default(true).notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (table) => [index("idx_services_category_published").on(table.categoryId, table.isPublished)]);

export const servicePackages = pgTable("service_packages", {
  id: serial("id").primaryKey(),
  serviceId: integer("service_id").references(() => services.id, { onDelete: "cascade" }).notNull(),
  name: varchar("name", { length: 180 }).notNull(),
  slug: varchar("slug", { length: 220 }).notNull().unique(),
  description: text("description").notNull(),
  priceCents: integer("price_cents").notNull(),
  currency: varchar("currency", { length: 8 }).default("usd").notNull(),
  billingType: varchar("billing_type", { length: 30 }).default("one_time").notNull(),
  deliveryTime: varchar("delivery_time", { length: 80 }),
  features: jsonb("features").$type<string[]>().default([]).notNull(),
  isPublished: boolean("is_published").default(true).notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (table) => [index("idx_service_packages_service_published").on(table.serviceId, table.isPublished)]);

export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 160 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 40 }),
  company: varchar("company", { length: 180 }),
  serviceInterest: varchar("service_interest", { length: 180 }),
  message: text("message").notNull(),
  sourcePage: varchar("source_page", { length: 220 }),
  status: varchar("status", { length: 30 }).default("new").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (table) => [index("idx_leads_status_created").on(table.status, table.createdAt)]);

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  publicRef: varchar("public_ref", { length: 24 }).notNull().unique(),
  userId: integer("user_id").references(() => users.id, { onDelete: "set null" }),
  customerName: varchar("customer_name", { length: 160 }).notNull(),
  customerEmail: varchar("customer_email", { length: 255 }).notNull(),
  customerPhone: varchar("customer_phone", { length: 40 }),
  companyName: varchar("company_name", { length: 180 }),
  packageId: integer("package_id").references(() => servicePackages.id, { onDelete: "restrict" }).notNull(),
  amountCents: integer("amount_cents").notNull(),
  currency: varchar("currency", { length: 8 }).notNull(),
  status: varchar("status", { length: 30 }).default("pending_payment").notNull(),
  paymentStatus: varchar("payment_status", { length: 30 }).default("pending").notNull(),
  paymentProvider: varchar("payment_provider", { length: 40 }).default("stripe"),
  trackingToken: varchar("tracking_token", { length: 64 }).notNull().unique(),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (table) => [
  index("idx_orders_user_created").on(table.userId, table.createdAt),
  index("idx_orders_status_created").on(table.status, table.createdAt),
  index("idx_orders_payment_status").on(table.paymentStatus),
]);

export const payments = pgTable("payments", {
  id: serial("id").primaryKey(),
  orderId: integer("order_id").references(() => orders.id, { onDelete: "cascade" }).notNull(),
  provider: varchar("provider", { length: 40 }).default("stripe").notNull(),
  providerSessionId: varchar("provider_session_id", { length: 255 }).unique(),
  providerPaymentIntentId: varchar("provider_payment_intent_id", { length: 255 }),
  amountCents: integer("amount_cents").notNull(),
  currency: varchar("currency", { length: 8 }).notNull(),
  status: varchar("status", { length: 30 }).default("pending").notNull(),
  rawMeta: jsonb("raw_meta").$type<Record<string, unknown>>().default({}).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (table) => [index("idx_payments_order").on(table.orderId)]);

export const paymentEvents = pgTable("payment_events", {
  id: serial("id").primaryKey(),
  paymentId: integer("payment_id").references(() => payments.id, { onDelete: "cascade" }),
  provider: varchar("provider", { length: 40 }).default("stripe").notNull(),
  eventType: varchar("event_type", { length: 120 }).notNull(),
  idempotencyKey: varchar("idempotency_key", { length: 191 }).notNull().unique(),
  payload: jsonb("payload").$type<Record<string, unknown>>().notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const invoices = pgTable("invoices", {
  id: serial("id").primaryKey(),
  orderId: integer("order_id").references(() => orders.id, { onDelete: "cascade" }).notNull(),
  invoiceNumber: varchar("invoice_number", { length: 60 }).notNull().unique(),
  status: varchar("status", { length: 30 }).default("issued").notNull(),
  issuedAt: timestamp("issued_at").defaultNow().notNull(),
  notes: text("notes"),
}, (table) => [index("idx_invoices_order").on(table.orderId)]);

export const siteConfig = pgTable("site_config", {
  id: integer("id").primaryKey().default(1),
  brandName: varchar("brand_name", { length: 120 }).default("BulkReviewer").notNull(),
  tagline: varchar("tagline", { length: 180 }).default("Technical SEO, review growth systems, app testing, and custom software services.").notNull(),
  contactEmail: varchar("contact_email", { length: 255 }),
  phone: varchar("phone", { length: 60 }),
  whatsappE164: varchar("whatsapp_e164", { length: 30 }),
  address: text("address"),
  defaultCurrency: varchar("default_currency", { length: 8 }).default("usd").notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const rateLimits = pgTable("rate_limits", {
  key: varchar("key", { length: 255 }).primaryKey(),
  count: integer("count").notNull().default(0),
  resetAt: timestamp("reset_at").notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const usersRelations = relations(users, ({ many }) => ({ orders: many(orders) }));
export const serviceCategoriesRelations = relations(serviceCategories, ({ many }) => ({ services: many(services) }));
export const servicesRelations = relations(services, ({ one, many }) => ({
  category: one(serviceCategories, { fields: [services.categoryId], references: [serviceCategories.id] }),
  packages: many(servicePackages),
}));
export const servicePackagesRelations = relations(servicePackages, ({ one, many }) => ({
  service: one(services, { fields: [servicePackages.serviceId], references: [services.id] }),
  orders: many(orders),
}));
export const ordersRelations = relations(orders, ({ one, many }) => ({
  user: one(users, { fields: [orders.userId], references: [users.id] }),
  package: one(servicePackages, { fields: [orders.packageId], references: [servicePackages.id] }),
  payments: many(payments),
  invoices: many(invoices),
}));
export const paymentsRelations = relations(payments, ({ one, many }) => ({
  order: one(orders, { fields: [payments.orderId], references: [orders.id] }),
  events: many(paymentEvents),
}));
export const paymentEventsRelations = relations(paymentEvents, ({ one }) => ({ payment: one(payments, { fields: [paymentEvents.paymentId], references: [payments.id] }) }));
export const invoicesRelations = relations(invoices, ({ one }) => ({ order: one(orders, { fields: [invoices.orderId], references: [orders.id] }) }));
