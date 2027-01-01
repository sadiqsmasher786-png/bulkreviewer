import { Send } from "lucide-react";
import { getSiteConfig } from "@/lib/queries";
import { envTelegramUsername } from "@/lib/contact-links";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

const FALLBACK_PHONE = "447424129299";
const DEFAULT_MESSAGE = "Hi, I visited your website and would like a quote for a project.";

export async function FloatingContact() {
  const config = await getSiteConfig();
  const phone = config?.whatsappE164 || process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || FALLBACK_PHONE;
  // Telegram links need a username (t.me/<handle>), not a phone number.
  // NEXT_PUBLIC_TELEGRAM_USERNAME is preferred; the phone is only a legacy fallback.
  const telegram = envTelegramUsername() || phone;
  const waText = encodeURIComponent(DEFAULT_MESSAGE);
  const tgText = encodeURIComponent(DEFAULT_MESSAGE);

  return (
    <div className="fixed bottom-20 right-5 z-50 flex flex-col items-end gap-3">
      <a
        href={`https://wa.me/${phone}?text=${waText}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group flex items-center gap-2 rounded-full py-3 pl-4 pr-3 text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
        style={{ background: "var(--brand-whatsapp)" }}
      >
        <WhatsAppIcon className="h-5 w-5" />
        <span className="hidden text-sm font-bold sm:inline">WhatsApp</span>
      </a>
      <a
        href={`https://t.me/${telegram}?text=${tgText}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on Telegram"
        className="group flex items-center gap-2 rounded-full bg-[#229ED9] py-3 pl-4 pr-3 text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
      >
        <Send className="h-5 w-5" />
        <span className="hidden text-sm font-bold sm:inline">Telegram</span>
      </a>
    </div>
  );
}
