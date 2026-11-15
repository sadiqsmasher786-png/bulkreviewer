import { getAllLeadsAdmin } from "@/lib/queries";

export default async function AdminLeadsPage() {
  const leads = await getAllLeadsAdmin();
  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-slate-950">Leads</h1>
      <div className="mt-8 space-y-4">
        {leads.map((lead: any) => (
          <div key={lead.id} className="card p-5">
            <div className="flex items-start justify-between gap-4">
              <div><h2 className="font-bold text-slate-950">{lead.name}</h2><p className="text-sm text-slate-500">{lead.email} {lead.phone ? `· ${lead.phone}` : ""}</p></div>
              <span className="badge badge-amber">{lead.status}</span>
            </div>
            <p className="mt-3 text-sm text-slate-600">{lead.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}