export default function ResourcesPage() {
  return (
    <div className="container-x py-16">
      <div className="max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Resources</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-slate-950 sm:text-5xl">Guides for SEO, reviews, app QA, and software delivery.</h1>
        <div className="mt-10 grid gap-4">
          {["How to build a compliant Google review funnel", "Technical SEO checklist for service businesses", "Android release QA basics", "POS software requirements template"].map((item: any) => (
            <div key={item} className="card p-5 text-slate-700">{item}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
