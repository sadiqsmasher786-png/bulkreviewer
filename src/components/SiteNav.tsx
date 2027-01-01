"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export const SITE_NAV_LINKS = [
  { href: "/services", label: "Services" },
  { href: "/google-reviews", label: "Google Reviews" },
  { href: "/guides", label: "Guides" },
  { href: "/blog", label: "Blog" },
  { href: "/resources", label: "Resources" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Desktop navigation with active route highlighting. */
export function SiteNav() {
  const pathname = usePathname();
  return (
    <nav className="hidden items-center gap-1 text-sm font-medium text-slate-600 lg:flex" aria-label="Main navigation">
      {SITE_NAV_LINKS.map((link) => {
        const active = isActive(pathname, link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={`rounded-lg px-3 py-2 transition-colors ${
              active ? "bg-blue-50 font-semibold text-blue-700" : "hover:bg-slate-50 hover:text-slate-950"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
