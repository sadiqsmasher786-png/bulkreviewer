"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  LayoutDashboard,
  LogOut,
  MessageCircle,
  Package,
  Receipt,
} from "lucide-react";
import { logoutAction } from "@/app/account/actions";

const NAV_ITEMS = [
  { href: "/account", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/account/orders", label: "Orders", icon: Receipt, exact: false },
  { href: "/services", label: "New order", icon: Package, exact: false },
  { href: "/contact", label: "Get a quote", icon: MessageCircle, exact: false },
] as const;

function isActive(pathname: string, href: string, exact: boolean): boolean {
  if (exact) return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Client portal sidebar, styled after the admin sidebar pattern: workspace
 * label, icon nav with active states, and account actions pinned to the
 * bottom. External links (services, contact) never show as active because
 * they navigate away from the portal shell.
 */
export function AccountSidebar({ email }: { email: string }) {
  const pathname = usePathname();

  return (
    <aside className="z-30 flex w-full shrink-0 flex-col justify-between border-b border-slate-200/80 bg-white p-5 sm:p-6 md:w-64 md:border-b-0 md:border-r">
      <div className="space-y-7">
        <div className="flex flex-col gap-1 pl-2">
          <span className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-blue-600">Workspace</span>
          <span className="font-display text-lg font-bold text-slate-950">BulkReviewer</span>
          <span className="text-xs font-medium text-slate-500">Client portal</span>
        </div>

        <nav className="space-y-1" aria-label="Account navigation">
          {NAV_ITEMS.map((item) => {
            // Only portal routes can be "active"; /services and /contact leave
            // the portal so they render as plain links.
            const isPortal = item.href.startsWith("/account");
            const active = isPortal && isActive(pathname, item.href, item.exact);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-blue-50 text-blue-700"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
                }`}
              >
                <Icon className={`h-4 w-4 shrink-0 ${active ? "text-blue-600" : "text-slate-400"}`} aria-hidden />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-8 space-y-3 border-t border-slate-100 pt-5 md:mt-0">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-800"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden />
          Back to website
        </Link>
        <div className="flex items-center gap-3 px-3 py-1">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold uppercase text-blue-700">
            {(email || "?").slice(0, 1)}
          </div>
          <p className="min-w-0 truncate text-xs font-medium text-slate-500">{email}</p>
        </div>
        <form action={logoutAction}>
          <button
            type="submit"
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-rose-600 transition-colors hover:bg-rose-50"
          >
            <LogOut className="h-4 w-4" aria-hidden />
            Sign out
          </button>
        </form>
      </div>
    </aside>
  );
}
