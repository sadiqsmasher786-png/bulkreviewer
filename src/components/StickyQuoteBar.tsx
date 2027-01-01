"use client";

import { usePathname } from "next/navigation";
import { MessageCircle, Send } from "lucide-react";
import { buildEnvTelegramUrl, buildEnvWhatsAppUrl } from "@/lib/contact-links";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

const HIDDEN_PREFIXES = ["/checkout", "/account", "/login", "/register"];
const MESSAGE = "Hi, I would like a quote for a project. Please share your packages and pricing.";

/**
 * Persistent bottom quote bar. Brings the WhatsApp/Telegram CTA into thumb
 * reach on every public page, especially mobile where the floating buttons
 * are easy to miss.
 */
export function StickyQuoteBar() {
  const pathname = usePathname();
  if (HIDDEN_PREFIXES.some((p) => pathname.startsWith(p))) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 py-3 shadow-[0_-8px_30px_rgba(15,23,42,0.08)] backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
        <p className="hidden text-sm font-semibold text-slate-800 sm:block">
          Get a quote in 60 seconds
          <span className="ml-2 hidden text-xs font-medium text-slate-500 md:inline">WhatsApp or Telegram, we reply fast</span>
        </p>
        <div className="flex w-full items-center gap-2 sm:w-auto">
          <a
            href={buildEnvWhatsAppUrl(MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp flex-1 justify-center !px-4 !py-2.5 text-sm sm:flex-none"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span className="sm:hidden">WhatsApp quote</span>
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
          <a
            href={buildEnvTelegramUrl(MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary flex-1 justify-center !px-4 !py-2.5 text-sm sm:flex-none"
            style={{ background: "#229ED9", borderColor: "#229ED9", color: "#fff" }}
          >
            <Send className="h-4 w-4" />
            <span className="sm:hidden">Telegram quote</span>
            <span className="hidden sm:inline">Telegram</span>
          </a>
        </div>
      </div>
    </div>
  );
}
