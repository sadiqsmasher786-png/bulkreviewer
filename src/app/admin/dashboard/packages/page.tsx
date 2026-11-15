import { AdminCreatePackageForm } from "@/components/AdminCreatePackageForm";
import { getAllPackagesAdmin, getAllServicesAdmin } from "@/lib/queries";
import { formatMoney } from "@/lib/utils";

export default async function AdminPackagesPage() {
  const [packages, services] = await Promise.all([getAllPackagesAdmin(), getAllServicesAdmin()]);
  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-slate-950">Packages</h1>
      <div className="card mt-8 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-slate-500"><tr><th className="px-5 py-3">Package</th><th className="px-5 py-3">Price</th><th className="px-5 py-3">Billing</th><th className="px-5 py-3">Status</th></tr></thead>
          <tbody className="divide-y divide-slate-200">
            {packages.map((pkg: any) => (
              <tr key={pkg.id}>
                <td className="px-5 py-4"><p className="font-semibold text-slate-950">{pkg.name}</p><p className="text-slate-500">/{pkg.slug}</p></td>
                <td className="px-5 py-4 font-semibold text-slate-950">{formatMoney(pkg.priceCents, pkg.currency)}</td>
                <td className="px-5 py-4 text-slate-600">{pkg.billingType.replace("_", " ")}</td>
                <td className="px-5 py-4"><span className={`badge ${pkg.isPublished ? "badge-green" : "badge-gray"}`}>{pkg.isPublished ? "Published" : "Draft"}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <AdminCreatePackageForm services={services} />
    </div>
  );
}