import Link from "next/link";
import { Logo } from "@/components/Logo";
import { getSiteConfig } from "@/lib/queries";

export async function Footer() {
  const config = await getSiteConfig();
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="container-x grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-5">
        <div className="md:col-span-2 lg:col-span-2">
          <Logo dark />
          <p className="mt-3 max-w-md text-sm leading-6 text-slate-400">{config?.tagline || "Technical SEO, review growth systems, app testing, and custom software services."}</p>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-white">Services</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/services" className="hover:text-white">All services</Link></li>
            <li><Link href="/google-reviews" className="hover:text-white">Google review growth</Link></li>
            <li><Link href="/services/google-maps-setup" className="hover:text-white">Google Maps setup $10</Link></li>
            <li><Link href="/services" className="hover:text-white">Review growth</Link></li>
            <li><Link href="/services" className="hover:text-white">Technical SEO</Link></li>
            <li><Link href="/services" className="hover:text-white">App testing</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-white">Learn</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/guides" className="hover:text-white">All guides</Link></li>
            <li><Link href="/blog" className="hover:text-white">Blog & news</Link></li>
            <li><Link href="/resources" className="hover:text-white">Resources</Link></li>
            <li><Link href="/guides/seo-ranking-guide" className="hover:text-white">SEO guide</Link></li>
            <li><Link href="/guides/instagram-organic-growth" className="hover:text-white">Instagram growth</Link></li>
            <li><Link href="/guides/facebook-page-growth" className="hover:text-white">Facebook growth</Link></li>
            <li><Link href="/guides/android-app-testing-guide" className="hover:text-white">App testing</Link></li>
            <li><Link href="/guides/website-development-guide" className="hover:text-white">Website development</Link></li>
            <li><Link href="/guides/google-maps-setup-guide" className="hover:text-white">Google Maps setup</Link></li>
            <li><Link href="/guides/google-maps-ranking-guide" className="hover:text-white">Maps ranking</Link></li>
            <li><Link href="/glossary" className="hover:text-white">SEO glossary</Link></li>
            <li><Link href="/answers" className="hover:text-white">Questions and answers</Link></li>
            <li><Link href="/compare" className="hover:text-white">Comparisons</Link></li>
            <li><Link href="/cost" className="hover:text-white">Pricing guides</Link></li>
            <li><Link href="/templates" className="hover:text-white">Templates</Link></li>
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