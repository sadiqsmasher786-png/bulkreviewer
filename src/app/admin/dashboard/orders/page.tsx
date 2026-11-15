import { getAllOrdersAdmin } from "@/lib/queries";
import { formatMoney } from "@/lib/utils";

export default async function AdminOrdersPage() {
  const orders = await getAllOrdersAdmin();
  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-slate-950">Orders</h1>
      <div className="card mt-8 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-slate-500"><tr><th className="px-5 py-3">Order</th><th className="px-5 py-3">Customer</th><th className="px-5 py-3">Amount</th><th className="px-5 py-3">Status</th></tr></thead>
          <tbody className="divide-y divide-slate-200">
            {orders.map((order: any) => (
              <tr key={order.id}>
                <td className="px-5 py-4 font-semibold text-slate-950">{order.publicRef}</td>
                <td className="px-5 py-4"><p className="font-medium text-slate-900">{order.customerName}</p><p className="text-slate-500">{order.customerEmail}</p></td>
                <td className="px-5 py-4 font-semibold text-slate-950">{formatMoney(order.amountCents, order.currency)}</td>
                <td className="px-5 py-4"><span className="badge badge-blue">{order.status.replace("_", " ")}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}