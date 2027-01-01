"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Send } from "lucide-react";
import { buildEnvTelegramUrl, buildEnvWhatsAppUrl } from "@/lib/contact-links";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { TurnstileField } from "@/components/TurnstileField";

const PROJECT_TYPES = [
  "Restaurant Website",
  "Hotel / Resort Website",
  "Ecommerce / Online Store",
  "Clinic / Dental Website",
  "Salon / Spa Website",
  "Real Estate Website",
  "Construction / Contractor Website",
  "School / Academy Website",
  "Gym / Fitness Website",
  "Travel Agency Website",
  "Portfolio / Personal Brand",
  "Professional Services Website",
  "Content Writing",
  "SEO Blog Content",
  "Website Copywriting",
  "Product Descriptions",
  "Android App Development",
  "SEO / Google Maps Ranking",
  "Review Growth",
  "Other",
] as const;

const BUDGET_RANGES = [
  "Under $500",
  "$500 to $1,000",
  "$1,000 to $2,500",
  "$2,500 to $5,000",
  "$5,000+",
  "Not sure yet",
] as const;

const CONTACT_CHANNELS = ["WhatsApp", "Telegram", "Email"] as const;

export function LeadCaptureForm({
  sourcePage = "/contact",
  defaultProjectType,
}: {
  sourcePage?: string;
  defaultProjectType?: string;
}) {
  const [status, setStatus] = useState<"idle" | "saving" | "success" | "error">("idle");
  const [projectType, setProjectType] = useState(defaultProjectType || PROJECT_TYPES[0]);
  const [budget, setBudget] = useState<string>(BUDGET_RANGES[2]);
  const [channel, setChannel] = useState<(typeof CONTACT_CHANNELS)[number]>("WhatsApp");
  const [handoff, setHandoff] = useState("");
  const router = useRouter();

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("saving");
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());
    const details = String(payload.message || "");
    const message = [
      details,
      "",
      `Project type: ${projectType}`,
      `Budget range: ${budget}`,
      `Preferred contact: ${channel}`,
    ].join("\n");
    const res = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...payload,
        serviceInterest: projectType,
        message,
        sourcePage,
      }),
    });
    if (res.ok) {
      const name = String(payload.name || "there");
      setHandoff(
        `Hi, my name is ${name}. I just submitted a quote request for: ${projectType} (budget ${budget}). ${details}`.trim(),
      );
      setStatus("success");
      router.refresh();
    } else {
      setStatus("error");
    }
  }

  if (status === "success" && handoff) {
    return (
      <div className="card space-y-4 p-6">
        <h3 className="text-lg font-bold text-slate-950">Quote request received</h3>
        <p className="text-sm leading-6 text-slate-600">
          Thanks, your request is saved. For the fastest reply, send the summary below directly on WhatsApp or
          Telegram right now.
        </p>
        <div className="flex flex-wrap gap-3">
          <a href={buildEnvWhatsAppUrl(handoff)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
            <WhatsAppIcon className="h-4 w-4" /> Open in WhatsApp
          </a>
          <a
            href={buildEnvTelegramUrl(handoff)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
            style={{ background: "#229ED9", borderColor: "#229ED9", color: "#fff" }}
          >
            <Send className="h-4 w-4" /> Open in Telegram
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card space-y-4 p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label">Name</label>
          <input name="name" className="input" required />
        </div>
        <div>
          <label className="label">Email</label>
          <input name="email" type="email" className="input" required />
        </div>
        <div>
          <label className="label">Phone / WhatsApp</label>
          <input name="phone" className="input" />
        </div>
        <div>
          <label className="label">Company</label>
          <input name="company" className="input" />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="label">Project type</label>
          <select
            className="input"
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
          >
            {PROJECT_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="label">Budget range</label>
          <select className="input" value={budget} onChange={(e) => setBudget(e.target.value)}>
            {BUDGET_RANGES.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="label">Preferred contact</label>
          <select
            className="input"
            value={channel}
            onChange={(e) => setChannel(e.target.value as (typeof CONTACT_CHANNELS)[number])}
          >
            {CONTACT_CHANNELS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label className="label">Project details</label>
        <textarea
          name="message"
          className="input min-h-32"
          required
          placeholder="Business name, city, what you need built, timeline, and your current website link if you have one."
        />
      </div>
      <TurnstileField name="turnstileToken" action="lead" />
      <button className="btn-primary w-full" disabled={status === "saving"}>
        {status === "saving" ? "Sending..." : "Get my custom quote"}
      </button>
      {status === "error" ? <p className="text-sm text-red-600">Something went wrong. Please try again.</p> : null}
    </form>
  );
}
