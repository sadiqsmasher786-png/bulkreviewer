import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getOrdersForUser } from "@/lib/queries";
import { formatMoney } from "@/lib/utils";

export default async function OrdersPage() {
  const session = await getSession();
  if (!session || session.role !== "client") redirect("/login");
  const ordersList = await getOrdersForUser(session.userId);
  return (
    <div className="container-x py-16">
      <h1 className="font-display text-4xl font-bold text-slate-950">Orders</h1>
      <div className="card mt-8 overflow-hidden">
        <div className="divide-y divide-slate-200">
          {ordersList.length === 0 ? <div className="p-6 text-sm text-slate-500">No orders yet.</div> : ordersList.map((order: any) => (
            <Link key={order.id} href={`/account/orders/${order.publicRef}`} className="flex items-center justify-between px-6 py-4 hover:bg-slate-50">
              <div>
                <p className="font-semibold text-slate-950">{order.publicRef}</p>
                <p className="text-sm text-slate-500">{order.customerEmail} · {new Date(order.createdAt).toLocaleDateString()}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-slate-950">{formatMoney(order.amountCents, order.currency)}</p>
                <p className="text-sm text-slate-500">{order.status.replace("_", " ")}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}