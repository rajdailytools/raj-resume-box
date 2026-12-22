interface BrandLogoProps {
  compact?: boolean;
  inverted?: boolean;
  showTagline?: boolean;
  className?: string;
}

export function BrandLogo({
  compact = false,
  inverted = false,
  showTagline = false,
  className = '',
}: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2 sm:gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="40"
        height="40"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="w-8 h-8 sm:w-9 sm:h-9 shrink-0 drop-shadow-[0_6px_12px_rgba(109,40,217,0.28)]"
      >
        <defs>
          <linearGradient id="rrbDocGrad" x1="6" y1="8" x2="48" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="55%" stopColor="#6D28D9" />
            <stop offset="100%" stopColor="#4C1D95" />
          </linearGradient>
          <linearGradient id="rrbPencilGrad" x1="28" y1="42" x2="58" y2="12" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FB923C" />
            <stop offset="55%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
        </defs>
        <g transform="rotate(-12 28 32)">
          <rect x="8" y="8" width="38" height="48" rx="8" fill="url(#rrbDocGrad)" />
          <rect x="13" y="13" width="28" height="38" rx="5" fill="#FFFFFF" />
          <rect x="17" y="18" width="11" height="10" rx="2.5" fill="#EDE9FE" />
          <circle cx="22.5" cy="21.5" r="2.2" fill="#6D28D9" />
          <path d="M18.8 26.8C19.3 25 20.8 24.3 22.5 24.3C24.2 24.3 25.7 25 26.2 26.8" fill="#6D28D9" />
          <rect x="30" y="19" width="8" height="2.6" rx="1.3" fill="#6D28D9" />
          <rect x="30" y="24" width="6" height="2.2" rx="1.1" fill="#A78BFA" />
          <rect x="17" y="32" width="20" height="2.4" rx="1.2" fill="#6D28D9" opacity="0.82" />
          <rect x="17" y="37" width="18" height="2.4" rx="1.2" fill="#A78BFA" />
          <rect x="17" y="42" width="13" height="2.4" rx="1.2" fill="#CBD5E1" />
        </g>
        <g transform="rotate(38 45 31)">
          <rect x="41" y="13" width="8.5" height="28" rx="2.5" fill="url(#rrbPencilGrad)" />
          <rect x="41" y="13" width="8.5" height="5" rx="2" fill="#6D28D9" />
          <path d="M41 41H49.5L45.25 49L41 41Z" fill="#FDE68A" />
          <path d="M43.8 46.2H46.7L45.25 49L43.8 46.2Z" fill="#1E1B4B" />
        </g>
      </svg>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={`text-[18px] sm:text-[22px] font-extrabold tracking-tight ${
              inverted ? 'text-white' : 'text-[#1E1B4B] dark:text-white'
            }`}
          >
            Raj<span className={inverted ? 'text-[#A78BFA]' : 'text-[#6D28D9] dark:text-[#A78BFA]'}>Resume</span>
            <span className="text-[#F97316]">Box</span>
          </span>
          {showTagline && (
            <span
              className={`hidden sm:block mt-0.5 text-[9px] font-bold tracking-[0.11em] uppercase ${
                inverted ? 'text-violet-200/80' : 'text-[#1E1B4B]/70 dark:text-violet-200/75'
              }`}
            >
              Resume Builder &amp; Career Tools Platform
            </span>
          )}
        </span>
      )}
    </span>
  );
}
