import { AdminCreateServiceForm } from "@/components/AdminCreateServiceForm";
import { getAllServicesAdmin, getAllServiceCategories } from "@/lib/queries";

export default async function AdminServicesPage() {
  const [services, categories] = await Promise.all([getAllServicesAdmin(), getAllServiceCategories()]);
  return (
    <div>
      <div className="flex items-center justify-between">
        <div><h1 className="font-display text-3xl font-bold text-slate-950">Services</h1><p className="mt-2 text-slate-500">Manage service catalog entries.</p></div>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {services.map((service: any) => (
          <div key={service.id} className="card p-5">
            <div className="flex items-start justify-between gap-4">
              <div><h2 className="font-bold text-slate-950">{service.name}</h2><p className="mt-1 text-sm text-slate-500">/{service.slug}</p></div>
              <span className={`badge ${service.isPublished ? "badge-green" : "badge-gray"}`}>{service.isPublished ? "Published" : "Draft"}</span>
            </div>
            <p className="mt-3 text-sm text-slate-600">{service.summary}</p>
          </div>
        ))}
      </div>
      <AdminCreateServiceForm categories={categories} />
    </div>
  );
}