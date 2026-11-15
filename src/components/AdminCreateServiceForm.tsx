"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function AdminCreateServiceForm({ categories }: { categories: any[] }) {
  const [status, setStatus] = useState<"idle" | "saving" | "success" | "error">("idle");
  const router = useRouter();

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("saving");
    const form = new FormData(event.currentTarget);
    const res = await fetch("/api/admin/services", { method: "POST", body: form });
    setStatus(res.ok ? "success" : "error");
    if (res.ok) router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="card mt-8 p-6">
      <h2 className="text-lg font-bold text-slate-950">Create service</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div><label className="label">Category</label><select name="categorySlug" className="input" required>{categories.map((category: any) => <option key={category.id} value={category.slug}>{category.name}</option>)}</select></div>
        <div><label className="label">Name</label><input name="name" className="input" required /></div>
        <div><label className="label">Summary</label><input name="summary" className="input" required /></div>
        <div><label className="label">Icon</label><input name="icon" className="input" placeholder="sparkles" /></div>
        <div className="sm:col-span-2"><label className="label">Description</label><textarea name="description" className="input min-h-28" required /></div>
        <label className="flex items-center gap-2 text-sm text-slate-700"><input type="checkbox" name="isFeatured" value="true" /> Featured</label>
        <label className="flex items-center gap-2 text-sm text-slate-700"><input type="checkbox" name="isPublished" value="true" defaultChecked /> Published</label>
      </div>
      <button className="btn-primary mt-6" disabled={status === "saving"}>{status === "saving" ? "Saving..." : "Create service"}</button>
      {status === "success" ? <p className="mt-3 text-sm text-emerald-600">Service created.</p> : null}
      {status === "error" ? <p className="mt-3 text-sm text-red-600">Failed to create service.</p> : null}
    </form>
  );
}
