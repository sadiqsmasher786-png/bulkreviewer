import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Clock3,
  Facebook,
  Instagram,
  MessageCircle,
  Send,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Social Media Growth Strategy: Instagram + Facebook for Small Business",
  description:
    "A researched guide to growing Instagram and Facebook together: platform differences, content repurposing, posting systems, authentic follower growth, realistic timelines, and honest pricing for done for you growth.",
  keywords: [
    "social media growth strategy",
    "instagram and facebook marketing",
    "grow instagram and facebook",
    "small business social media",
    "social media content strategy",
    "instagram facebook growth packages",
    "organic social media growth",
    "social media marketing for small business",
  ],
  alternates: { canonical: "/guides/social-media-growth-strategy" },
  openGraph: {
    title: "Social Media Growth Strategy: Instagram + Facebook for Small Business",
    description:
      "How to grow Instagram and Facebook together with one content system, what each platform rewards, realistic timelines, and honest pricing.",
    type: "article",
    url: "/guides/social-media-growth-strategy",
  },
  twitter: {
    card: "summary_large_image",
    title: "Social Media Growth Strategy for Small Business",
    description:
      "The complete guide to growing Instagram and Facebook together: platform differences, content systems, timelines, and pricing.",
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
  "Instagram and Facebook reward different content: Instagram pushes Reels and saves, Facebook pushes comments and shares. One content system can feed both if you design for each.",
  "Growing both platforms doubles your workload unless you repurpose: one film session produces Reels for Instagram, native video for Facebook, and captions for both.",
  "Consistency beats intensity on both platforms. Three to five posts per week per platform, sustained for months, outperforms sporadic bursts every time.",
  "Authentic growth systems and gradual follower packages beat fake bulk purchases, which suppress reach on both platforms through the same engagement math.",
];

const SECTIONS: GuideSection[] = [
  {
    id: "platform-differences",
    title: "Instagram vs Facebook: what each platform actually rewards",
    body: [
      "Running both platforms is smart for most small businesses, but treating them identically is a waste. Instagram is a discovery and visual platform: its algorithm pushes Reels to non followers through interest based feeds, and it weighs watch time, saves, and DM sends heavily. Facebook is a community and intent platform: its algorithm pushes content that generates comments and meaningful interactions, and its Groups plus local recommendations give local businesses unique reach Instagram cannot match.",
      "The audience demographics also differ meaningfully. Instagram skews younger and mobile first; Facebook still holds the largest user base overall and dominates among audiences over 35 and in local community contexts. If your customers span both, being on both matters.",
      "The practical implication: the same video can work on both, but the packaging differs. Instagram wants vertical Reels with strong hooks and trending audio. Facebook wants native video or image posts with captions that invite comments, plus group participation that Instagram has no equivalent for.",
    ],
    table: {
      headers: ["Factor", "Instagram", "Facebook"],
      rows: [
        ["Primary discovery surface", "Reels feed and Explore", "Feed, Groups, and Reels"],
        ["Strongest engagement signals", "Watch time, saves, DM sends", "Comments, shares, meaningful reactions"],
        ["Best content format", "Short vertical video, carousels", "Native video, discussion posts, images"],
        ["Community tools", "Collabs, Close Friends, Broadcast", "Groups, Events, Recommendations"],
        ["Audience skew", "Under 35, visual and mobile", "Broad, strong over 35 and local"],
      ],
    },
  },
  {
    id: "one-system-two-platforms",
    title: "One content system that feeds both platforms",
    body: [
      "The biggest mistake small businesses make is treating Instagram and Facebook as two separate content jobs. They are not. One production system can feed both if you plan for repurposing from the start.",
      "Batch production is the key. Film three to five videos in one session, write all captions in one sitting, and design each piece to be adapted rather than recreated. A single talking head video becomes: an Instagram Reel with trending audio and on screen text, a Facebook native video post with a longer caption that asks a question, and a Story or text post on both platforms. The marginal cost of the second platform is near zero once the first exists.",
      "Content pillars keep this sustainable. Pick three to four topics your audience cares about and rotate them across both platforms. A bakery might rotate behind the scenes, customer stories, baking tips, and offers. The topics stay the same; only the format and packaging adapt per platform.",
    ],
    callout: {
      label: "The repurposing rule",
      text: "Never film twice for two platforms. Film once, then adapt: crop for Reels, extend the caption for Facebook, pull quotes for carousels, and extract stills for image posts.",
    },
  },
  {
    id: "posting-cadence",
    title: "Realistic posting cadence that actually survives",
    body: [
      "The sustainable cadence for most small businesses is three to five feed posts per week on each platform, plus daily Stories on Instagram and daily or every other day on Facebook. That sounds like a lot until you remember repurposing: five pieces of content per week, adapted across platforms, is achievable in one or two production sessions.",
      "More important than volume is consistency of timing. The algorithm rewards accounts that show up predictably, and audiences build habits around your posting rhythm. Pick days and times and protect them like appointments.",
      "Burnout is the real enemy. Accounts that sprint for three weeks then disappear for a month lose more ground than accounts that never sprinted at all. A modest schedule you keep for a year beats an ambitious one you abandon in week four.",
    ],
  },
  {
    id: "growth-levers",
    title: "The growth levers that work on both platforms",
    body: [
      "Beyond content, several specific levers compound growth across both platforms simultaneously.",
    ],
    bullets: [
      "Profile SEO on both: keywords in your Instagram name field and Facebook page name and about section so you appear in platform search.",
      "Collabs and cross promotion: Instagram Collab posts and Facebook recommendations between complementary accounts expose you to warm audiences.",
      "Community participation: Facebook Groups on one side, genuine niche engagement on Instagram on the other.",
      "Reviews and recommendations: Facebook Recommendations and Instagram customer testimonials build the trust that converts followers into buyers.",
      "Cross linking: your website, Google Business Profile, and email signature should link to both profiles so every existing customer becomes a follower.",
    ],
  },
  {
    id: "authentic-vs-fake",
    title: "Authentic growth vs fake followers across both platforms",
    body: [
      "The fake follower problem is identical on both platforms: purchased followers inflate your count while destroying your engagement rate, which suppresses the reach the algorithm gives your real content. You end up with bigger numbers and smaller audiences.",
      "The authentic alternative works the same way on both: real accounts delivered gradually over weeks, matched to your niche and geography, that actually see and engage with your content. The gradual pacing matters because both algorithms detect and discount inauthentic growth patterns.",
      "Whatever you choose, watch the warning signs on both platforms: follower growth without matching engagement growth, comments that are generic or off topic, and audience geography that does not match your actual market. These are the fingerprints of purchased audiences.",
    ],
  },
  {
    id: "timelines",
    title: "Realistic timelines for social growth",
    body: [
      "Honest benchmarks for a small business starting from scratch or a weak presence: meaningful profile growth in 4 to 8 weeks with consistent posting, compounding momentum by month three, and a self sustaining growth curve by month six to twelve. Accounts that add authentic follower packages to a real content system can compress the initial audience build significantly.",
      "Local businesses often see faster meaningful results than national brands because the audience is finite and reachable. A page or profile serving one town can dominate its niche with a few hundred genuinely engaged followers.",
      "The accounts that stall are almost always the ones treating social media as a posting chore instead of a system: no content pillars, no engagement routine, no analytics review. Growth is a feedback loop, and the loop only works if you read the data.",
    ],
  },
  {
    id: "our-pricing",
    title: "Our social growth services and pricing",
    body: [
      "We price per account and per goal, all one time unless noted.",
    ],
    bullets: [
      "Organic Growth, Up to 5K Followers: $100 over 30 days per account. Profile SEO, content pillars with a 30 day posting plan, caption, hashtag, and hook templates, engagement workflow, and weekly progress reports.",
      "Organic Growth, Up to 10K Followers: $200 over 60 days per account. Everything in the 5K plan plus deeper keyword and competitor research, a 60 day content calendar, collaboration outreach plan, and bi weekly reviews.",
      "Content Engine Setup: $150 one time in 5 to 7 days. Brand voice, content pillars, 30 post captions, keyword bank, posting schedule, and reply templates.",
      "Authentic Follower Packages: custom pricing per platform based on account size and niche, quoted on WhatsApp or Telegram.",
      "Managed Organic Growth: monthly retainer covering both platforms, multi account support, content production, community management, and reporting, custom quote.",
    ],
  },
];

const FAQS = [
  {
    q: "Should my business be on both Instagram and Facebook?",
    a: "For most small businesses, yes. Instagram drives discovery and visual branding, especially under 35. Facebook dominates local communities, groups, and audiences over 35. One content system can feed both efficiently.",
  },
  {
    q: "Can I post the same content on Instagram and Facebook?",
    a: "You can repurpose everything, but you should adapt the packaging. Instagram Reels need vertical format, trending audio, and fast hooks. Facebook performs better with native video, longer captions that invite comments, and group participation.",
  },
  {
    q: "How much time does managing both platforms take?",
    a: "With batching and repurposing, three to five content pieces per week can feed both platforms in two production sessions plus about 30 minutes daily of engagement and replies. Without a system, it becomes a daily grind.",
  },
  {
    q: "Is it better to focus on one platform first?",
    a: "If your resources are very limited, yes: pick the platform where your customers actually are and dominate it before expanding. Most small businesses, however, benefit from both because the content effort overlaps heavily.",
  },
  {
    q: "How much does done for you social growth cost?",
    a: "Our organic systems start at $100 per account for a 30 day plan and $200 for 60 days with deeper research. Content engine setup is $150 one time. Authentic follower packages and monthly retainers are custom quoted based on your accounts and niche.",
  },
  {
    q: "Do fake followers hurt both platforms the same way?",
    a: "Yes, the mechanism is identical: fake followers destroy your engagement rate, which suppresses organic reach on both platforms. Both also detect inauthentic growth patterns, so bulk purchases risk restrictions on either platform.",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Social Media Growth Strategy: Instagram + Facebook for Small Business",
  description:
    "How to grow Instagram and Facebook together with one content system, platform differences, realistic timelines, and honest pricing.",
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

export default function SocialMediaGrowthStrategyPage() {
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
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <span>/</span>
          <Link href="/guides" className="hover:text-blue-600">Guides</Link>
          <span>/</span>
          <span className="font-semibold text-slate-800">Social Growth</span>
        </nav>

        <header className="mt-8">
          <span className="badge badge-blue">Social Media Guide</span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Social Media Growth Strategy: Instagram + Facebook for Small Business
          </h1>
          <p className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500">
            <span className="inline-flex items-center gap-1.5"><Clock3 className="h-4 w-4" /> 14 min read</span>
            <span className="inline-flex items-center gap-1.5"><Instagram className="h-4 w-4" /> <Facebook className="h-4 w-4" /> Updated December 2026</span>
            <span className="inline-flex items-center gap-1.5"><TrendingUp className="h-4 w-4" /> Multi Platform</span>
          </p>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Growing on Instagram and Facebook does not mean doing everything twice. It means building one smart content
            system that feeds both platforms, understanding what each algorithm rewards, and staying consistent long
            enough for compounding to kick in. This guide covers the strategy, the repurposing system, realistic
            timelines, and what it costs to have it done for you.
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
            Want both platforms growing on autopilot?
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Organic growth systems start at $100 per account and managed monthly retainers cover both platforms
            hands off. Send us your profile links on WhatsApp or Telegram for a free audit and a plan that fits your
            niche.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href="/services" className="btn-primary">
              View social growth services <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="https://wa.me/447424129299?text=Hi%2C%20I%20read%20your%20social%20media%20growth%20guide%20and%20want%20a%20free%20audit."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp us
            </a>
            <a
              href="https://t.me/447424129299?text=Hi%2C%20I%20read%20your%20social%20media%20growth%20guide%20and%20want%20a%20free%20audit."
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
