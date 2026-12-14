import { useEffect } from 'react';

interface MonetagZone {
  readonly name: string;
  readonly zone: string;
  readonly src: string;
}

const MONETAG_ZONES: readonly MonetagZone[] = [
  {
    name: 'in-page-push',
    zone: '12493847',
    src: 'https://nap5k.com/tag.min.js',
  },
  {
    name: 'vignette',
    zone: '12493850',
    src: 'https://n6wxm.com/vignette.min.js',
  },
];

const initializedZones = new Set<string>();

function loadMonetagZone({ zone, src }: MonetagZone): void {
  if (typeof document === 'undefined') return;
  if (initializedZones.has(zone)) return;

  const existing = document.querySelector<HTMLScriptElement>(
    `script[data-zone="${zone}"], script[src="${src}"]`
  );
  if (existing) {
    initializedZones.add(zone);
    return;
  }

  const target = [document.documentElement, document.body].filter(Boolean).pop();
  if (!target) return;

  initializedZones.add(zone);

  const script = document.createElement('script');
  script.async = true;
  script.dataset.zone = zone;
  script.src = src;
  script.onerror = () => {
    // Keep all application features working silently if an ad blocker blocks the script
  };

  target.appendChild(script);
}

/**
 * Safely initializes Monetag In-Page Push (12493847) and Vignette (12493850)
 * scripts once after the DOM is ready, preventing duplicate loading across SPA routes.
 */
export function MonetagAds() {
  useEffect(() => {
    const initAll = () => {
      for (const zoneConfig of MONETAG_ZONES) {
        loadMonetagZone(zoneConfig);
      }
    };

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initAll, { once: true });
      return () => {
        document.removeEventListener('DOMContentLoaded', initAll);
      };
    }

    initAll();
    return undefined;
  }, []);

  return null;
}
