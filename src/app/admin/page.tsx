import Link from "next/link";
import { redirect } from "next/navigation";
import { loginAction } from "@/app/(auth)/actions";
import { getSession } from "@/lib/auth";

export default async function AdminLoginPage() {
  const session = await getSession();
  if (session?.role === "admin") redirect("/admin/dashboard");
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl">
        <h1 className="font-display text-3xl font-bold text-slate-950">Admin sign in</h1>
        <p className="mt-2 text-sm text-slate-500">BulkReviewer operations dashboard.</p>
        <form action={loginAction} className="mt-8 space-y-4">
          <div><label className="label">Email</label><input name="email" type="email" className="input" required /></div>
          <div><label className="label">Password</label><input name="password" type="password" className="input" required /></div>
          <button className="btn-primary w-full" type="submit">Sign in</button>
        </form>
        <p className="mt-5 text-sm text-slate-500"><Link href="/" className="text-blue-600 hover:underline">Back to site</Link></p>
      </div>
    </div>
  );
}