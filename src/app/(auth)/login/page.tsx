import Link from "next/link";
import type { Metadata } from "next";
import { loginAction } from "../actions";

export const metadata: Metadata = {
  title: "Sign In | BulkReviewer",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <div className="container-x flex min-h-[70vh] items-center justify-center py-16">
      <div className="card w-full max-w-md p-8">
        <h1 className="font-display text-3xl font-bold text-slate-950">Sign in</h1>
        <p className="mt-2 text-sm text-slate-500">Access your client portal or admin dashboard.</p>
        <form action={loginAction} className="mt-8 space-y-4">
          <div><label className="label">Email</label><input name="email" type="email" className="input" required /></div>
          <div><label className="label">Password</label><input name="password" type="password" className="input" required /></div>
          <button className="btn-primary w-full" type="submit">Sign in</button>
        </form>
        <p className="mt-5 text-sm text-slate-500">Need an account? <Link href="/register" className="text-blue-600 hover:underline">Register</Link></p>
      </div>
    </div>
  );
}