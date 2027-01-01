import { Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";

/**
 * Social proof grid. Data lives in src/data/testimonials.ts so real
 * customer quotes can replace the placeholders without touching layout.
 */
export function Testimonials({ limit }: { limit?: number }) {
  const items = limit ? TESTIMONIALS.slice(0, limit) : TESTIMONIALS;
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((t) => (
        <figure key={t.name} className="card flex flex-col p-6">
          <div className="flex items-center gap-1 text-amber-400">
            {[...Array(t.rating)].map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" />
            ))}
          </div>
          <blockquote className="mt-3 flex-1 text-sm leading-6 text-slate-600">“{t.quote}”</blockquote>
          <figcaption className="mt-5 border-t border-slate-100 pt-4">
            <p className="text-sm font-bold text-slate-950">{t.name}</p>
            <p className="text-xs text-slate-500">{t.business}</p>
            <p className="mt-1.5 inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-wide text-emerald-700">
              {t.result}
            </p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
