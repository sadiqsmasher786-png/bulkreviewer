import type { ReactNode } from "react";
import { getSiteConfig } from "@/lib/queries";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

const FALLBACK_PHONE = "447424129299";
const DEFAULT_MESSAGE = "Hi, I have a question about your services.";

type Props = {
  /** Plain text prefilled into the WhatsApp chat. Encoded automatically. */
  message?: string;
  /** Visible label next to the icon. */
  label?: ReactNode;
  /** "solid" = brand green button, "outline" = secondary bordered button. */
  variant?: "solid" | "outline";
  className?: string;
  iconClassName?: string;
};

/**
 * Shared WhatsApp CTA. Resolves the number from site config / env (single
 * source of truth, same as FloatingContact) and renders the official glyph.
 */
export async function WhatsAppButton({
  message = DEFAULT_MESSAGE,
  label = "WhatsApp us",
  variant = "outline",
  className = "",
  iconClassName = "h-4 w-4",
}: Props) {
  const config = await getSiteConfig();
  const phone = config?.whatsappE164 || process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || FALLBACK_PHONE;
  const href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${variant === "solid" ? "btn-whatsapp" : "btn-secondary"}${className ? ` ${className}` : ""}`}
    >
      <WhatsAppIcon className={iconClassName} />
      {label}
    </a>
  );
}
