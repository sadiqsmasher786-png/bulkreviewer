import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { getServiceBySlug } from "@/lib/queries";
import { formatMoney } from "@/lib/utils";

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <div className="container-x py-16">
      <div className="max-w-4xl">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Service</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-slate-950 sm:text-5xl">{service.name}</h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">{service.summary}</p>
        <div className="mt-8 rounded-3xl bg-slate-50 p-6 text-slate-700 leading-7">{service.description}</div>
      </div>
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {service.packages.map((pkg: any) => (
          <div key={pkg.id} className="card flex flex-col p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-slate-950">{pkg.name}</h2>
                <p className="mt-2 text-sm text-slate-500">{pkg.deliveryTime || "Custom timeline"}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-slate-950">{formatMoney(pkg.priceCents, pkg.currency)}</p>
                <p className="text-xs uppercase tracking-[0.16em] text-slate-500">{pkg.billingType.replace("_", " ")}</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-600">{pkg.description}</p>
            <ul className="mt-5 space-y-2 text-sm text-slate-700">
              {(pkg.features as string[]).map((feature: any) => <li key={feature} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-600" />{feature}</li>)}
            </ul>
            <Link href={`/checkout/${pkg.slug}`} className="btn-primary mt-6 w-full">Buy package</Link>
          </div>
        ))}
      </div>
    </div>
  );
}