import Link from "next/link";
import { ArrowRight, BadgeCheck, Code2, LineChart, MessageSquareText, Search, ShieldCheck, Smartphone, WalletCards } from "lucide-react";
import { getFeaturedServices, getSiteConfig } from "@/lib/queries";
import { formatMoney } from "@/lib/utils";

export default async function HomePage() {
  const config = await getSiteConfig();
  const services = await getFeaturedServices();
  const brand = config?.brandName || "BulkReviewer";

  return (
    <div>
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.35),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(16,185,129,0.18),transparent_30%)]" />
        <div className="container-x relative py-24 lg:py-32">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-medium text-blue-100">
              <BadgeCheck className="h-4 w-4" /> Enterprise digital growth services
            </div>
            <h1 className="mt-6 font-display text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Grow trust, search visibility, and revenue with systems that actually work.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              {brand} helps businesses improve technical SEO, build compliant review-growth systems, test Android apps, and launch custom software with confidence.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/services" className="btn-primary">Explore services <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/contact" className="btn-secondary !bg-white/10 !text-white !border-white/20 hover:!bg-white/15">Get a quote</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-20">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {[
            { icon: Search, title: "Technical SEO", text: "Fix crawlability, speed, schema, and indexation issues that hold rankings back." },
            { icon: MessageSquareText, title: "Review growth", text: "Build compliant review funnels and reputation workflows for real customers." },
            { icon: Smartphone, title: "App testing", text: "Validate Android releases with practical QA and store-readiness support." },
            { icon: Code2, title: "Software development", text: "Custom POS systems, portals, and business software built around your workflow." },
          ].map((item: any) => (
            <div key={item.title} className="card p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600"><item.icon className="h-6 w-6" /></div>
              <h3 className="mt-5 text-lg font-bold text-slate-950">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Featured packages</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-slate-950 sm:text-4xl">Start with a focused package, then scale into retainers and custom builds.</h2>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {services.slice(0, 6).map((service: any) => (
              <div key={service.id} className="card flex flex-col p-6">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-xl font-bold text-slate-950">{service.name}</h3>
                  <span className="badge badge-blue">{service.icon || "Service"}</span>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">{service.summary}</p>
                <div className="mt-6 flex-1 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
                  {service.description.slice(0, 150)}...
                </div>
                <Link href={`/services/${service.slug}`} className="btn-secondary mt-6 w-full">View package <ArrowRight className="h-4 w-4" /></Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-20">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Why teams choose us</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-slate-950 sm:text-4xl">Practical execution, transparent scope, and measurable deliverables.</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {["Clear deliverables", "Secure checkout", "Client portal", "Compliance-first review systems"].map((item: any) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl border border-slate-200 p-4 text-sm font-semibold text-slate-700">
                  <ShieldCheck className="h-5 w-5 text-emerald-600" /> {item}
                </div>
              ))}
            </div>
          </div>
          <div className="card p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600"><WalletCards className="h-6 w-6" /></div>
              <div>
                <h3 className="text-lg font-bold text-slate-950">Simple package pricing</h3>
                <p className="text-sm text-slate-500">Buy a defined package online or request a custom quote.</p>
              </div>
            </div>
            <div className="mt-6 space-y-3 text-sm text-slate-600">
              <div className="flex justify-between"><span>Published packages</span><span className="font-semibold text-slate-900">Instant checkout</span></div>
              <div className="flex justify-between"><span>Custom projects</span><span className="font-semibold text-slate-900">Scoped quote</span></div>
              <div className="flex justify-between"><span>Client accounts</span><span className="font-semibold text-slate-900">Order + invoice history</span></div>
            </div>
            <Link href="/services" className="btn-primary mt-8 w-full">Browse packages <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}