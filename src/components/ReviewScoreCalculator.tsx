"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Info, Star, TrendingUp } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

const PLATFORMS = [
  { id: "google", name: "Google", method: "simple" as const, delivery: "Steady weekly", note: "Displayed ratings round to the nearest tenth." },
  { id: "trustpilot", name: "Trustpilot", method: "bayesian" as const, delivery: "Steady weekly", note: "Bayesian average with 7 phantom reviews at 3.5 stars." },
  { id: "yelp", name: "Yelp", method: "simple" as const, delivery: "Steady weekly", note: "Yelp filters reviews algorithmically, so not every review counts toward your score." },
  { id: "g2", name: "G2", method: "simple" as const, delivery: "Steady weekly", note: "Simple star average across reviews." },
  { id: "google-play", name: "Google Play", method: "simple" as const, delivery: "Custom pace", note: "Custom scope for app review growth. Contact us for a quote." },
];

function reviewsNeeded(method: "simple" | "bayesian", n: number, r: number, t: number) {
  if (t >= 5) return Infinity;
  if (r >= t) return 0;
  // Simple average: x = n * (T - R) / (5 - T)
  // Bayesian (Trustpilot): TS = (nR + 24.5) / (n + 7), solve for x new 5-star reviews
  const x =
    method === "bayesian"
      ? (t * (n + 7) - n * r - 24.5) / (5 - t)
      : (n * (t - r)) / (5 - t);
  return Math.max(0, Math.ceil(x));
}

export function ReviewScoreCalculator() {
  const [platformId, setPlatformId] = useState("google");
  const [rating, setRating] = useState(3.5);
  const [reviews, setReviews] = useState(10);
  const [target, setTarget] = useState(4.5);

  const platform = PLATFORMS.find((p) => p.id === platformId) ?? PLATFORMS[0];

  const result = useMemo(() => {
    const needed = reviewsNeeded(platform.method, reviews, rating, target);
    const progress = Math.min(100, Math.round((rating / target) * 100));
    return { needed, progress };
  }, [platform, rating, reviews, target]);

  const neededText = Number.isFinite(result.needed) ? String(result.needed) : "a high volume";
  const whatsappMessage = [
    "Hi, I used the BulkReviewer review calculator.",
    `Platform: ${platform.name}.`,
    `Current rating: ${rating.toFixed(1)}.`,
    `Current reviews: ${reviews}.`,
    `Target rating: ${target.toFixed(1)}.`,
    `Estimated 5 star reviews needed: ${neededText}.`,
    "Please send me a safe review growth plan.",
  ].join(" ");
  const whatsappUrl = `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "447424129299"}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="card overflow-hidden">
      {/* Platform tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-100 p-4">
        {PLATFORMS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPlatformId(p.id)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              platformId === p.id ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-blue-700"
            }`}
          >
            {p.name}
          </button>
        ))}
      </div>

      <div className="grid gap-8 p-6 lg:grid-cols-2">
        {/* Inputs */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between">
              <label className="label">Current rating</label>
              <span className="font-display text-xl font-bold text-slate-950">{rating.toFixed(1)} ★</span>
            </div>
            <input
              type="range"
              min={1}
              max={4.9}
              step={0.1}
              value={rating}
              onChange={(e) => setRating(parseFloat(e.target.value))}
              className="mt-2 w-full accent-blue-600"
            />
          </div>
          <div>
            <div className="flex items-center justify-between">
              <label className="label">Total reviews</label>
              <span className="font-display text-xl font-bold text-slate-950">{reviews}</span>
            </div>
            <input
              type="range"
              min={1}
              max={500}
              step={1}
              value={reviews}
              onChange={(e) => setReviews(parseInt(e.target.value, 10))}
              className="mt-2 w-full accent-blue-600"
            />
          </div>
          <div>
            <div className="flex items-center justify-between">
              <label className="label">Target rating</label>
              <span className="font-display text-xl font-bold text-slate-950">{target.toFixed(1)} ★</span>
            </div>
            <input
              type="range"
              min={3.5}
              max={4.9}
              step={0.1}
              value={target}
              onChange={(e) => setTarget(parseFloat(e.target.value))}
              className="mt-2 w-full accent-blue-600"
            />
          </div>
          <p className="flex items-start gap-2 rounded-xl bg-slate-50 p-3 text-xs leading-5 text-slate-500">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
            {platform.note} Estimates assume every new review is 5 stars.
          </p>
        </div>

        {/* Results */}
        <div className="flex flex-col justify-center rounded-2xl bg-slate-950 p-6 text-white">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-300">{platform.name} estimate</p>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-slate-400">5 star reviews needed</p>
              <p className="font-display text-4xl font-bold text-white">
                {Number.isFinite(result.needed) ? result.needed : "Max"}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Estimated investment</p>
              <p className="font-display text-4xl font-bold text-white">Custom quote</p>
              <p className="text-xs text-slate-400">Safe growth plan on WhatsApp</p>
            </div>
          </div>
          <div className="mt-6">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Current {rating.toFixed(1)}</span>
              <span>Target {target.toFixed(1)}</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-emerald-400" style={{ width: `${result.progress}%` }} />
            </div>
            <p className="mt-2 text-xs text-slate-400">{result.progress}% of the way to your goal</p>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-slate-300">
            <span className="inline-flex items-center gap-1.5"><Star className="h-4 w-4 text-amber-400" /> {platform.delivery}</span>
            <span className="inline-flex items-center gap-1.5"><TrendingUp className="h-4 w-4 text-emerald-400" /> Rating moves to {target.toFixed(1)}</span>
          </div>
          <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-sm font-semibold text-white">
              Want a free custom plan to reach {target.toFixed(1)} stars?
            </p>
            <p className="mt-1 text-xs leading-5 text-slate-300">
              Send your numbers to our team and we will reply with a safe review growth plan.
            </p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp mt-4 w-full"
          >
            <WhatsAppIcon className="h-4 w-4" /> Get a free plan on WhatsApp
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
