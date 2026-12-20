import Link from "next/link";
import { getSiteConfig } from "@/lib/queries";

export async function Footer() {
  const config = await getSiteConfig();
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="container-x grid gap-10 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-lg font-bold text-white">{config?.brandName || "BulkReviewer"}</p>
          <p className="mt-3 max-w-md text-sm leading-6 text-slate-400">{config?.tagline || "Technical SEO, review growth systems, app testing, and custom software services."}</p>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-white">Services</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/services" className="hover:text-white">All services</Link></li>
            <li><Link href="/google-reviews" className="hover:text-white">Buy Google Reviews</Link></li>
            <li><Link href="/services" className="hover:text-white">Review growth</Link></li>
            <li><Link href="/services" className="hover:text-white">Technical SEO</Link></li>
            <li><Link href="/services" className="hover:text-white">App testing</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-white">Company</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-white">About</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-white">Privacy policy</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} BulkReviewer. All rights reserved. Payments accepted by bank transfer and PayPal.
      </div>
    </footer>
  );
}