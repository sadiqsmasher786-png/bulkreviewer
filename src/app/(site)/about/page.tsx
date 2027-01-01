import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Phone, Send } from "lucide-react";
import { getSiteConfig } from "@/lib/queries";
import { envTelegramUsername, buildWhatsAppUrl, buildTelegramUrl } from "@/lib/contact-links";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

export const metadata: Metadata = {
  title: "About Us | BulkReviewer",
  description:
    "BulkReviewer is a team of 300+ professionals helping businesses grow through technical SEO, Google reviews, app testing, custom software, and digital marketing.",
  alternates: { canonical: "/about" },
};

const FALLBACK_EMAIL = "contact@bulkreviewer.com";

const values = [
  { title: "Transparent pricing", text: "Clear package pricing with no hidden fees, and custom quotes scoped in writing before work begins." },
  { title: "Measurable results", text: "Every engagement is built around outcomes you can track — rankings, reviews, downloads, and revenue." },
  { title: "Fast turnaround", text: "Most packages launch in days, not months. Our team is structured to deliver on committed timelines." },
  { title: "Dedicated support", text: "Real humans on WhatsApp and Telegram, with ongoing support after every delivery." },
];

export default async function AboutPage() {
  const config = await getSiteConfig();

  const email = config?.contactEmail || FALLBACK_EMAIL;
  const phone = config?.phone || "";
  const whatsapp = config?.whatsappE164 || process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";
  const telegram = envTelegramUsername();

  const contactMessage = "Hi BulkReviewer, I'd like to learn more about working with your team.";
  const whatsappUrl = whatsapp ? buildWhatsAppUrl(whatsapp, contactMessage) : "";
  const telegramUrl = telegram ? buildTelegramUrl(telegram, contactMessage) : "";

  const contactCards = [
    {
      icon: Mail,
      label: "Email us",
      value: email,
      href: `mailto:${email}`,
    },
    ...(phone
      ? [{ icon: Phone, label: "Call or text", value: phone, href: `tel:${phone.replace(/\s+/g, "")}` }]
      : []),
    ...(whatsappUrl
      ? [{ icon: WhatsAppIcon, label: "WhatsApp", value: "Chat with our team", href: whatsappUrl }]
      : []),
    ...(telegramUrl
      ? [{ icon: Send, label: "Telegram", value: `@${telegram}`, href: telegramUrl }]
      : []),
  ];

  return (
    <div className="container-x py-16">
      <div className="max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">About</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-slate-950 sm:text-5xl">
          A team of 300+ professionals, working on your projects.
        </h1>
        <div className="mt-8 space-y-5 text-lg leading-8 text-slate-600">
          <p>
            BulkReviewer is a growth and development studio powered by a team of over 300
            professionals — SEO specialists, developers, QA engineers, content writers, and
            digital marketing experts. We bring that full team to every project, so you get
            senior-level work at a fraction of the cost of hiring in-house.
          </p>
          <p>
            From Google review growth and technical SEO to mobile app testing, custom software,
            and digital marketing, we help businesses of every size improve the systems that
            drive trust, visibility, and revenue.
          </p>
          <p>
            We focus on clear deliverables, secure checkout, transparent scope, and work that
            can be measured after launch.
          </p>
        </div>
      </div>

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {values.map((v) => (
          <div key={v.title} className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="font-semibold text-slate-950">{v.title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{v.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-14 max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Get in touch</p>
        <h2 className="mt-3 font-display text-3xl font-bold text-slate-950 sm:text-4xl">
          Talk to a real person on our team.
        </h2>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          Reach us any way you prefer — email, phone, WhatsApp, or Telegram. We typically
          respond within minutes during business hours.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {contactCards.map((c) => {
            const Icon = c.icon;
            return (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-300 hover:shadow-sm"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wide text-slate-500">{c.label}</span>
                  <span className="mt-0.5 block font-medium text-slate-900">{c.value}</span>
                </span>
              </a>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact" className="btn-primary">Contact form</Link>
          <Link href="/services" className="btn-secondary">Browse services</Link>
        </div>
      </div>
    </div>
  );
}
