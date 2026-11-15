import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { clearAuthCookie } from "@/lib/auth";

export default async function AdminDashboardLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const session = await getSession();
  if (!session || session.role !== "admin") redirect("/admin");
  return (
    <div className="min-h-screen bg-slate-100">
      <aside className="fixed inset-y-0 left-0 w-64 border-r border-slate-200 bg-white p-5">
        <div className="font-display text-xl font-bold text-slate-950">BulkReviewer</div>
        <p className="mt-1 text-xs text-slate-500">Admin console</p>
        <nav className="mt-8 space-y-2 text-sm font-medium text-slate-600">
          <Link href="/admin/dashboard" className="block rounded-xl px-3 py-2 hover:bg-blue-50 hover:text-blue-700">Overview</Link>
          <Link href="/admin/dashboard/services" className="block rounded-xl px-3 py-2 hover:bg-blue-50 hover:text-blue-700">Services</Link>
          <Link href="/admin/dashboard/packages" className="block rounded-xl px-3 py-2 hover:bg-blue-50 hover:text-blue-700">Packages</Link>
          <Link href="/admin/dashboard/orders" className="block rounded-xl px-3 py-2 hover:bg-blue-50 hover:text-blue-700">Orders</Link>
          <Link href="/admin/dashboard/leads" className="block rounded-xl px-3 py-2 hover:bg-blue-50 hover:text-blue-700">Leads</Link>
          <Link href="/admin/dashboard/users" className="block rounded-xl px-3 py-2 hover:bg-blue-50 hover:text-blue-700">Users</Link>
          <Link href="/admin/dashboard/settings" className="block rounded-xl px-3 py-2 hover:bg-blue-50 hover:text-blue-700">Settings</Link>
        </nav>
        <form action={async () => { "use server"; await clearAuthCookie(); redirect("/admin"); }} className="mt-10">
          <button className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">Sign out</button>
        </form>
      </aside>
      <main className="ml-64 p-8">{children}</main>
    </div>
  );
}