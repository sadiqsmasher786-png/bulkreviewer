import Link from "next/link";
import type { Metadata } from "next";
import { registerAction } from "../actions";

export const metadata: Metadata = {
  title: "Create Account | BulkReviewer",
  robots: { index: false, follow: false },
};

const ERROR_MESSAGES: Record<string, string> = {
  invalid: "Please check your details and try again.",
  exists: "An account with this email already exists. Try signing in instead.",
  limited: "Too many attempts. Please wait a few minutes and try again.",
};

export default async function RegisterPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const message = error ? ERROR_MESSAGES[error] || ERROR_MESSAGES.invalid : null;
  return (
    <div className="container-x flex min-h-[70vh] items-center justify-center py-16">
      <div className="card w-full max-w-md p-8">
        <h1 className="font-display text-3xl font-bold text-slate-950">Create account</h1>
        <p className="mt-2 text-sm text-slate-500">Track orders, invoices, and service requests.</p>
        {message ? <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{message}</p> : null}
        <form action={registerAction} className="mt-8 space-y-4">
          <div><label className="label">Name</label><input name="name" className="input" required /></div>
          <div><label className="label">Email</label><input name="email" type="email" className="input" required /></div>
          <div><label className="label">Phone</label><input name="phone" className="input" /></div>
          <div><label className="label">Password</label><input name="password" type="password" className="input" minLength={8} required /></div>
          <button className="btn-primary w-full" type="submit">Create account</button>
        </form>
        <p className="mt-5 text-sm text-slate-500">Already have an account? <Link href="/login" className="text-blue-600 hover:underline">Sign in</Link></p>
      </div>
    </div>
  );
}
