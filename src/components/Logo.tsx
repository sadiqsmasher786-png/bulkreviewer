export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="bulkReviewerLogoBg" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2563eb" />
          <stop offset="1" stopColor="#4f46e5" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="10" fill="url(#bulkReviewerLogoBg)" />
      <rect width="40" height="40" rx="10" fill="white" opacity="0.08" />
      <rect x="10" y="21" width="5" height="9" rx="2.5" fill="#ffffff" opacity="0.72" />
      <rect x="17.5" y="15" width="5" height="15" rx="2.5" fill="#ffffff" opacity="0.88" />
      <rect x="25" y="9" width="5" height="21" rx="2.5" fill="#ffffff" />
      <path
        d="M26.6 4.8l1.7 1.7 3.1-3.1"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({ dark = false, className = "" }: { dark?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-9 w-9" />
      <span className="font-display text-lg font-bold tracking-tight">
        <span className={dark ? "text-white" : "text-slate-950"}>Bulk</span>
        <span className={dark ? "text-blue-400" : "text-blue-600"}>Reviewer</span>
      </span>
    </span>
  );
}
