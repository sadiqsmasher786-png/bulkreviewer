import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-x py-24 text-center">
      <h1 className="font-display text-5xl font-bold text-slate-950">Page not found</h1>
      <p className="mt-4 text-slate-600">The page you’re looking for doesn’t exist or has moved.</p>
      <Link href="/" className="btn-primary mt-8">Back to home</Link>
    </div>
  );
}
