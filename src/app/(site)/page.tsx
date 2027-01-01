import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Code2, MessageSquareText, MousePointerClick, PackageCheck, PenLine, Search, Share2, ShieldCheck, Smartphone, Star, TrendingUp, WalletCards } from "lucide-react";
import { getFeaturedServices, getPublishedPackagesForServices, getSiteConfig } from "@/lib/queries";
import { formatMoney } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { QuoteQuiz } from "@/components/QuoteQuiz";
import { Testimonials } from "@/components/Testimonials";

export const metadata: Metadata = {
  title: "Websites, Android Apps, Google Reviews, SEO & Software Services",
  description:
    "BulkReviewer builds websites for restaurants, hotels, stores, clinics, and every industry from $300, Android apps from $1,500, plus safe Google review growth systems, local and technical SEO, organic social growth, and app testing.",
  keywords: ["restaurant website design", "hotel website design", "business website packages", "android app development", "buy google reviews", "technical seo", "local seo", "ecommerce seo", "content seo", "seo content writing", "website copywriting", "product description writing", "content writing services", "organic social growth", "instagram growth", "youtube subscribers", "app testing", "software development", "google maps setup", "google business profile"],
  alternates: { canonical: "/" },
};

export const revalidate = 3600;

export default async function HomePage() {
  const [config, services] = await Promise.all([getSiteConfig(), getFeaturedServices()]);
  const packages = await getPublishedPackagesForServices(services.map((s: any) => s.id));
  const priceHint = (serviceId: number) => {
    const pkgs = packages.filter((p: any) => p.serviceId === serviceId);
    const perf = pkgs.find((p: any) => p.billingType === "performance" && p.priceCents > 0);
    if (perf) return { text: `${formatMoney(perf.priceCents, perf.currency)} custom rate`, tone: "perf" };
    const paid = pkgs.filter((p: any) => p.priceCents > 0);
    if (paid.length) return { text: `From ${formatMoney(Math.min(...paid.map((p: any) => p.priceCents)), paid[0].currency)}`, tone: "fixed" };
    return { text: "Custom quote", tone: "quote" };
  };
  const brand = config?.brandName || "BulkReviewer";

  return (
    <div>
      <section className="relative overflow-hidden bg-[#090D16] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(60%_55%_at_72%_38%,rgba(59,130,246,0.14),transparent_70%),radial-gradient(45%_40%_at_15%_15%,rgba(37,99,235,0.08),transparent_65%)]" />
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 100%)",
          }}
        />
        <div className="container-x relative py-16 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
            {/* Copy */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/10 px-3.5 py-1.5 text-[0.8125rem] font-medium text-[#BFDBFE]">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-500 shadow-[0_0_0_3px_rgba(59,130,246,0.25)]" />
                Enterprise digital growth services
              </div>
              <h1 className="mt-6 max-w-[17ch] text-[clamp(2.35rem,3.85vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.032em] text-[#F8FAFC]">
                Grow trust, search visibility, and revenue with systems that actually work.
              </h1>
              <p className="mt-5 max-w-[54ch] text-[1.0625rem] font-normal leading-[1.62] text-[#CBD5E1]">
                {brand} helps businesses improve technical and local SEO, build compliant review growth systems, grow Instagram, Facebook, and YouTube organically, test Android apps, and launch custom software with confidence.
              </p>
              <p className="mt-3 max-w-[54ch] text-[0.9375rem] font-normal leading-[1.65] text-[#94A3B8]">
                From Google review growth systems starting at <strong className="font-semibold tabular-nums text-[#F8FAFC]">$300</strong> to full technical SEO and custom software builds, every engagement is scoped, tracked, and delivered on time.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#3b82f6] to-[#2563eb] px-6 py-3 text-[0.9375rem] font-medium text-white shadow-[0_8px_24px_-6px_rgba(37,99,235,0.55)] transition hover:-translate-y-px hover:from-[#60a5fa]"
                >
                  Explore services <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/google-reviews"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-6 py-3 text-[0.9375rem] font-medium text-white transition hover:-translate-y-px hover:border-white/20 hover:bg-white/[0.08]"
                >
                  Google review growth
                </Link>
                <Link href="/contact" className="text-sm font-medium text-[#94A3B8] underline-offset-4 transition hover:text-white hover:underline">
                  Get a custom quote
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#94A3B8]">
                <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-slate-500" /> 24/7 support</span>
                <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-slate-500" /> Money back guarantee</span>
                <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-slate-500" /> Secure checkout</span>
              </div>
            </div>

            {/* Product visual */}
            <div className="relative pt-6">
              <div className="absolute left-6 top-0 z-10 inline-flex items-center gap-2 rounded-xl border border-emerald-500/25 bg-[#131c2e] px-3.5 py-2 text-[0.8125rem] shadow-[0_12px_28px_rgba(0,0,0,0.45)]">
                <TrendingUp className="h-3.5 w-3.5 text-emerald-400" />
                <span className="font-semibold tabular-nums text-emerald-400">+24% visibility</span>
                <span className="text-xs text-[#94A3B8]">vs last month</span>
              </div>
              <div className="relative rounded-[20px] border border-white/[0.08] bg-[rgba(17,24,39,0.88)] p-7 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-xl">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-[38px] w-[38px] items-center justify-center rounded-[10px] border border-blue-500/25 bg-blue-500/15 text-[0.9375rem] font-bold text-[#60A5FA]">A</div>
                    <div>
                      <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.06em] text-[#94A3B8]">Google Business Profile</p>
                      <p className="text-[0.975rem] font-semibold text-[#F8FAFC]">Acme Plumbing Co.</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.05em] text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Live
                  </span>
                </div>
                <div className="mt-6 flex items-baseline gap-3.5">
                  <p className="text-[2.75rem] font-bold leading-none tabular-nums tracking-[-0.03em] text-[#F8FAFC]">4.8</p>
                  <div>
                    <div className="flex text-[#F59E0B]">
                      {[...Array(5)].map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}
                    </div>
                    <p className="mt-1 text-[0.8125rem] tabular-nums text-[#94A3B8]">312 reviews and climbing</p>
                  </div>
                </div>
                <div className="mt-6">
                  <div className="mb-2.5 flex items-center justify-between text-[0.8125rem]">
                    <span className="text-[#94A3B8]">Review growth this month</span>
                    <span className="font-semibold tabular-nums text-emerald-400">+38</span>
                  </div>
                  <div className="mb-5 flex h-[84px] items-end gap-1.5 border-b border-white/[0.08] pb-3">
                    {[28, 36, 32, 44, 40, 52, 48, 62, 70, 66, 82, 96].map((h, i) => (
                      <div
                        key={i}
                        className={`flex-1 rounded-t-[4px] rounded-b-[2px] ${i >= 7 ? "bg-gradient-to-b from-[#60a5fa] to-[#2563eb]" : "bg-white/[0.08]"}`}
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>
                <div className="mb-5 grid grid-cols-3 gap-3">
                  {[
                    { label: "Local pack", value: "#1" },
                    { label: "Avg. delivery", value: "10 days" },
                    { label: "Refund rate", value: "0%" },
                  ].map((s) => (
                    <div key={s.label} className="rounded-[10px] border border-white/[0.08] bg-[#1A2234] px-2 py-3.5 text-center">
                      <p className="text-[1.1875rem] font-bold tabular-nums tracking-[-0.02em] text-[#F8FAFC]">{s.value}</p>
                      <p className="mt-0.5 text-[0.75rem] text-[#94A3B8]">{s.label}</p>
                    </div>
                  ))}
                </div>
                <div className="space-y-3">
                  {[
                    { initials: "SM", name: "Sarah M.", text: "Clear reporting, fast onboarding, and steady local pack growth." },
                    { initials: "DK", name: "David K.", text: "Our map ranking jumped within two weeks of delivery." },
                  ].map((r) => (
                    <div key={r.name} className="flex items-start gap-3 rounded-[10px] border border-white/[0.04] bg-white/[0.02] px-3 py-2.5">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#243047] text-[0.6875rem] font-semibold text-[#CBD5E1]">{r.initials}</div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[0.8125rem] font-semibold text-[#F8FAFC]">{r.name}</span>
                          <span className="flex text-[#F59E0B]">
                            {[...Array(5)].map((_, i) => <Star key={i} className="h-2.5 w-2.5 fill-current" />)}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[0.8125rem] leading-[1.45] text-[#94A3B8]">{r.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-4">
            {[
              { value: "500+", label: "Projects delivered" },
              { value: "4.9/5", label: "Client satisfaction" },
              { value: "98%", label: "On time delivery" },
              { value: "24/7", label: "Expert support" },
            ].map((stat) => (
              <div key={stat.label} className="bg-[#0B1120]/80 px-6 py-5 text-center backdrop-blur">
                <p className="font-display text-2xl font-bold tabular-nums text-white">{stat.value}</p>
                <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-[#94A3B8]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Instant quote</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-slate-950 sm:text-4xl">Get a price in 60 seconds.</h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">Answer three quick questions and we will open WhatsApp or Telegram with your brief already filled in.</p>
          </div>
          <div className="mt-10">
            <QuoteQuiz />
          </div>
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

      <section className="container-x py-16">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Website packages by industry</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-slate-950 sm:text-4xl">A website built for your business, not a generic template.</h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">Transparent one time pricing, WhatsApp and Telegram ordering built in, and local SEO ready to launch.</p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { href: "/services/restaurant-website", title: "Restaurants & Cafes", price: "From $350", text: "HTML menus, WhatsApp ordering, table bookings." },
            { href: "/services/hotel-website", title: "Hotels & Resorts", price: "From $500", text: "Room showcases and direct commission-free bookings." },
            { href: "/services/ecommerce-website", title: "Online Stores", price: "From $600", text: "Cart checkout, COD or Stripe, product SEO." },
            { href: "/services/clinic-website", title: "Clinics & Dental", price: "From $500", text: "Appointment booking and patient trust pages." },
            { href: "/services/salon-website", title: "Salons & Spas", price: "From $400", text: "Service menus, galleries, instant booking." },
            { href: "/services/real-estate-website", title: "Real Estate", price: "From $600", text: "Listings, property pages, agent lead routing." },
            { href: "/services/construction-website", title: "Construction & Contractors", price: "From $450", text: "Portfolios, estimate forms, service-area SEO." },
            { href: "/services/school-website", title: "Schools & Academies", price: "From $500", text: "Courses, admissions, faculty and prospectus." },
            { href: "/services/android-app-development", title: "Android Apps", price: "From $1,500", text: "MVPs, business apps, ordering and booking apps." },
            { href: "/services/ai-chatbot", title: "AI Chatbots & Automation", price: "From $400", text: "24/7 website and WhatsApp assistants plus workflow automation." },
          ].map((item) => (
            <Link key={item.href} href={item.href} className="card group flex flex-col p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-lg font-bold text-slate-950 group-hover:text-blue-700">{item.title}</h3>
                <span className="badge badge-blue whitespace-nowrap">{item.price}</span>
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
              <p className="mt-5 text-sm font-semibold text-blue-600">View packages <ArrowRight className="ml-1 inline h-4 w-4" /></p>
            </Link>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/services" className="text-sm font-semibold text-blue-600 hover:underline">See all industries and services <ArrowRight className="ml-1 inline h-4 w-4" /></Link>
        </div>
      </section>

      <section className="container-x py-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">How ordering works</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-slate-950 sm:text-4xl">From package to delivery in three steps.</h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            { icon: MousePointerClick, step: "1", title: "Pick a package", text: "Browse services and choose a package that matches your goal, whether that is fixed price or custom quote." },
            { icon: WhatsAppIcon, step: "2", title: "Send your order", text: "Check out instantly or send your order details straight to our WhatsApp for a custom quote." },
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
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {[
            { icon: Search, title: "Technical SEO", text: "Fix crawlability, speed, schema, and indexation issues that hold rankings back." },
            { icon: MessageSquareText, title: "Review growth", text: "Build compliant review funnels and reputation workflows for real customers." },
            { icon: Share2, title: "Organic social growth", text: "Grow Instagram, Facebook, and YouTube with profile SEO, content systems, and real audience workflows." },
            { icon: Smartphone, title: "App testing", text: "Validate Android releases with practical QA and store readiness support." },
            { icon: Code2, title: "Software development", text: "Custom POS systems, portals, and business software built around your workflow." },
            { icon: PenLine, title: "Content writing", text: "SEO articles, website copy, and product descriptions that rank and convert." },
          ].map((item: any) => (
            <div key={item.title} className="card p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600"><item.icon className="h-6 w-6" /></div>
              <h3 className="mt-5 text-lg font-bold text-slate-950">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Customer results</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-slate-950 sm:text-4xl">Businesses that chose us and what changed.</h2>
        </div>
        <div className="mt-12">
          <Testimonials limit={3} />
        </div>
        <div className="mt-8 text-center">
          <Link href="/contact" className="text-sm font-semibold text-blue-600 hover:underline">Get your own results <ArrowRight className="ml-1 inline h-4 w-4" /></Link>
        </div>
      </section>

      <section className="container-x py-20">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Why teams choose us</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-slate-950 sm:text-4xl">Practical execution, transparent scope, and measurable deliverables.</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {["Clear deliverables", "Secure checkout", "Client portal", "Compliance first review systems"].map((item: any) => (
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