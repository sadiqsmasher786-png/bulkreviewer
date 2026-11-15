"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function AdminCreatePackageForm({ services }: { services: any[] }) {
  const [status, setStatus] = useState<"idle" | "saving" | "success" | "error">("idle");
  const router = useRouter();

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("saving");
    const form = new FormData(event.currentTarget);
    const res = await fetch("/api/admin/packages", { method: "POST", body: form });
    setStatus(res.ok ? "success" : "error");
    if (res.ok) router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="card mt-8 p-6">
      <h2 className="text-lg font-bold text-slate-950">Create package</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div><label className="label">Service</label><select name="serviceSlug" className="input" required>{services.map((service: any) => <option key={service.id} value={service.slug}>{service.name}</option>)}</select></div>
        <div><label className="label">Name</label><input name="name" className="input" required /></div>
        <div><label className="label">Price (USD)</label><input name="priceDollars" type="number" step="0.01" className="input" required /></div>
        <div><label className="label">Billing type</label><select name="billingType" className="input"><option value="one_time">One-time</option><option value="monthly">Monthly</option><option value="custom_quote">Custom quote</option></select></div>
        <div><label className="label">Delivery time</label><input name="deliveryTime" className="input" /></div>
        <div><label className="label">Slug</label><input name="slug" className="input" /></div>
        <div className="sm:col-span-2"><label className="label">Description</label><textarea name="description" className="input min-h-24" required /></div>
        <div className="sm:col-span-2"><label className="label">Features (one per line)</label><textarea name="features" className="input min-h-28" /></div>
        <label className="flex items-center gap-2 text-sm text-slate-700"><input type="checkbox" name="isPublished" value="true" defaultChecked /> Published</label>
      </div>
      <button className="btn-primary mt-6" disabled={status === "saving"}>{status === "saving" ? "Saving..." : "Create package"}</button>
      {status === "success" ? <p className="mt-3 text-sm text-emerald-600">Package created.</p> : null}
      {status === "error" ? <p className="mt-3 text-sm text-red-600">Failed to create package.</p> : null}
    </form>
  );
}
