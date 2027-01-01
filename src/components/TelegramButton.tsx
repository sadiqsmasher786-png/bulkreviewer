import type { ReactNode } from "react";
import { Send } from "lucide-react";
import { getSiteConfig } from "@/lib/queries";
import { envTelegramUsername } from "@/lib/contact-links";

const FALLBACK_PHONE = "447424129299";
const DEFAULT_MESSAGE = "Hi, I have a question about your services.";

type Props = {
  /** Plain text prefilled into the Telegram chat. Encoded automatically. */
  message?: string;
  /** Visible label next to the icon. */
  label?: ReactNode;
  className?: string;
  iconClassName?: string;
};

/**
 * Shared Telegram CTA. Resolves the contact handle from site config / env
 * (same source as WhatsAppButton and FloatingContact).
 */
export async function TelegramButton({
  message = DEFAULT_MESSAGE,
  label = "Telegram us",
  className = "",
  iconClassName = "h-4 w-4",
}: Props) {
  const config = await getSiteConfig();
  // Telegram needs a username (t.me/<handle>); NEXT_PUBLIC_TELEGRAM_USERNAME is
  // preferred, with the WhatsApp number kept only as a legacy fallback.
  const handle = envTelegramUsername() || config?.whatsappE164 || process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || FALLBACK_PHONE;
  const href = `https://t.me/${handle}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-secondary${className ? ` ${className}` : ""}`}
      style={{ background: "#229ED9", borderColor: "#229ED9", color: "#fff" }}
    >
      <Send className={iconClassName} />
      {label}
    </a>
  );
}
