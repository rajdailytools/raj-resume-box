interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

export function BrandLogo({ compact = false, className = '' }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="w-8 h-8 shrink-0"
      >
        <rect width="64" height="64" rx="14" className="fill-[#172554] dark:fill-[#6D4AFF]" />
        <path
          d="M18 14C18 12.3431 19.3431 11 21 11H38L49 22V50C49 51.6569 47.6569 53 46 53H21C19.3431 53 18 51.6569 18 50V14Z"
          fill="#FFFFFF"
        />
        <path d="M38 11L49 22H41C39.3431 22 38 20.6569 38 19V11Z" fill="#E5B84B" />
        <rect x="24" y="23" width="11" height="4" rx="2" fill="#6D4AFF" />
        <rect x="24" y="31" width="19" height="2.8" rx="1.4" fill="#172554" />
        <rect x="24" y="37" width="19" height="2.8" rx="1.4" fill="#64748B" />
        <rect x="24" y="43" width="13" height="2.8" rx="1.4" fill="#64748B" />
      </svg>
      {!compact && (
        <span className="text-lg font-extrabold tracking-tight text-[#172554] dark:text-[#F8FAFC]">
          Raj<span className="text-[#6D4AFF] dark:text-[#A78BFA]">Resume</span>Box
        </span>
      )}
    </span>
  );
}
