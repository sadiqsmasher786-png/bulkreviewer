import { z } from "zod";

export const emailSchema = z.string().trim().email().max(255);
export const passwordSchema = z.string().min(8).max(128);

export const registerSchema = z.object({
  name: z.string().trim().min(2).max(160),
  email: emailSchema,
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  password: passwordSchema,
});

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1).max(128),
});

export const leadSchema = z.object({
  name: z.string().trim().min(2).max(160),
  email: emailSchema,
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  company: z.string().trim().max(180).optional().or(z.literal("")),
  serviceInterest: z.string().trim().max(180).optional().or(z.literal("")),
  message: z.string().trim().min(10).max(5000),
  sourcePage: z.string().trim().max(220).optional().or(z.literal("")),
  turnstileToken: z.string().trim().max(2048).optional().or(z.literal("")),
});

export const checkoutSchema = z.object({
  packageSlug: z.string().trim().min(1).max(220),
  customerName: z.string().trim().min(2).max(160),
  customerEmail: emailSchema,
  customerPhone: z.string().trim().max(40).optional().or(z.literal("")),
  companyName: z.string().trim().max(180).optional().or(z.literal("")),
  notes: z.string().trim().max(3000).optional().or(z.literal("")),
  contactChannel: z.enum(["whatsapp", "telegram"]).optional(),
  paymentMethod: z.enum(["bank_transfer", "paypal"]).optional(),
  turnstileToken: z.string().trim().max(2048).optional().or(z.literal("")),
});

export const servicePackageSchema = z.object({
  serviceSlug: z.string().trim().min(1).max(220),
  name: z.string().trim().min(2).max(180),
  slug: z.string().trim().min(2).max(220).optional().or(z.literal("")),
  description: z.string().trim().min(10).max(5000),
  priceDollars: z.coerce.number().positive().max(1_000_000),
  billingType: z.enum(["one_time", "monthly", "custom_quote"]).default("one_time"),
  deliveryTime: z.string().trim().max(80).optional().or(z.literal("")),
  features: z.string().trim().max(5000).optional().or(z.literal("")),
  isPublished: z.coerce.boolean().default(true),
});
