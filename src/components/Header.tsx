import Link from "next/link";
import { getSiteConfig } from "@/lib/queries";
import { MobileNav } from "@/components/MobileNav";

export async function Header() {
  const config = await getSiteConfig();
  const brand = config?.brandName || "BulkReviewer";
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between">
        <Link href="/" className="font-display text-lg font-bold text-slate-950">{brand}</Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          <Link href="/services" className="hover:text-blue-600">Services</Link>
          <Link href="/google-reviews" className="hover:text-blue-600">Google Reviews</Link>
          <Link href="/resources" className="hover:text-blue-600">Resources</Link>
          <Link href="/about" className="hover:text-blue-600">About</Link>
          <Link href="/contact" className="hover:text-blue-600">Contact</Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/login" className="hidden text-sm font-semibold text-slate-600 hover:text-blue-600 sm:block">Sign in</Link>
          <Link href="/services" className="btn-primary hidden !px-4 !py-2 text-sm sm:inline-flex">View services</Link>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}