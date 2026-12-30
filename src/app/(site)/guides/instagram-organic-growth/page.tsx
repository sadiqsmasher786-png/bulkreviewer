import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Clock3,
  Instagram,
  MessageCircle,
  Send,
  ShieldCheck,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Instagram Organic Growth Guide: Real Followers, Reels & Search SEO",
  description:
    "A deeply researched, future proof Instagram growth playbook covering ranking signals, profile conversion, Reels retention, Instagram Search SEO, Stories funnels, analytics, avoiding fake followers, and transparent pricing.",
  keywords: [
    "instagram organic growth guide",
    "how to grow instagram followers naturally",
    "instagram algorithm ranking signals",
    "instagram profile seo optimization",
    "instagram reels retention strategy",
    "instagram carousel growth system",
    "instagram search keywords and hashtags",
    "real instagram followers vs fake accounts",
    "instagram stories conversion funnel",
    "instagram growth pricing",
  ],
  alternates: { canonical: "/guides/instagram-organic-growth" },
  openGraph: {
    title: "Instagram Organic Growth Guide: Real Followers, Reels & Search SEO",
    description:
      "Learn how Instagram distributes content across Reels, Feed, Stories, and Search, why fake followers destroy reach, and how to build a repeatable follower engine.",
    type: "article",
    url: "/guides/instagram-organic-growth",
  },
  twitter: {
    card: "summary_large_image",
    title: "Instagram Organic Growth Guide: Real Followers, Reels & Search SEO",
    description:
      "The complete strategy for authentic Instagram growth, higher Reels reach, Instagram SEO, and audience conversion.",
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
  "Instagram runs distinct ranking models for Reels, Feed, Stories, Explore, and Search. The three strongest universal growth signals are watch time, likes per reach, and DM sends per reach.",
  "Buying cheap fake followers poisons your engagement ratios, confuses Instagram's recommendation engine, and suppresses your future posts from reaching real buyers.",
  "Treat your Instagram profile like a conversion landing page: optimize your searchable Name field, clarify your value in line one of your bio, and organize proof inside Story Highlights.",
  "Reels introduce your brand to new audiences, carousels build saves and authority, and daily Stories convert followers into customers.",
];

const SECTIONS: GuideSection[] = [
  {
    id: "algorithm-signals",
    title: "How Instagram ranking systems actually distribute your content",
    body: [
      "Instagram does not rely on a single master algorithm. Instead, separate ranking models govern Feed, Reels, Stories, Explore, and Search, each built to predict what a specific person wants to see right now. Understanding how these surfaces differ stops you from wasting energy on tactics that no longer move the needle.",
      "Across discovery surfaces like Reels and Explore, Instagram has repeatedly confirmed three core signals: average watch time relative to video length, likes per reach, and sends per reach. A DM share tells the platform that your post was valuable, funny, or insightful enough to attach a user's personal reputation to it. Shares consistently outperform passive likes when unlocking wider distribution.",
      "Originality also carries major weight. Instagram actively elevates original creators and reduces distribution for watermarked reposts or aggregator accounts recycling viral clips. Creating distinctive content anchored in your own perspective protects your account as recommendation models get smarter.",
    ],
    table: {
      headers: ["Instagram Surface", "Primary Ranking Signals", "Core Strategic Role"],
      rows: [
        [
          "Reels",
          "Watch time, replays, DM sends per reach, likes per reach, originality",
          "Reaching brand new audiences who do not follow you yet",
        ],
        [
          "Feed & Carousels",
          "Saves, swipe completion, comments, relationship history",
          "Deepening trust, teaching frameworks, and earning saves",
        ],
        [
          "Stories",
          "Taps forward vs exits, replies, sticker interactions, viewing frequency",
          "Nurturing warm followers and driving direct inquiries or sales",
        ],
        [
          "Search & Explore",
          "Bio keywords, caption text, spoken audio context, visual recognition",
          "Capturing active search intent from people looking for your niche",
        ],
      ],
    },
  },
  {
    id: "why-fake-followers-fail",
    title: "Why cheap fake followers silently wreck your reach",
    body: [
      "Every week, creators and business owners ask why their reach collapsed shortly after purchasing thousands of cheap followers. The reason comes down to basic sampling math. Whenever you publish a new post, Instagram tests it with a small sample of your existing followers and similar users first. Fake accounts never watch, save, comment, or share.",
      "When that initial test group ignores your post, Instagram concludes the content is uninteresting and cuts distribution immediately. Worse still, fake accounts pollute the behavioral data Instagram uses to find lookalike audiences for you. You end up paying money to blind the exact system designed to bring you customers.",
      "There is also direct account risk. Automated bursts of artificial activity trigger platform integrity systems, leading to reduced Explore eligibility, stripped fake follower counts during routine purges, or outright account restrictions. Genuine followers who care about your topic are the only metric that builds business revenue.",
    ],
  },
  {
    id: "profile-architecture",
    title: "Step 1: Engineer your profile like a conversion landing page",
    body: [
      "Getting someone to view your Reel is only half the job. When a viewer taps your handle, you have roughly three seconds to convince them to follow. Every piece of real estate at the top of your profile needs to communicate who you serve, why you are credible, and what to do next.",
    ],
    bullets: [
      "Profile photo: use a high contrast headshot or clean brand mark that remains unmistakable at tiny thumbnail sizes inside comment threads.",
      "Searchable Name field: pair your brand name with your primary search keyword, such as Maya | Skincare Specialist London, because Instagram Search indexes the Name field heavily.",
      "Clean handle: keep your username memorable, easy to spell aloud, and consistent across your website and other channels.",
      "Focused bio: state clearly who you help, the outcome you deliver, one proof point, and a single direct call to action without cluttering it with irrelevant hashtags.",
      "Strategic bio link: direct visitors to a fast, tailored landing page or organized link menu aligned with your active offer.",
      "Curated Story Highlights: pin three to five intentional Highlights such as Start Here, Client Results, Pricing, and FAQ so visitors inspect social proof immediately.",
      "Professional account setup: enable a Business or Creator profile to unlock full Insights, native scheduling, category labels, and direct WhatsApp or email contact buttons.",
    ],
  },
  {
    id: "niche-positioning",
    title: "Step 2: Define a niche sharp enough to own",
    body: [
      "Broad accounts struggle because neither humans nor recommendation systems know who to send them to. Calling yourself a general business coach puts you against millions of voices. Focusing on bookkeeping systems for independent architects gives you an unmistakable angle, clearer content topics, and far higher conversion rates.",
      "A tight niche speeds up account categorization. When your captions, visuals, comments, and viewer interactions consistently revolve around one domain, Instagram rapidly identifies the exact cluster of users who enjoy your content. You can always widen your scope later after establishing strong authority in your core category.",
      "Audit ten thriving accounts in your space before filming anything. Study which visual hooks stop your scroll, which questions show up repeatedly in their comment sections, and which formats earn the highest share and save counts. Use those insights as market validation, then bring your own voice and real experience.",
    ],
  },
  {
    id: "content-system",
    title: "Step 3: Build a repeatable content engine instead of posting randomly",
    body: [
      "Consistent accounts grow because they rely on systems rather than daily inspiration. Select three to four core content pillars rooted in what your ideal audience actively worries about, searches for, or wants to achieve. A specialty coffee roaster might rotate between brewing tutorials, origin stories, equipment troubleshooting, and customer spotlights.",
      "Follow a balanced value ratio where roughly four out of every five posts educate, solve a specific problem, challenge a common myth, or entertain, while the remaining share makes clear commercial offers. Accounts that pitch constantly train followers to scroll past automatically.",
      "Protect sustainability above intensity. Four thoughtful posts every week for an entire year crush an exhausting burst of daily posting that ends in burnout after three weeks. Batch outline scripts on one day, film in focused blocks, and schedule ahead so quality stays high.",
    ],
    table: {
      headers: ["Content Format", "Recommended Mix", "Primary Purpose", "Main Metric to Track"],
      rows: [
        [
          "Short Reels (15 to 45 seconds)",
          "50% to 60%",
          "Discovery and reaching new audiences",
          "Average watch time and DM sends per reach",
        ],
        [
          "Educational Carousels",
          "25% to 35%",
          "Depth, authority, and bookmarkable value",
          "Saves per reach and swipe completion",
        ],
        [
          "Authority Single Posts or Proof",
          "10% to 15%",
          "Brand positioning, milestones, and offers",
          "Profile visits and link clicks",
        ],
        [
          "Daily Stories",
          "Daily cadence",
          "Trust building, dialogue, and direct sales",
          "Direct replies, sticker taps, and link clicks",
        ],
      ],
    },
  },
  {
    id: "reels-and-carousels",
    title: "Step 4: Pair Reels for discovery with carousels for authority",
    body: [
      "Reels remain the most reliable engine for putting your account in front of people who have never heard of you. Success starts in the opening two seconds. Skip slow logo reveals, throat clearing, or polite greetings. Open immediately with visual motion, a clear on screen headline, a counterintuitive claim, or the finished result before explaining how you got there.",
      "Tighten your pacing ruthlessly. Cut empty pauses, switch camera angles or show supporting visuals every few seconds, and add clean captions because a huge share of viewers watch with sound muted. Focus each short video on one single takeaway rather than cramming five unrelated lessons into ninety seconds.",
      "Balance Reels with crisp, structured carousels. Carousels frequently appear twice in a follower's feed if they scroll past the first slide without engaging, giving you a second chance to capture attention with slide two. Use slide one as a bold promise, deliver concrete steps across the middle slides, and close with a prompt to save or send the guide to a teammate.",
    ],
    callout: {
      label: "Smart workflow",
      text: "Turn every proven idea into multiple assets. A high performing carousel can be filmed as a concise Reel, broken into a three frame Story poll sequence, and expanded into an article on your website.",
    },
  },
  {
    id: "instagram-seo",
    title: "Step 5: Modern Instagram Search SEO, captions, and hashtags",
    body: [
      "Instagram operates like a visual search engine, especially for local services, restaurants, fitness, travel, fashion, and tutorials. People type natural phrases straight into the search bar rather than browsing broad hashtag feeds. Treat every post like an indexed mini page.",
      "Weave your primary keyword naturally into your opening caption line, say the topic aloud during your Reel so automated speech transcription captures it, and place matching text clearly on your opening visual frame. Write genuine, readable captions that reinforce context rather than stuffing lists of disconnected keywords.",
      "Keep hashtags focused and disciplined. Three to five accurate, topic specific hashtags outperform blocks of thirty generic tags. Pair two narrow niche tags with two medium sized community tags, and vary them according to each specific post. Finally, write descriptive manual alt text under Advanced Settings on image posts to help Instagram classify your visuals accurately.",
    ],
  },
  {
    id: "stories-and-conversion",
    title: "Step 6: Stories, Broadcast Channels, and DM funnels that convert",
    body: [
      "Feed posts attract strangers, while Stories build familiarity and close sales. Show the real people, process, client wins, and daily decisions behind your brand. Polished perfection rarely builds trust as fast as clear competence and authentic behind the scenes proof.",
      "Use interactive stickers intentionally to spark conversation signals. Simple two option polls lower the effort required to engage, question boxes reveal exact objections you can turn into future posts, and countdown stickers create anticipation around launches. When followers answer a poll or reply to a Story, answer personally in DMs to turn passive viewers into real prospects.",
      "For established communities, Broadcast Channels and Close Friends lists create a direct space for VIP offers, early access, and unpolished updates without competing against the main feed.",
    ],
  },
  {
    id: "community-and-collabs",
    title: "Step 7: Engagement loops, Collab posts, and smart testing",
    body: [
      "Early momentum right after publishing tells Instagram your post deserves wider testing. Spend fifteen minutes before and after posting replying promptly to comments with thoughtful follow up questions that keep threads alive. Pin insightful comments to guide the discussion.",
      "Spend fifteen minutes daily leaving genuinely helpful comments on complementary accounts in your space. Skip generic emojis or spammy self promotion. Smart observations on larger industry pages earn profile clicks from the exact audience you want to attract.",
      "Use Instagram Collab posts regularly. When you co author a Reel or carousel with a complementary creator, local partner, or satisfied client, the post publishes to both grids simultaneously and pools engagement from both audiences. Also take advantage of Trial Reels whenever available to test fresh hooks and angles safely with new viewers before promoting winners to your main grid.",
    ],
  },
  {
    id: "analytics-iteration",
    title: "Step 8: Read Instagram Insights like a growth strategist",
    body: [
      "Stop guessing what works and review your Professional Dashboard every week. Look past vanity likes and audit four metrics that actually drive growth: average watch time compared to total video length, DM sends per 1,000 views, saves per reach, and profile visit to follow conversion rate.",
      "Each metric pinpoints a distinct fix. If views stop early and retention drops at second three, strengthen your opening hook. If people watch to the end and visit your profile without following, sharpen your bio and Highlights. If posts get strong saves and shares, double down on that exact topic and format immediately.",
    ],
  },
  {
    id: "authentic-growth-and-timeline",
    title: "Realistic growth timelines and choosing authentic acceleration",
    body: [
      "Organic growth compounds like interest. A brand new account executing a clean profile, tight niche, and steady Reels cadence typically reaches 1,000 engaged, relevant followers within 3 to 6 months. Reaching 10,000 authentic followers organically usually takes 9 to 18 months of disciplined iteration, though a clear niche with high shareability can accelerate that significantly.",
      "If you want structured support to move faster without risking your account, combine an organic content engine with carefully paced authentic follower growth. Watch out for any vendor promising instant overnight spikes without matching profile visits or engagement. Gradual, believable growth backed by real content protects both your reputation and your reach.",
    ],
  },
  {
    id: "our-pricing",
    title: "BulkReviewer Instagram growth services and transparent pricing",
    body: [
      "We build guided organic growth systems and tailored authentic growth packages designed to protect your account health and attract real audiences. Every package below uses clear upfront pricing.",
    ],
    table: {
      headers: ["Service Package", "Investment", "Timeline", "What Is Included"],
      rows: [
        [
          "Organic Growth (Up to 5K Followers)",
          "$100 flat fee",
          "30 days",
          "Profile SEO overhaul, content pillars, 30 day posting plan, caption, hook, and hashtag templates, engagement workflow, and weekly reports",
        ],
        [
          "Organic Growth (Up to 10K Followers)",
          "$200 flat fee",
          "60 days",
          "Everything in the 5K plan plus deep competitor and keyword research, 60 day calendar, collaboration outreach roadmap, and reviews every two weeks",
        ],
        [
          "Content Engine Setup",
          "$150 flat fee",
          "5 to 7 days",
          "Brand voice framework, core pillars, 30 ready to use captions, curated keyword and hashtag bank, schedule, and DM reply templates",
        ],
        [
          "Authentic Follower Packages",
          "Custom quote",
          "Paced delivery",
          "Gradual, natural paced authentic follower growth tailored to your niche and account size",
        ],
        [
          "Managed Organic Growth",
          "Custom retainer",
          "Ongoing monthly",
          "Fully managed strategy, optimization, and multi account support for brands seeking consistent expansion",
        ],
      ],
    },
  },
];

const FAQS = [
  {
    q: "How many Instagram followers do you actually need to generate revenue?",
    a: "Far fewer than most people assume. An account with 2,500 to 5,000 targeted followers in a clear niche regularly earns more than an unfocused page with 100,000 passive followers. Audience relevance, trust, and Story engagement drive sales far more than raw follower count.",
  },
  {
    q: "Are bought Instagram followers safe for a business account?",
    a: "Cheap bulk fake followers are dangerous for your business. They crush engagement rates, corrupt audience recommendations, damage brand credibility, and risk account restrictions. Authentic, gradually paced growth paired with strong organic content is the only safe path.",
  },
  {
    q: "How often should you post on Instagram for consistent growth?",
    a: "Aim for four to five high quality feed posts or Reels per week alongside daily Stories, keeping Reels around half to two thirds of your main grid mix. Consistency over months always outperforms unsustainable bursts.",
  },
  {
    q: "Do hashtags still matter on Instagram?",
    a: "Hashtags play a smaller supporting role than they used to, while natural keywords in your bio, captions, on screen text, and spoken audio matter much more. Using three to five specific, relevant hashtags per post still helps categorize content cleanly.",
  },
  {
    q: "How much do Instagram growth services cost?",
    a: "Our complete 30 day Organic Growth system starts at $100, our 60 day expanded plan is $200, and our standalone Content Engine Setup is $150. Authentic follower packages and ongoing monthly management are quoted based on your account goals.",
  },
  {
    q: "How quickly can an account start seeing organic momentum?",
    a: "Most accounts see noticeable gains in reach, saves, and profile visits within 2 to 4 weeks after optimizing their profile and hooks. Sustained non follower distribution and steady daily follows usually compound strongly between months two and four.",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Instagram Organic Growth Guide: Real Followers, Reels & Search SEO",
  description:
    "A deeply researched, future proof Instagram growth playbook covering ranking signals, profile conversion, Reels retention, Instagram Search SEO, Stories funnels, analytics, avoiding fake followers, and transparent pricing.",
  datePublished: "2026-12-30",
  dateModified: "2026-12-30",
  author: { "@type": "Organization", name: "BulkReviewer" },
  publisher: { "@type": "Organization", name: "BulkReviewer" },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "/guides/instagram-organic-growth",
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "/" },
    { "@type": "ListItem", position: 2, name: "Guides", item: "/guides" },
    {
      "@type": "ListItem",
      position: 3,
      name: "Instagram Organic Growth Guide",
      item: "/guides/instagram-organic-growth",
    },
  ],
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

export default function InstagramGrowthGuidePage() {
  return (
    <div className="container-x py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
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
          <span className="font-semibold text-slate-800">Instagram Growth</span>
        </nav>

        <header className="mt-8">
          <span className="badge badge-blue">Instagram Growth Playbook</span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            How to Grow Instagram Followers Organically Without Fake Accounts
          </h1>
          <p className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <Clock3 className="h-4 w-4" /> 18 min read
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Instagram className="h-4 w-4" /> Updated December 2026
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-4 w-4" /> Social Media Strategy
            </span>
          </p>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Sustainable Instagram growth comes from repeatable systems rather than hoping a random video goes viral.
            When you combine a high converting profile, sharp niche positioning, Reels engineered for retention and DM
            shares, clear Instagram Search SEO, and daily Stories that build trust, real followers compound week after
            week. Here is the complete playbook, what quietly destroys reach, and what professional growth costs.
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
                key={`ig-takeaway-${idx}`}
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
              <li key={`ig-toc-${section.id}`}>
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
                <div className="mt-6 rounded-2xl border border-pink-100 bg-pink-50/70 p-5">
                  <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-pink-700">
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

        <div className="mt-14 rounded-3xl border border-pink-100 bg-pink-50 p-8">
          <h2 className="font-display text-2xl font-bold text-slate-950">
            Want a custom growth roadmap for your Instagram?
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Choose from a $100 complete 30 day organic growth system, a $150 Content Engine Setup, or tailored authentic
            follower growth paced cleanly for your niche. Send your handle on WhatsApp or Telegram for a free profile
            review with zero obligation.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href="/services" className="btn-primary">
              View social growth services <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="https://wa.me/447424129299?text=Hi%2C%20I%20read%20your%20Instagram%20growth%20guide%20and%20want%20a%20free%20profile%20audit."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp us
            </a>
            <a
              href="https://t.me/447424129299?text=Hi%2C%20I%20read%20your%20Instagram%20growth%20guide%20and%20want%20a%20free%20profile%20audit."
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
