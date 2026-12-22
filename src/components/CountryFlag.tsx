interface CountryFlagProps {
  code: string;
  className?: string;
}

export function CountryFlag({ code, className = 'w-9 h-6 rounded-[5px]' }: CountryFlagProps) {
  const common = `shrink-0 overflow-hidden shadow-xs ring-1 ring-black/10 dark:ring-white/15 ${className}`;

  switch (code.toUpperCase()) {
    case 'IN':
      return (
        <svg viewBox="0 0 36 24" className={common} aria-hidden="true">
          <rect width="36" height="8" fill="#FF9933" />
          <rect y="8" width="36" height="8" fill="#FFFFFF" />
          <rect y="16" width="36" height="8" fill="#138808" />
          <circle cx="18" cy="12" r="2.7" fill="none" stroke="#000080" strokeWidth="0.9" />
          <circle cx="18" cy="12" r="0.65" fill="#000080" />
        </svg>
      );
    case 'US':
      return (
        <svg viewBox="0 0 36 24" className={common} aria-hidden="true">
          <rect width="36" height="24" fill="#B22234" />
          {[2, 6, 10, 14, 18, 22].map((y) => (
            <rect key={y} y={y} width="36" height="2" fill="#FFFFFF" />
          ))}
          <rect width="15" height="12" fill="#3C3B6E" />
          {[2.5, 5.5, 8.5, 11.5].map((x) =>
            [2.4, 6, 9.6].map((y) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="0.65" fill="#FFFFFF" />
            ))
          )}
        </svg>
      );
    case 'GB':
      return (
        <svg viewBox="0 0 36 24" className={common} aria-hidden="true">
          <rect width="36" height="24" fill="#012169" />
          <path d="M0 0L36 24M36 0L0 24" stroke="#FFFFFF" strokeWidth="4.6" />
          <path d="M0 0L36 24M36 0L0 24" stroke="#C8102E" strokeWidth="2.4" />
          <path d="M18 0V24M0 12H36" stroke="#FFFFFF" strokeWidth="6.4" />
          <path d="M18 0V24M0 12H36" stroke="#C8102E" strokeWidth="3.6" />
        </svg>
      );
    case 'CA':
      return (
        <svg viewBox="0 0 36 24" className={common} aria-hidden="true">
          <rect width="9" height="24" fill="#D80621" />
          <rect x="9" width="18" height="24" fill="#FFFFFF" />
          <rect x="27" width="9" height="24" fill="#D80621" />
          <path
            d="M18 5.2L19.4 9.1L21.7 8.4L20.5 11.7L22.6 12.6L21.6 14.3L18.5 14.1V18.4H17.5V14.1L14.4 14.3L13.4 12.6L15.5 11.7L14.3 8.4L16.6 9.1Z"
            fill="#D80621"
          />
        </svg>
      );
    case 'AU':
      return (
        <svg viewBox="0 0 36 24" className={common} aria-hidden="true">
          <rect width="36" height="24" fill="#00008B" />
          <rect width="16" height="11" fill="#012169" />
          <path d="M0 0L16 11M16 0L0 11" stroke="#FFFFFF" strokeWidth="2.2" />
          <path d="M0 0L16 11M16 0L0 11" stroke="#C8102E" strokeWidth="1.1" />
          <path d="M8 0V11M0 5.5H16" stroke="#FFFFFF" strokeWidth="3" />
          <path d="M8 0V11M0 5.5H16" stroke="#C8102E" strokeWidth="1.7" />
          <circle cx="8.5" cy="17.5" r="1.8" fill="#FFFFFF" />
          <circle cx="27" cy="6.5" r="1.1" fill="#FFFFFF" />
          <circle cx="23.5" cy="11.5" r="1.1" fill="#FFFFFF" />
          <circle cx="29.5" cy="12" r="1.1" fill="#FFFFFF" />
          <circle cx="26.5" cy="17.5" r="1.2" fill="#FFFFFF" />
        </svg>
      );
    case 'DE':
      return (
        <svg viewBox="0 0 36 24" className={common} aria-hidden="true">
          <rect width="36" height="8" fill="#111827" />
          <rect y="8" width="36" height="8" fill="#DD0000" />
          <rect y="16" width="36" height="8" fill="#FFCE00" />
        </svg>
      );
    case 'FR':
      return (
        <svg viewBox="0 0 36 24" className={common} aria-hidden="true">
          <rect width="12" height="24" fill="#0055A4" />
          <rect x="12" width="12" height="24" fill="#FFFFFF" />
          <rect x="24" width="12" height="24" fill="#EF4135" />
        </svg>
      );
    case 'AE':
      return (
        <svg viewBox="0 0 36 24" className={common} aria-hidden="true">
          <rect width="36" height="8" fill="#00732F" />
          <rect y="8" width="36" height="8" fill="#FFFFFF" />
          <rect y="16" width="36" height="8" fill="#111827" />
          <rect width="9.5" height="24" fill="#FF0000" />
        </svg>
      );
    case 'SG':
      return (
        <svg viewBox="0 0 36 24" className={common} aria-hidden="true">
          <rect width="36" height="12" fill="#EF3340" />
          <rect y="12" width="36" height="12" fill="#FFFFFF" />
          <circle cx="9.2" cy="6" r="3.6" fill="#FFFFFF" />
          <circle cx="10.4" cy="6" r="3.1" fill="#EF3340" />
          <circle cx="11.2" cy="4.4" r="0.55" fill="#FFFFFF" />
          <circle cx="13" cy="5.6" r="0.55" fill="#FFFFFF" />
          <circle cx="12.2" cy="7.5" r="0.55" fill="#FFFFFF" />
          <circle cx="10.3" cy="7.5" r="0.55" fill="#FFFFFF" />
          <circle cx="9.7" cy="5.6" r="0.55" fill="#FFFFFF" />
        </svg>
      );
    case 'JP':
      return (
        <svg viewBox="0 0 36 24" className={common} aria-hidden="true">
          <rect width="36" height="24" fill="#FFFFFF" />
          <circle cx="18" cy="12" r="6" fill="#BC002D" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 36 24" className={common} aria-hidden="true">
          <rect width="36" height="24" fill="#EDE9FE" />
        </svg>
      );
  }
}
