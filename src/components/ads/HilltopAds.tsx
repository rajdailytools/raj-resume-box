import { useEffect } from 'react';

interface HilltopScriptElement extends HTMLScriptElement {
  settings?: Record<string, unknown>;
}

const HILLTOP_SCRIPT_SRC =
  '\/\/puzzled-society.com\/bkX.VUsCddGUlb0KYiW\/cc\/-evmc9\/uCZBUeldkBPGTocf3eMxzqEdz\/MezRcuthNPzqcszKMPTXMi0UMPQ_';

const HILLTOP_SRC_MATCH =
  'puzzled-society.com/bkX.VUsCddGUlb0KYiW/cc/-evmc9/uCZBUeldkBPGTocf3eMxzqEdz/MezRcuthNPzqcszKMPTXMi0UMPQ_';

let hilltopInitialized = false;

function initHilltopAds(hihopko: Record<string, unknown> = {}): void {
  if (typeof document === 'undefined' || hilltopInitialized) return;

  const d = document;
  const alreadyLoaded =
    Boolean(d.querySelector('script[data-ad-network="hilltopads"]')) ||
    Array.from(d.scripts).some((script) => script.src.includes(HILLTOP_SRC_MATCH));

  if (alreadyLoaded) {
    hilltopInitialized = true;
    return;
  }

  hilltopInitialized = true;

  const s = d.createElement('script') as HilltopScriptElement;
  const l = d.currentScript || d.scripts[d.scripts.length - 1];

  s.dataset.adNetwork = 'hilltopads';
  s.settings = hihopko || {};
  s.src = HILLTOP_SCRIPT_SRC;
  s.async = true;
  s.referrerPolicy = 'no-referrer-when-downgrade';
  s.onerror = () => {
    // Preserve all application features silently if blocked by an ad blocker
  };

  if (l && l.parentNode) {
    l.parentNode.insertBefore(s, l);
  } else {
    const fallbackTarget = d.body || d.documentElement;
    fallbackTarget?.appendChild(s);
  }
}

/**
 * Safely initializes the verified HilltopAds script once after DOM readiness,
 * preventing duplicate loading across React Router SPA route transitions.
 */
export function HilltopAds() {
  useEffect(() => {
    const run = () => initHilltopAds({});

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', run, { once: true });
      return () => {
        document.removeEventListener('DOMContentLoaded', run);
      };
    }

    run();
    return undefined;
  }, []);

  return null;
}
