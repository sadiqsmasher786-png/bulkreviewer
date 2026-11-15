"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function LeadCaptureForm({ sourcePage = "/contact" }: { sourcePage?: string }) {
  const [status, setStatus] = useState<"idle" | "saving" | "success" | "error">("idle");
  const router = useRouter();

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("saving");
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());
    const res = await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...payload, sourcePage }) });
    setStatus(res.ok ? "success" : "error");
    if (res.ok) router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="card space-y-4 p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className="label">Name</label><input name="name" className="input" required /></div>
        <div><label className="label">Email</label><input name="email" type="email" className="input" required /></div>
        <div><label className="label">Phone</label><input name="phone" className="input" /></div>
        <div><label className="label">Company</label><input name="company" className="input" /></div>
      </div>
      <div><label className="label">Service interest</label><input name="serviceInterest" className="input" placeholder="SEO, reviews, app testing, POS, website..." /></div>
      <div><label className="label">Message</label><textarea name="message" className="input min-h-32" required /></div>
      <button className="btn-primary w-full" disabled={status === "saving"}>{status === "saving" ? "Sending..." : "Request a quote"}</button>
      {status === "success" ? <p className="text-sm text-emerald-600">Thanks — we’ll be in touch soon.</p> : null}
      {status === "error" ? <p className="text-sm text-red-600">Something went wrong. Please try again.</p> : null}
    </form>
  );
}
