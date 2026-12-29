interface ZodiacLogoProps {
  signId: string;
  className?: string;
}

/**
 * Clean, bespoke minimalist line-art SVG emblems for all 12 zodiac signs.
 * Drawn on a uniform 32x32 viewBox with consistent stroke weight for refined visual craft.
 */
export function ZodiacLogo({ signId, className = 'h-7 w-7' }: ZodiacLogoProps) {
  const strokeProps = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.9,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  switch (signId) {
    case 'aries':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path {...strokeProps} d="M16 26V13" />
          <path {...strokeProps} d="M16 13c0-4.2-2.6-7-5.6-7C7.6 6 5.5 8 5.5 10.6c0 1.4.6 2.6 1.6 3.4" />
          <path {...strokeProps} d="M16 13c0-4.2 2.6-7 5.6-7 2.8 0 4.9 2 4.9 4.6 0 1.4-.6 2.6-1.6 3.4" />
        </svg>
      );
    case 'taurus':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle {...strokeProps} cx="16" cy="19.5" r="6.5" />
          <path {...strokeProps} d="M8.5 6.5c1.4 3.8 4.2 6.5 7.5 6.5s6.1-2.7 7.5-6.5" />
        </svg>
      );
    case 'gemini':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path {...strokeProps} d="M7.5 7.5c5.2 2.1 11.8 2.1 17 0" />
          <path {...strokeProps} d="M7.5 24.5c5.2-2.1 11.8-2.1 17 0" />
          <path {...strokeProps} d="M12.5 9v14M19.5 9v14" />
        </svg>
      );
    case 'cancer':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle {...strokeProps} cx="10.5" cy="12" r="3.5" />
          <path {...strokeProps} d="M11 8.5c5.5-.6 11 .8 15 5" />
          <circle {...strokeProps} cx="21.5" cy="20" r="3.5" />
          <path {...strokeProps} d="M21 23.5c-5.5.6-11-.8-15-5" />
        </svg>
      );
    case 'leo':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle {...strokeProps} cx="10.5" cy="21" r="3.8" />
          <path {...strokeProps} d="M13.5 18.8C13 11.5 15.2 7 19.3 7c3.1 0 5 2.4 5 5.4 0 4.5-3.4 7.8-2.8 11 .4 2 1.8 2.6 3.5 1.9" />
        </svg>
      );
    case 'virgo':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path {...strokeProps} d="M7 9v12M7 12c0-2.2 1.5-3.5 3.3-3.5S13.5 9.8 13.5 12v9M13.5 12c0-2.2 1.5-3.5 3.3-3.5S20 9.8 20 12v10c0 2.8 1.5 4.2 3.8 4.2" />
          <path {...strokeProps} d="M20 13.5c2.2-1.8 5.2-1 5.2 1.8 0 3.2-3.4 6.2-7.8 9" />
        </svg>
      );
    case 'libra':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path {...strokeProps} d="M6 23.5h20" />
          <path {...strokeProps} d="M6 18.5h5.2a5.2 5.2 0 1 1 9.6 0H26" />
        </svg>
      );
    case 'scorpio':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path {...strokeProps} d="M6.5 9v12M6.5 12c0-2.2 1.5-3.5 3.2-3.5S13 9.8 13 12v9M13 12c0-2.2 1.5-3.5 3.2-3.5s3.3 1.3 3.3 3.5v8.5c0 2.2 1.4 3.5 3.5 3.5h2.5" />
          <path {...strokeProps} d="M22.8 21.2l3 2.8-3 2.8" />
        </svg>
      );
    case 'sagittarius':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path {...strokeProps} d="M8 24L24 8" />
          <path {...strokeProps} d="M16.5 8H24v7.5" />
          <path {...strokeProps} d="M10.5 14.5l7 7" />
        </svg>
      );
    case 'capricorn':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path {...strokeProps} d="M6.5 10l4.5 12 4.5-12c1-2.4 3.5-2.5 4.2.2L22 22" />
          <circle {...strokeProps} cx="23.2" cy="19.5" r="3.4" />
          <path {...strokeProps} d="M25.5 22.2c-1 2.6-3.2 4-6 4" />
        </svg>
      );
    case 'aquarius':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path {...strokeProps} d="M5.5 13l3.5-3.5 3.5 3.5 3.5-3.5 3.5 3.5 3.5-3.5 3.5 3.5" />
          <path {...strokeProps} d="M5.5 21.5l3.5-3.5 3.5 3.5 3.5-3.5 3.5 3.5 3.5-3.5 3.5 3.5" />
        </svg>
      );
    case 'pisces':
    default:
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path {...strokeProps} d="M9.5 7c3.6 3.5 3.6 14.5 0 18" />
          <path {...strokeProps} d="M22.5 7c-3.6 3.5-3.6 14.5 0 18" />
          <path {...strokeProps} d="M6.5 16h19" />
        </svg>
      );
  }
}
