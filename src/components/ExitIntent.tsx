"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Gift, Send, X } from "lucide-react";
import { buildEnvTelegramUrl, buildEnvWhatsAppUrl } from "@/lib/contact-links";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

const HIDDEN_PREFIXES = ["/checkout", "/account", "/login", "/register"];
const DISCOUNT_CODE = "FIRST10";
const STORAGE_KEY = "br_exit_shown";

function buildMessage() {
  return `Hi, I am leaving your site. Please apply my first order discount code ${DISCOUNT_CODE} and share a quote.`;
}

/**
 * Exit intent offer: shows once per session when a desktop visitor moves the
 * mouse toward the tab close area, or when a mobile visitor spends enough
 * time on the page without contacting. Captures leaving visitors with a
 * discount code delivered over WhatsApp or Telegram.
 */
export function ExitIntent() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed || open) return;
    if (HIDDEN_PREFIXES.some((p) => pathname.startsWith(p))) return;
    if (sessionStorage.getItem(STORAGE_KEY)) return;

    const show = () => {
      sessionStorage.setItem(STORAGE_KEY, "1");
      setOpen(true);
    };

    // Desktop: mouse leaves through the top of the viewport.
    const onLeave = (e: MouseEvent) => {
      if (e.clientY <= 0) show();
    };
    document.addEventListener("mouseleave", onLeave);

    // Mobile / fallback: 45 seconds on page or 60% scroll depth.
    const timer = window.setTimeout(show, 45000);
    const onScroll = () => {
      const depth = window.scrollY / Math.max(document.body.scrollHeight - window.innerHeight, 1);
      if (depth > 0.6) show();
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
    };
  }, [pathname, open, dismissed]);

  if (!open || HIDDEN_PREFIXES.some((p) => pathname.startsWith(p))) return null;

  const message = buildMessage();

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm" role="dialog" aria-modal="true">
      <div className="card relative w-full max-w-md p-7 text-center">
        <button
          onClick={() => { setDismissed(true); setOpen(false); }}
          aria-label="Close"
          className="absolute right-4 top-4 rounded-full p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
        >
          <X className="h-5 w-5" />
        </button>
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
          <Gift className="h-7 w-7" />
        </div>
        <h2 className="mt-4 font-display text-2xl font-bold text-slate-950">Wait, here is 10% off</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Take <strong className="text-slate-900">{DISCOUNT_CODE}</strong> off your first order. Send it to us on
          WhatsApp or Telegram and we will apply it to your quote.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <a href={buildEnvWhatsAppUrl(message)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
            <WhatsAppIcon className="h-4 w-4" /> Claim on WhatsApp
          </a>
          <a
            href={buildEnvTelegramUrl(message)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
            style={{ background: "#229ED9", borderColor: "#229ED9", color: "#fff" }}
          >
            <Send className="h-4 w-4" /> Claim on Telegram
          </a>
        </div>
        <button
          onClick={() => { setDismissed(true); setOpen(false); }}
          className="mt-4 text-xs font-medium text-slate-400 underline-offset-4 hover:text-slate-600 hover:underline"
        >
          No thanks, I will pay full price
        </button>
      </div>
    </div>
  );
}
