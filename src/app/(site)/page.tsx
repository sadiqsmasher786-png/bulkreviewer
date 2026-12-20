import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Code2, MessageCircle, MessageSquareText, MousePointerClick, PackageCheck, Search, ShieldCheck, Smartphone, Star, TrendingUp, WalletCards } from "lucide-react";
import { getFeaturedServices, getPublishedPackagesForServices, getSiteConfig } from "@/lib/queries";
import { LogoMark } from "@/components/Logo";
import { formatMoney } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Buy Google Reviews, Technical SEO, App Testing & Software Services",
  description:
    "BulkReviewer helps businesses grow with Google review packages from $12 each, technical SEO, Android app testing, and custom software services. Verified delivery, transparent pricing, and 24/7 support.",
  alternates: { canonical: "/" },
};

export const revalidate = 3600;

export default async function HomePage() {
  const [config, services] = await Promise.all([getSiteConfig(), getFeaturedServices()]);
  const packages = await getPublishedPackagesForServices(services.map((s: any) => s.id));
  const priceHint = (serviceId: number) => {
    const pkgs = packages.filter((p: any) => p.serviceId === serviceId);
    const perf = pkgs.find((p: any) => p.billingType === "performance" && p.priceCents > 0);
    if (perf) return { text: `${formatMoney(perf.priceCents, perf.currency)} / unique review`, tone: "perf" };
    const paid = pkgs.filter((p: any) => p.priceCents > 0);
    if (paid.length) return { text: `From ${formatMoney(Math.min(...paid.map((p: any) => p.priceCents)), paid[0].currency)}`, tone: "fixed" };
    return { text: "Custom quote", tone: "quote" };
  };
  const brand = config?.brandName || "BulkReviewer";

  return (
    <div>
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.35),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(16,185,129,0.18),transparent_30%)]" />
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 100%)",
          }}
        />
        <div className="container-x relative py-20 lg:py-28">
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
            {/* Copy */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-medium text-blue-100 backdrop-blur">
                <LogoMark className="h-5 w-5" /> Enterprise digital growth services
              </div>
              <h1 className="mt-6 font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Grow trust, search visibility, and revenue with systems that actually work.
              </h1>
              <p className="mt-6 max-w-xl text-lg font-bold leading-8 text-yellow-300">
                {brand} helps businesses improve technical SEO, build compliant review-growth systems, test Android apps, and launch custom software with confidence.
              </p>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-400">
                From Google review packages starting at $12 each to full technical SEO and custom software builds, every engagement is scoped, tracked, and delivered on time.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <Link href="/services" className="btn-primary">Explore services <ArrowRight className="h-4 w-4" /></Link>
                <Link href="/google-reviews" className="btn-secondary !bg-white/10 !text-white !border-white/20 hover:!bg-white/15">Buy Google reviews</Link>
                <Link href="/contact" className="btn-secondary !bg-transparent !text-slate-300 !border-white/15 hover:!bg-white/5">Get a quote</Link>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-400">
                <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> 24/7 support</span>
                <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> Money back guarantee</span>
                <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> Secure checkout</span>
              </div>
            </div>

            {/* Product visual */}
            <div className="relative">
              <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-blue-500/20 via-transparent to-emerald-500/10 blur-2xl" />
              <div className="relative rounded-3xl border border-white/10 bg-white/[0.06] p-6 shadow-2xl backdrop-blur">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 text-sm font-bold text-white">A</div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">Google Business Profile</p>
                      <p className="font-display text-base font-bold leading-5">Acme Plumbing Co.</p>
                    </div>
                  </div>
                  <span className="badge badge-green">Live</span>
                </div>
                <div className="mt-5 flex items-end gap-3">
                  <p className="font-display text-5xl font-bold">4.8</p>
                  <div className="pb-1.5">
                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                    </div>
                    <p className="mt-1 text-xs text-slate-400">312 reviews and climbing</p>
                  </div>
                </div>
                <div className="mt-6">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>Review growth this month</span>
                    <span className="font-semibold text-emerald-400">+38</span>
                  </div>
                  <div className="mt-2 flex h-24 items-end gap-1.5">
                    {[35, 48, 42, 60, 55, 72, 68, 85, 78, 95, 88, 100].map((h, i) => (
                      <div
                        key={i}
                        className={`flex-1 rounded-t-md ${i >= 8 ? "bg-gradient-to-t from-blue-600 to-blue-400" : "bg-white/10"}`}
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {[
                    { label: "Local pack", value: "#1" },
                    { label: "Avg. delivery", value: "10 days" },
                    { label: "Refund rate", value: "0%" },
                  ].map((s) => (
                    <div key={s.label} className="rounded-2xl border border-white/10 bg-white/5 p-3 text-center">
                      <p className="font-display text-lg font-bold text-white">{s.value}</p>
                      <p className="text-[11px] text-slate-400">{s.label}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 space-y-2.5 border-t border-white/10 pt-5">
                  {[
                    { name: "Sarah M.", text: "Fast, professional, and the reviews look completely natural." },
                    { name: "David K.", text: "Our map ranking jumped within two weeks of delivery." },
                  ].map((r) => (
                    <div key={r.name} className="flex items-start gap-3">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-[10px] font-bold text-slate-200">
                        {r.name.split(" ").map((w: string) => w[0]).join("")}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-white">{r.name}</span>
                          <span className="flex text-amber-400">
                            {[...Array(5)].map((_, i) => <Star key={i} className="h-2.5 w-2.5 fill-current" />)}
                          </span>
                        </div>
                        <p className="truncate text-[11px] text-slate-400">{r.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute -left-4 -top-5 hidden items-center gap-2 rounded-2xl border border-white/10 bg-slate-900/90 px-4 py-2.5 shadow-xl backdrop-blur sm:flex">
                <TrendingUp className="h-4 w-4 text-emerald-400" />
                <div>
                  <p className="text-xs font-bold text-white">+24% visibility</p>
                  <p className="text-[10px] text-slate-400">vs last month</p>
                </div>
              </div>
              <div className="absolute -bottom-5 right-6 hidden items-center gap-2 rounded-2xl border border-white/10 bg-slate-900/90 px-4 py-2.5 shadow-xl backdrop-blur sm:flex">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <div>
                  <p className="text-xs font-bold text-white">5 star reviews</p>
                  <p className="text-[10px] text-slate-400">verified accounts</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-4">
            {[
              { value: "500+", label: "Projects delivered" },
              { value: "4.9/5", label: "Client satisfaction" },
              { value: "98%", label: "On-time delivery" },
              { value: "24/7", label: "Expert support" },
            ].map((stat) => (
              <div key={stat.label} className="bg-slate-950/80 px-6 py-5 text-center backdrop-blur">
                <p className="font-display text-2xl font-bold text-white">{stat.value}</p>
                <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">How ordering works</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-slate-950 sm:text-4xl">From package to delivery in three steps.</h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            { icon: MousePointerClick, step: "1", title: "Pick a package", text: "Browse services and choose a package that matches your goal, whether that is a fixed price or pay per review." },
            { icon: MessageCircle, step: "2", title: "Send your order", text: "Check out instantly or send your order details straight to our WhatsApp for a custom quote." },
            { icon: PackageCheck, step: "3", title: "We deliver", text: "Our team confirms scope, completes the work, and shares reports and deliverables on time." },
          ].map((item: any) => (
            <div key={item.step} className="card relative p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600"><item.icon className="h-6 w-6" /></div>
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-blue-600">Step {item.step}</p>
              <h3 className="mt-2 text-lg font-bold text-slate-950">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
            </div>
          ))}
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
            {services.slice(0, 6).map((service: any) => {
              const hint = priceHint(service.id);
              return (
                <div key={service.id} className="card flex flex-col p-6">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-xl font-bold text-slate-950">{service.name}</h3>
                    <span className={`badge ${hint.tone === "perf" ? "badge-green" : hint.tone === "fixed" ? "badge-blue" : "badge-amber"}`}>{hint.text}</span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{service.summary}</p>
                  <div className="mt-6 flex-1 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
                    {service.description.slice(0, 150)}...
                  </div>
                  <Link href={`/services/${service.slug}`} className="btn-secondary mt-6 w-full">View package <ArrowRight className="h-4 w-4" /></Link>
                </div>
              );
            })}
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