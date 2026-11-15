import { getSiteConfig } from "@/lib/queries";

export default async function AdminSettingsPage() {
  const config = await getSiteConfig();
  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-slate-950">Settings</h1>
      <div className="card mt-8 max-w-3xl p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="label">Brand name</label><input className="input" defaultValue={config?.brandName || "BulkReviewer"} disabled /></div>
          <div><label className="label">Tagline</label><input className="input" defaultValue={config?.tagline || ""} disabled /></div>
          <div><label className="label">Contact email</label><input className="input" defaultValue={config?.contactEmail || ""} disabled /></div>
          <div><label className="label">Phone</label><input className="input" defaultValue={config?.phone || ""} disabled /></div>
        </div>
        <p className="mt-4 text-sm text-slate-500">Editable settings can be added in the next admin iteration.</p>
      </div>
    </div>
  );
}