"use client";

import { useState } from "react";
import { ArrowRight, RotateCcw, Send } from "lucide-react";
import { buildEnvTelegramUrl, buildEnvWhatsAppUrl } from "@/lib/contact-links";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

const SERVICES = [
  { id: "website", label: "Website design", hint: "Business, restaurant, store, or any industry site" },
  { id: "seo-content", label: "SEO & content writing", hint: "Blog posts, web copy, product descriptions" },
  { id: "reviews", label: "Google review growth", hint: "Review packages and reputation systems" },
  { id: "social", label: "Social media growth", hint: "Instagram, Facebook, YouTube organic growth" },
  { id: "app", label: "Android app development", hint: "MVP, business app, or custom app" },
  { id: "software", label: "Software & automation", hint: "POS, portals, AI chatbots, custom builds" },
] as const;

const VOLUMES = [
  { id: "starter", label: "Starter", hint: "One package or a small project" },
  { id: "growth", label: "Growth", hint: "Multiple packages or a retainer" },
  { id: "custom", label: "Custom / not sure", hint: "Something bigger or unique" },
] as const;

const TIMELINES = [
  { id: "asap", label: "As soon as possible" },
  { id: "2-4-weeks", label: "2 to 4 weeks" },
  { id: "flexible", label: "Flexible, just quote me" },
] as const;

type Step = 0 | 1 | 2 | 3;

/**
 * Three question instant quote quiz. Ends with WhatsApp and Telegram
 * buttons that open a chat with the full brief prefilled, so the visitor
 * arrives at the conversation ready to order.
 */
export function QuoteQuiz() {
  const [step, setStep] = useState<Step>(0);
  const [service, setService] = useState("");
  const [volume, setVolume] = useState("");
  const [timeline, setTimeline] = useState("");

  const serviceLabel = SERVICES.find((s) => s.id === service)?.label || "";
  const volumeLabel = VOLUMES.find((v) => v.id === volume)?.label || "";
  const timelineLabel = TIMELINES.find((t) => t.id === timeline)?.label || "";

  const message = [
    "Hi, I used your instant quote quiz.",
    `Service: ${serviceLabel}`,
    `Size: ${volumeLabel}`,
    `Timeline: ${timelineLabel}`,
    "Please share pricing and next steps.",
  ].join("\n");

  const reset = () => {
    setStep(0);
    setService("");
    setVolume("");
    setTimeline("");
  };

  return (
    <div className="card mx-auto max-w-2xl p-6 sm:p-8">
      <div className="flex items-center justify-between">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
          Step {Math.min(step + 1, 3)} of 3
        </p>
        {step > 0 && step < 3 ? (
          <button onClick={() => setStep((step - 1) as Step)} className="text-xs font-medium text-slate-500 hover:text-slate-800">
            Back
          </button>
        ) : null}
      </div>

      {step === 0 ? (
        <div className="mt-4">
          <h3 className="font-display text-xl font-bold text-slate-950">What do you need?</h3>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {SERVICES.map((s) => (
              <button
                key={s.id}
                onClick={() => { setService(s.id); setStep(1); }}
                className={`rounded-2xl border p-4 text-left transition ${service === s.id ? "border-blue-500 bg-blue-50" : "border-slate-200 bg-white hover:border-blue-200 hover:bg-slate-50"}`}
              >
                <p className="text-sm font-bold text-slate-950">{s.label}</p>
                <p className="mt-1 text-xs leading-5 text-slate-500">{s.hint}</p>
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {step === 1 ? (
        <div className="mt-4">
          <h3 className="font-display text-xl font-bold text-slate-950">How big is the project?</h3>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {VOLUMES.map((v) => (
              <button
                key={v.id}
                onClick={() => { setVolume(v.id); setStep(2); }}
                className={`rounded-2xl border p-4 text-left transition ${volume === v.id ? "border-blue-500 bg-blue-50" : "border-slate-200 bg-white hover:border-blue-200 hover:bg-slate-50"}`}
              >
                <p className="text-sm font-bold text-slate-950">{v.label}</p>
                <p className="mt-1 text-xs leading-5 text-slate-500">{v.hint}</p>
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {step === 2 ? (
        <div className="mt-4">
          <h3 className="font-display text-xl font-bold text-slate-950">When do you need it?</h3>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {TIMELINES.map((t) => (
              <button
                key={t.id}
                onClick={() => { setTimeline(t.id); setStep(3); }}
                className={`rounded-2xl border p-4 text-left transition ${timeline === t.id ? "border-blue-500 bg-blue-50" : "border-slate-200 bg-white hover:border-blue-200 hover:bg-slate-50"}`}
              >
                <p className="text-sm font-bold text-slate-950">{t.label}</p>
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {step === 3 ? (
        <div className="mt-4 text-center">
          <h3 className="font-display text-xl font-bold text-slate-950">Your brief is ready</h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">
            {serviceLabel} · {volumeLabel} · {timelineLabel}. Send it over and we will reply with a clear quote, usually within minutes.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href={buildEnvWhatsAppUrl(message)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              <WhatsAppIcon className="h-4 w-4" /> Get my quote on WhatsApp
            </a>
            <a
              href={buildEnvTelegramUrl(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ background: "#229ED9", borderColor: "#229ED9", color: "#fff" }}
            >
              <Send className="h-4 w-4" /> Get my quote on Telegram
            </a>
          </div>
          <button onClick={reset} className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-slate-600">
            <RotateCcw className="h-3.5 w-3.5" /> Start over
          </button>
        </div>
      ) : null}

      {step < 3 && step > 0 ? (
        <p className="mt-6 flex items-center justify-center gap-1.5 text-xs text-slate-400">
          Takes 30 seconds <ArrowRight className="h-3 w-3" />
        </p>
      ) : null}
    </div>
  );
}
