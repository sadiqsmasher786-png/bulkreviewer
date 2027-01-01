/**
 * Shared WhatsApp/Telegram link builders.
 *
 * Isomorphic: safe to import from both server and client components.
 * Server components should prefer `getContactInfo()` (below) which merges the
 * admin-editable site config with env fallbacks; client components use the
 * `NEXT_PUBLIC_*` env helpers directly.
 */

const FALLBACK_WHATSAPP_PHONE = "447424129299";

export function envWhatsAppPhone(): string {
  return (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || FALLBACK_WHATSAPP_PHONE).replace(/\D/g, "");
}

export function envTelegramUsername(): string {
  return (process.env.NEXT_PUBLIC_TELEGRAM_USERNAME || "").replace(/^@/, "").trim();
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  const digits = phone.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message.trim())}`;
}

export function buildTelegramUrl(username: string, message?: string): string {
  const handle = username.replace(/^@/, "").trim();
  if (!handle) return "";
  const base = `https://t.me/${handle}`;
  return message && message.trim() ? `${base}?text=${encodeURIComponent(message.trim())}` : base;
}

/** Client-safe helpers that only rely on NEXT_PUBLIC_* env vars. */
export function buildEnvWhatsAppUrl(message: string): string {
  return buildWhatsAppUrl(envWhatsAppPhone(), message);
}

export function buildEnvTelegramUrl(message?: string): string {
  const user = envTelegramUsername();
  // Fall back to the legacy phone-as-handle behavior so links never go dead.
  return buildTelegramUrl(user || envWhatsAppPhone(), message);
}
