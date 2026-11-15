"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="container-x py-24 text-center">
      <h1 className="font-display text-4xl font-bold text-slate-950">Something went wrong</h1>
      <p className="mt-4 text-slate-600">Please try again or contact support.</p>
      <button onClick={reset} className="btn-primary mt-8">Try again</button>
    </div>
  );
}
