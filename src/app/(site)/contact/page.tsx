import type { Metadata } from "next";
import { LeadCaptureForm } from "@/components/LeadCaptureForm";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { TelegramButton } from "@/components/TelegramButton";

export const metadata: Metadata = {
  title: "Contact Us | BulkReviewer",
  description:
    "Get in touch with BulkReviewer for Google review growth systems, technical SEO, app testing, and custom software quotes. We typically respond within minutes on WhatsApp and Telegram.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="container-x py-16">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Contact</p>
          <h1 className="mt-3 font-display text-4xl font-bold text-slate-950 sm:text-5xl">Tell us what you want to improve.</h1>
          <p className="mt-4 text-lg leading-8 text-slate-600">Share your goals and we’ll help you choose the right package or scope a custom project.</p>
          <p className="mt-3 text-sm font-medium text-slate-500">Payments are accepted by bank transfer or PayPal only.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <WhatsAppButton
              variant="solid"
              message="Hi, I would like a quote for a project. Please share your packages and pricing."
              label="Get a quote on WhatsApp"
            />
            <TelegramButton
              message="Hi, I would like a quote for a project. Please share your packages and pricing."
              label="Get a quote on Telegram"
            />
          </div>
        </div>
        <LeadCaptureForm sourcePage="/contact" />
      </div>
    </div>
  );
}
