import { getAdminOverview } from "@/lib/queries";
import { formatMoney } from "@/lib/utils";

export default async function AdminDashboardPage() {
  const data = await getAdminOverview();
  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-slate-950">Overview</h1>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Leads", value: data.leadCount },
          { label: "Orders", value: data.orderCount },
          { label: "Paid orders", value: data.paidOrderCount },
          { label: "Recent orders", value: data.recentOrders.length },
        ].map((item: any) => (
          <div key={item.label} className="card p-5">
            <p className="text-sm text-slate-500">{item.label}</p>
            <p className="mt-2 text-3xl font-bold text-slate-950">{item.value}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        <div className="card overflow-hidden">
          <div className="border-b border-slate-200 px-5 py-4"><h2 className="font-bold text-slate-950">Recent orders</h2></div>
          <div className="divide-y divide-slate-200">
            {data.recentOrders.map((order: any) => (
              <div key={order.id} className="flex items-center justify-between px-5 py-4 text-sm">
                <div><p className="font-semibold text-slate-950">{order.publicRef}</p><p className="text-slate-500">{order.customerEmail}</p></div>
                <div className="text-right"><p className="font-semibold text-slate-950">{formatMoney(order.amountCents, order.currency)}</p><p className="text-slate-500">{order.status}</p></div>
              </div>
            ))}
          </div>
        </div>
        <div className="card overflow-hidden">
          <div className="border-b border-slate-200 px-5 py-4"><h2 className="font-bold text-slate-950">Recent leads</h2></div>
          <div className="divide-y divide-slate-200">
            {data.recentLeads.map((lead: any) => (
              <div key={lead.id} className="px-5 py-4 text-sm">
                <p className="font-semibold text-slate-950">{lead.name}</p>
                <p className="text-slate-500">{lead.serviceInterest || lead.message.slice(0, 80)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}