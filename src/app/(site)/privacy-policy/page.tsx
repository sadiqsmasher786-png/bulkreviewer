import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | BulkReviewer",
  description: "How BulkReviewer collects, uses, shares, and protects your personal information, and the rights you have over your data.",
  alternates: { canonical: "/privacy-policy" },
  robots: { index: false, follow: true },
};

const SECTIONS = [
  {
    title: "1. Who we are",
    body: [
      "BulkReviewer operates the website at bulkreviewer.com and provides digital growth services including review management, SEO support, app testing, and software development. This policy explains what personal information we collect, why we collect it, how we use and share it, and the choices you have.",
      "If you have questions about this policy or your data, contact us at the email or WhatsApp number listed on our contact page.",
    ],
  },
  {
    title: "2. Information we collect",
    body: ["We collect the information you give us directly and information collected automatically when you use the site."],
    bullets: [
      "Account details: name, email address, phone number, and password (stored only as a secure hash) when you register.",
      "Order and project details: company name, project notes, service interests, and delivery information you submit through checkout, contact forms, or WhatsApp and Telegram.",
      "Payment information: card payments are processed by Stripe. We never see or store your full card number.",
      "Usage data: pages visited, referring URLs, device and browser type, and approximate location collected through standard analytics and server logs.",
      "Communications: messages you send us by email, WhatsApp, Telegram, or through on site forms.",
    ],
  },
  {
    title: "3. How we use your information",
    body: ["We use your information to run the business and improve your experience:"],
    bullets: [
      "To create and manage your account and process orders.",
      "To deliver services, including sharing project details with the specialists working on your order.",
      "To respond to inquiries and provide customer support.",
      "To send order updates, invoices, and service notifications you asked for.",
      "To detect fraud, abuse, and security issues.",
      "To understand how the site is used and improve our services.",
    ],
  },
  {
    title: "4. Legal bases for processing",
    body: [
      "Where data protection laws apply (including the GDPR and UK GDPR), we process personal data on the basis of performing our contract with you, your consent, our legitimate interests in running and securing the business, and compliance with legal obligations.",
    ],
  },
  {
    title: "5. How we share information",
    body: ["We do not sell your personal information. We share it only with the service providers needed to run the business:"],
    bullets: [
      "Stripe, for payment processing.",
      "Neon, for database hosting.",
      "Vercel, for website hosting and delivery.",
      "WhatsApp and Telegram, when you choose to contact or order through them.",
      "Professional advisers and authorities where required by law.",
    ],
  },
  {
    title: "6. Cookies and tracking",
    body: [
      "We use essential cookies needed for login sessions and security, plus privacy respecting analytics to understand site usage. You can control cookies through your browser settings, though disabling essential cookies may break parts of the site such as your account portal.",
    ],
  },
  {
    title: "7. Data retention",
    body: [
      "We keep account and order records for as long as your account is active and as needed to provide services, meet legal and accounting obligations, and resolve disputes. Lead and inquiry messages are kept for a reasonable period and then deleted or anonymized.",
    ],
  },
  {
    title: "8. Data security",
    body: [
      "We use industry standard safeguards including encrypted connections (HTTPS), hashed passwords, access controls, and trusted infrastructure providers. No system is completely secure, but we work to protect your information and will notify affected users where the law requires it.",
    ],
  },
  {
    title: "9. International transfers",
    body: [
      "Our service providers may process data in countries outside your own, including the United States. Where required, we rely on appropriate safeguards such as standard contractual clauses for these transfers.",
    ],
  },
  {
    title: "10. Your rights",
    body: ["Depending on where you live, you may have the right to:"],
    bullets: [
      "Access the personal data we hold about you.",
      "Correct inaccurate or incomplete data.",
      "Request deletion of your data, subject to legal retention requirements.",
      "Object to or restrict certain processing.",
      "Withdraw consent where processing is based on consent.",
      "Lodge a complaint with your local data protection authority.",
    ],
    outro: "To exercise any of these rights, contact us and we will respond within the timeframe required by law.",
  },
  {
    title: "11. Children's privacy",
    body: [
      "Our services are not directed at children under 16, and we do not knowingly collect their personal information. If you believe a child has provided us data, contact us and we will delete it.",
    ],
  },
  {
    title: "12. Third party services",
    body: [
      "Our site links to WhatsApp, Telegram, Stripe, and other third party services. Their own privacy policies govern any data you share with them directly, so review those policies before using them.",
    ],
  },
  {
    title: "13. Changes to this policy",
    body: [
      "We may update this policy from time to time. The current version is always on this page with the latest revision date, and material changes will be highlighted on the site or communicated to account holders.",
    ],
  },
  {
    title: "14. Contact us",
    body: [
      "For privacy questions, data requests, or concerns, reach us through the contact page or message us on WhatsApp or Telegram. We aim to respond to privacy requests promptly.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="container-x py-16">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Legal</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-slate-950 sm:text-5xl">Privacy policy</h1>
        <p className="mt-4 text-sm text-slate-500">Last updated: December 2026</p>
        <div className="mt-4 rounded-2xl border border-blue-100 bg-blue-50 p-5 text-sm leading-6 text-blue-900">
          We collect only what we need to run your orders and improve the site. We never sell your personal information.
        </div>

        <div className="mt-12 space-y-10">
          {SECTIONS.map((section) => (
            <section key={section.title}>
              <h2 className="font-display text-xl font-bold text-slate-950">{section.title}</h2>
              {section.body.map((p) => (
                <p key={p.slice(0, 40)} className="mt-3 text-base leading-8 text-slate-600">{p}</p>
              ))}
              {section.bullets ? (
                <ul className="mt-4 space-y-2.5">
                  {section.bullets.map((b) => (
                    <li key={b.slice(0, 50)} className="flex items-start gap-3 text-base leading-7 text-slate-600">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                      {b}
                    </li>
                  ))}
                </ul>
              ) : null}
              {section.outro ? <p className="mt-4 text-base leading-8 text-slate-600">{section.outro}</p> : null}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
