import Link from "next/link";
import { Logo } from "@/components/Logo";
import { MobileNav } from "@/components/MobileNav";
import { SiteNav } from "@/components/SiteNav";

export async function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between">
        <Link href="/" aria-label="BulkReviewer home"><Logo /></Link>
        <SiteNav />
        <div className="flex items-center gap-3">
          <Link href="/login" className="hidden text-sm font-semibold text-slate-600 hover:text-blue-600 sm:block">Sign in</Link>
          <Link href="/services" className="btn-primary hidden !px-4 !py-2 text-sm sm:inline-flex">View services</Link>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}