import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Clock3,
  Globe,
  MessageCircle,
  Send,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Website Development & Web Infrastructure Guide | $650 Site, $850 Full Bundle",
  description:
    "A researched guide to website development pricing, what a $650 business website includes, and the full web infrastructure stack: domain and DNS, edge security, hosting, managed services, and CI/CD for a complete $850 launch bundle.",
  keywords: [
    "website development cost",
    "website development pricing",
    "web infrastructure setup",
    "cloud infrastructure for websites",
    "domain dns hosting setup",
    "website design and seo package",
    "business website with content writing",
    "website launch checklist",
    "cdn ssl hosting explained",
    "devops cicd for small business",
    "affordable website design",
  ],
  alternates: { canonical: "/guides/website-development-guide" },
  openGraph: {
    title: "Website Development & Web Infrastructure Guide",
    description:
      "What a $650 business website includes, how the $200 infrastructure layer works, and why the complete $850 bundle is the smartest way to launch.",
    type: "article",
    url: "/guides/website-development-guide",
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Development & Web Infrastructure Guide",
    description:
      "The complete breakdown of website development costs, SEO and content inclusions, and the five layers of web infrastructure explained simply.",
  },
  robots: { index: true, follow: true },
};

interface GuideSection {
  id: string;
  title: string;
  body: string[];
  bullets?: string[];
  callout?: {
    label: string;
    text: string;
  };
  table?: {
    headers: string[];
    rows: string[][];
  };
}

const KEY_TAKEAWAYS = [
  "A complete website launch has two cost layers: the build itself and the infrastructure that keeps it fast, secure, and online. Our Business Website package is $650 and the full bundle with infrastructure is $850.",
  "Web infrastructure is not one thing. It is five layers working together: domain and DNS, edge and network security, hosting and compute, managed services, and DevOps automation.",
  "Buying a cheap website without infrastructure setup means paying twice later: for migrations, security fixes, and downtime you could have avoided from day one.",
  "SEO and content writing are included in our $650 package because a beautiful site with no content and no search optimization does not grow your business.",
];

const SECTIONS: GuideSection[] = [
  {
    id: "what-650-includes",
    title: "What the $650 business website actually includes",
    body: [
      "When agencies quote website prices, the number usually hides what is and is not included. Our Business Website package is deliberately transparent: $650 one time, delivered in about 15 business days, and it covers the entire build plus the two things most cheap websites skip, SEO setup and content writing.",
      "The package includes a custom design matched to your brand rather than a generic template, a fully responsive build that works on phones and tablets, on page SEO setup across every page, professionally written content for your key pages, working contact forms and a WhatsApp button, and launch support so you are never left guessing what to click next.",
    ],
    bullets: [
      "Custom design and responsive build for all screen sizes",
      "On page SEO: titles, meta descriptions, headings, image optimization, and clean URLs",
      "Content writing for your homepage, services, and about pages",
      "Contact forms, WhatsApp click to chat, and map or location integration",
      "Basic analytics setup so you can see where visitors come from",
      "Launch support and handover documentation",
    ],
    callout: {
      label: "Why content writing is included",
      text: "Most $300 websites hand you an empty shell and tell you to write your own copy. Bad copy is the number one reason otherwise decent websites fail to convert. We write the words as part of the build because the website is not done until it says the right things.",
    },
  },
  {
    id: "seo-and-content",
    title: "SEO and content writing: the part that makes websites grow",
    body: [
      "A website is a business asset only if people can find it and understand it instantly. That is why SEO and content are bundled into our base package instead of sold as expensive add ons.",
      "On page SEO covers the technical essentials: unique titles and meta descriptions written for clicks, proper heading structure that search engines can parse, image alt text, fast loading foundations, and a sitemap submitted to Google Search Console. This gets your pages eligible to rank; it does not guarantee position one, but it removes the self inflicted problems that keep most small business sites invisible.",
      "Content writing covers the human side. We write your homepage, service descriptions, and about page in clear language that answers what you do, who you serve, where you operate, and why a customer should choose you. This content feeds both Google and your visitors, which is exactly what modern search rewards.",
    ],
  },
  {
    id: "domain-dns",
    title: "Layer 1: Domain and DNS",
    body: [
      "Every website journey starts with two boring but critical pieces: the domain name and the DNS records that point it at your hosting. The domain is your address on the internet, bought through a registrar like Namecheap, Cloudflare, or GoDaddy, typically for $10 to $15 per year.",
      "DNS, the Domain Name System, is the phone book of the internet. It translates your domain into the IP address of your server using record types like A records for IPv4, AAAA for IPv6, CNAME for subdomains, and MX records for email. Most beginners get this wrong and either lose email or send visitors to the wrong server.",
      "Getting DNS right matters more than people realize: wrong records cause downtime, broken email, and SSL certificate failures. In our infrastructure setup, we register or transfer your domain, configure every record correctly, and set up proper redirects from www to your main domain or vice versa so you have exactly one canonical version of your site.",
    ],
  },
  {
    id: "edge-network",
    title: "Layer 2: Edge and network, the front door of your site",
    body: [
      "Before any visitor reaches your actual website code, their request passes through the edge layer: the security and delivery infrastructure sitting between the internet and your server. This is where TLS SSL certificates encrypt the connection, CDNs cache your pages on servers close to each visitor, and firewalls filter out attacks.",
      "TLS certificates are non negotiable. Google has confirmed HTTPS as a ranking signal, and browsers flag non HTTPS sites as not secure, which kills trust instantly. Modern certificates are free through services like Let's Encrypt or included with hosting providers, but they only work if configured correctly.",
      "A CDN like Cloudflare caches your static assets on edge servers worldwide, cutting load times dramatically for visitors far from your host. The same layer provides Web Application Firewall protection, bot filtering, and DDoS mitigation. For a $850 bundle, edge protection is the single highest value line item because it protects you from the attacks that take small business sites offline.",
    ],
  },
  {
    id: "hosting-compute",
    title: "Layer 3: Hosting and compute, where your site actually lives",
    body: [
      "Hosting is where your website's code and files physically run. The options range widely: shared hosting where hundreds of sites share one server, VPS and cloud virtual machines where you control a dedicated slice, serverless platforms that run code only when needed, and managed platforms like Vercel or Netlify built specifically for modern websites.",
      "For most small business websites, managed hosting is the right answer. It handles server patching, scaling, and uptime automatically, which means you never get woken up by a server crash at 2am. Costs range from $0 on generous free tiers to $20 to $40 per month for business grade managed hosting.",
      "The wrong hosting choice causes the most common website disasters: sites that load in 8 seconds, go down during traffic spikes, or get hacked because nobody applied security updates. Choosing the right compute layer at launch is far cheaper than migrating later.",
    ],
  },
  {
    id: "managed-services",
    title: "Layer 4: Managed services, databases and storage without server admin",
    body: [
      "Modern websites rarely live alone. Contact forms need somewhere to store submissions, blogs need databases, stores need product catalogs, and every site benefits from automated backups. Managed services handle all of this without you ever touching a server.",
      "The categories here include hosted databases like Postgres or MySQL services, object storage for images and files, authentication services for member areas or customer logins, and email delivery services that make sure your contact form emails actually reach inboxes instead of spam folders. Managed services trade a small monthly fee for not having to be a database administrator.",
      "For a business website, the essentials are simple: a database for form submissions and content, object storage for images, and reliable email delivery. All of these are included in our infrastructure bundle setup.",
    ],
  },
  {
    id: "devops-cicd",
    title: "Layer 5: DevOps and CI/CD, updates without fear",
    body: [
      "DevOps is the practice of automating everything between writing code and a live website. CI/CD stands for continuous integration and continuous deployment: every change you make is automatically tested, built, and deployed through a pipeline, so updates go live in minutes instead of risky manual uploads.",
      "The practical pieces are source control on GitHub or GitLab, automated builds that catch errors before they reach visitors, environment configuration for staging and production, instant rollbacks if a deploy goes wrong, and monitoring that alerts you before customers notice problems.",
      "For a small business this sounds enterprise, but it is what separates a website you can confidently update from one you are afraid to touch. Our infrastructure setup includes a basic CI/CD pipeline and monitoring so every future update is safe and reversible.",
    ],
  },
  {
    id: "infra-breakdown",
    title: "What the $200 infrastructure add on covers",
    body: [
      "The $200 infrastructure layer is the difference between a website that exists and a website that runs like a professional product. Here is exactly what that fee sets up.",
    ],
    table: {
      headers: ["Infrastructure layer", "What we set up", "Why it matters"],
      rows: [
        ["Domain and DNS", "Domain registration guidance, all DNS records, email routing, canonical redirects", "Your address works correctly and email never breaks"],
        ["Edge and security", "SSL certificate, CDN caching, firewall and bot protection", "Fast global load times and protection from attacks"],
        ["Hosting and compute", "Managed hosting configuration sized to your traffic", "Uptime and speed without server admin"],
        ["Managed services", "Database, form storage, email delivery, automated backups", "Data is safe and contact forms always deliver"],
        ["DevOps and CI/CD", "Git repository, automated deploys, monitoring, rollback plan", "Future updates are safe, fast, and reversible"],
      ],
    },
    callout: {
      label: "The honest math",
      text: "$650 for the build plus $200 for infrastructure equals $850 total. Compare that to the real cost of doing it piecemeal: domain and hosting renewals, a developer charging hourly to fix DNS issues, security plugins, backup services, and downtime during your busiest season. The bundle exists because unbundled website projects almost always cost more in the first year.",
    },
  },
  {
    id: "when-you-need-it",
    title: "Do you need the full $850 bundle?",
    body: [
      "Not every project needs everything on day one, and we will tell you honestly which parts apply. If you already own your domain, have working hosting, and only need the website itself rebuilt, the $650 package is enough to start.",
      "You need the infrastructure layer if any of these are true: you are launching a new business and own nothing yet, your current site is slow or has been hacked, you handle customer data or payments, or you want the peace of mind that updates and backups happen automatically. For most new business websites, the $850 bundle is the correct starting point.",
      "If you are planning something larger, like a web application with user accounts, a booking system, or ecommerce, that is a different scope. Our Web App MVP package starts at $4,500 and includes the infrastructure discussion as part of the build.",
    ],
  },
  {
    id: "our-pricing",
    title: "Our website services and pricing",
    body: [
      "Everything is one time pricing with no hourly surprises. Here is the complete picture.",
    ],
    bullets: [
      "Business Website: $650 one time, delivered in about 15 business days. Custom design, responsive build, on page SEO, content writing, contact forms, and launch support.",
      "Website + Infrastructure Bundle: $850 one time, delivered in about 20 business days. Everything in the Business Website plus domain and DNS setup, hosting, SSL, CDN and edge security, database and backups, monitoring, and CI/CD.",
      "Web App MVP: from $4,500, custom timeline. Product scope, MVP development, accounts and authentication, deployment support.",
      "Custom Web Applications: custom quote for larger builds, integrations, and ongoing retainers.",
    ],
  },
];

const FAQS = [
  {
    q: "How much does a business website cost?",
    a: "Our Business Website package is $650 one time and includes design, build, on page SEO, content writing, and launch support. The full bundle with complete web infrastructure setup is $850.",
  },
  {
    q: "What is web infrastructure in simple terms?",
    a: "Web infrastructure is everything that keeps a website running: the domain name and DNS routing, SSL certificates and CDN caching at the edge, the hosting server where code runs, managed databases and storage, and automated deployment pipelines. It is the foundation under the visible website.",
  },
  {
    q: "Is $850 really enough for a complete website?",
    a: "For a business website, yes. $650 covers the design, build, SEO, and content, and $200 covers professional infrastructure setup including domain, hosting, security, backups, and deployment automation. Larger web applications with user accounts or ecommerce are scoped separately, starting at $4,500.",
  },
  {
    q: "Do I own the website and domain after launch?",
    a: "Yes. Your domain is registered in your name or your company's name, the code lives in a repository you control, and all accounts are set up with your credentials. We document everything at handover so you are never locked in.",
  },
  {
    q: "How long does a website take to build?",
    a: "The Business Website package delivers in about 15 business days. The full $850 bundle with infrastructure takes about 20 business days because infrastructure setup, DNS propagation, and testing add a few days. Complex web applications are scoped individually.",
  },
  {
    q: "What happens after the website launches?",
    a: "You get handover documentation covering your domain, hosting, and admin access. Ongoing maintenance, content updates, and SEO growth are available as retainers or one time tasks. The infrastructure setup includes monitoring so problems surface early.",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Website Development & Web Infrastructure Guide",
  description:
    "What a $650 business website includes, how the $200 infrastructure layer works across five layers, and why the $850 bundle is the smartest way to launch.",
  author: { "@type": "Organization", name: "BulkReviewer" },
  publisher: { "@type": "Organization", name: "BulkReviewer" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function WebsiteDevelopmentGuidePage() {
  return (
    <div className="container-x py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="mx-auto max-w-3xl">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-slate-500">
          <Link href="/" className="hover:text-blue-600">
            Home
          </Link>
          <span>/</span>
          <Link href="/guides" className="hover:text-blue-600">
            Guides
          </Link>
          <span>/</span>
          <span className="font-semibold text-slate-800">Website Development</span>
        </nav>

        <header className="mt-8">
          <span className="badge badge-blue">Website Development Guide</span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Website Development & Web Infrastructure: What $650 Buys and Why the $850 Bundle Wins
          </h1>
          <p className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <Clock3 className="h-4 w-4" /> 16 min read
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Globe className="h-4 w-4" /> Updated December 2026
            </span>
            <span className="inline-flex items-center gap-1.5">
              <TrendingUp className="h-4 w-4" /> Development & Infrastructure
            </span>
          </p>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            A website quote rarely tells you what is actually included. This guide breaks down exactly what our $650
            business website package covers, explains the five layers of web infrastructure that most people never
            think about until something breaks, and shows why the complete $850 bundle is the smartest way to launch a
            website that is fast, secure, and built to grow.
          </p>
        </header>

        <section
          aria-label="Key takeaways"
          className="mt-10 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8"
        >
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-slate-950">
            <ShieldCheck className="h-5 w-5 text-blue-600" />
            Key takeaways before you start
          </h2>
          <ul className="mt-4 space-y-3">
            {KEY_TAKEAWAYS.map((item, idx) => (
              <li
                key={`takeaway-${idx}`}
                className="flex items-start gap-3 text-sm leading-7 text-slate-700"
              >
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <nav
          aria-label="Table of contents"
          className="mt-8 rounded-3xl border border-slate-200 bg-white p-6"
        >
          <h2 className="flex items-center gap-2 font-display text-base font-bold text-slate-950">
            <BookOpen className="h-4 w-4 text-blue-600" />
            Inside this guide
          </h2>
          <ol className="mt-4 grid gap-2 text-sm text-slate-600 sm:grid-cols-2">
            {SECTIONS.map((section, i) => (
              <li key={`toc-${section.id}`}>
                <a
                  href={`#${section.id}`}
                  className="inline-flex items-baseline gap-2 hover:text-blue-600"
                >
                  <span className="font-semibold text-slate-400">{i + 1}.</span>
                  <span>{section.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="mt-12 space-y-14">
          {SECTIONS.map((section, i) => (
            <section key={section.id} id={section.id} className="scroll-mt-24">
              <h2 className="font-display text-2xl font-bold text-slate-950 sm:text-3xl">
                {i + 1}. {section.title}
              </h2>

              {section.body.map((p, idx) => (
                <p
                  key={`${section.id}-p-${idx}`}
                  className="mt-4 text-base leading-8 text-slate-600"
                >
                  {p}
                </p>
              ))}

              {section.callout ? (
                <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50/70 p-5">
                  <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700">
                    <BarChart3 className="h-4 w-4" />
                    {section.callout.label}
                  </p>
                  <p className="mt-2 text-sm leading-7 text-slate-700">{section.callout.text}</p>
                </div>
              ) : null}

              {section.bullets ? (
                <ul className="mt-5 space-y-3">
                  {section.bullets.map((b, idx) => (
                    <li
                      key={`${section.id}-b-${idx}`}
                      className="flex items-start gap-3 text-base leading-7 text-slate-600"
                    >
                      <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald-600" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              {section.table ? (
                <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200">
                  <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                    <thead className="bg-slate-50 text-slate-900">
                      <tr>
                        {section.table.headers.map((header) => (
                          <th key={header} className="border-b border-slate-200 px-4 py-3 font-semibold">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white text-slate-600">
                      {section.table.rows.map((row, rowIdx) => (
                        <tr key={`${section.id}-row-${rowIdx}`}>
                          {row.map((cell, cellIdx) => (
                            <td
                              key={`${section.id}-cell-${rowIdx}-${cellIdx}`}
                              className={`px-4 py-3 align-top leading-6 ${
                                cellIdx === 0 ? "font-semibold text-slate-900" : ""
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : null}
            </section>
          ))}
        </article>

        <section id="faq" className="mt-16 scroll-mt-24">
          <h2 className="font-display text-2xl font-bold text-slate-950 sm:text-3xl">
            Frequently asked questions
          </h2>
          <div className="mt-6 space-y-4">
            {FAQS.map((f) => (
              <details key={f.q} className="card group p-5">
                <summary className="cursor-pointer list-none font-semibold text-slate-900 marker:hidden">
                  {f.q}
                </summary>
                <p className="mt-3 text-sm leading-7 text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <div className="mt-14 rounded-3xl border border-blue-100 bg-blue-50 p-8">
          <h2 className="font-display text-2xl font-bold text-slate-950">
            Ready to launch your website?
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            The Business Website package is $650 and the complete bundle with full web infrastructure is $850, both
            one time with SEO and content writing included. Message us on WhatsApp or Telegram with your business
            details and we will send a tailored proposal within one business day.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href="/services" className="btn-primary">
              View website packages <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="https://wa.me/447424129299?text=Hi%2C%20I%20read%20your%20website%20development%20guide%20and%20want%20a%20quote%20for%20the%20%24850%20bundle."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp us
            </a>
            <a
              href="https://t.me/447424129299?text=Hi%2C%20I%20read%20your%20website%20development%20guide%20and%20want%20a%20quote%20for%20the%20%24850%20bundle."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <Send className="h-4 w-4" /> Telegram us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
