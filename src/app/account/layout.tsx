import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { AccountSidebar } from "@/components/account/AccountSidebar";

export default async function AccountLayout({ children }: Readonly<{ children: ReactNode }>) {
  const session = await getSession();
  if (!session || session.role !== "client") redirect("/login");

  return (
    <div className="flex min-h-screen flex-col bg-slate-50/60 text-slate-900 md:flex-row">
      <AccountSidebar email={session.email} />
      <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-10">
        <div className="mx-auto max-w-5xl">{children}</div>
      </main>
    </div>
  );
}
