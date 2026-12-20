export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="bulkReviewerLogoBg" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2563eb" />
          <stop offset="1" stopColor="#4f46e5" />
        </linearGradient>
        <linearGradient id="bulkReviewerLogoStar" x1="0" y1="0" x2="0" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="#dbeafe" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="10" fill="url(#bulkReviewerLogoBg)" />
      <rect width="40" height="40" rx="10" fill="white" opacity="0.08" />
      <path
        d="M20 8.5l3.1 6.7 7.3.8-5.4 5 1.4 7.2-6.4-3.6-6.4 3.6 1.4-7.2-5.4-5 7.3-.8z"
        fill="url(#bulkReviewerLogoStar)"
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
