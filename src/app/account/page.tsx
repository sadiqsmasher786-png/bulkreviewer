import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getOrdersForUser, getSiteConfig } from "@/lib/queries";
import { formatMoney } from "@/lib/utils";

export default async function AccountPage() {
  const session = await getSession();
  if (!session || session.role !== "client") redirect("/login");
  const [ordersList, config] = await Promise.all([getOrdersForUser(session.userId), getSiteConfig()]);
  return (
    <div className="container-x py-16">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Client portal</p>
          <h1 className="mt-2 font-display text-4xl font-bold text-slate-950">Welcome back</h1>
        </div>
        <Link href="/services" className="btn-primary">Buy a package</Link>
      </div>
      <div className="mt-10 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="card p-6">
          <h2 className="text-lg font-bold text-slate-950">Account summary</h2>
          <div className="mt-5 space-y-3 text-sm text-slate-600">
            <div className="flex justify-between"><span>Email</span><span className="font-semibold text-slate-900">{session.email}</span></div>
            <div className="flex justify-between"><span>Orders</span><span className="font-semibold text-slate-900">{ordersList.length}</span></div>
            <div className="flex justify-between"><span>Support</span><span className="font-semibold text-slate-900">{config?.contactEmail || "contact@bulkreviewer.com"}</span></div>
          </div>
        </div>
        <div className="card overflow-hidden">
          <div className="border-b border-slate-200 px-6 py-4"><h2 className="text-lg font-bold text-slate-950">Recent orders</h2></div>
          <div className="divide-y divide-slate-200">
            {ordersList.length === 0 ? <div className="p-6 text-sm text-slate-500">No orders yet.</div> : ordersList.slice(0, 5).map((order: any) => (
              <Link key={order.id} href={`/account/orders/${order.publicRef}`} className="flex items-center justify-between px-6 py-4 hover:bg-slate-50">
                <div>
                  <p className="font-semibold text-slate-950">{order.publicRef}</p>
                  <p className="text-sm text-slate-500">{formatMoney(order.amountCents, order.currency)} · {order.status.replace("_", " ")}</p>
                </div>
                <span className="badge badge-blue">{order.paymentStatus}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}