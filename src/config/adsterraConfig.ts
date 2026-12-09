export interface AdsterraUnitConfig {
  readonly name: string;
  readonly key: string;
  readonly format: 'iframe';
  readonly width: number;
  readonly height: number;
  readonly params: Record<string, string | number | boolean>;
  /**
   * Verified external Adsterra script URL.
   * Keep `null` and `active: false` until the official script URL is provided.
   */
  readonly scriptSrc: string | null;
  readonly active: boolean;
}

export const ADSTERRA_UNITS: Record<'banner300x250' | 'banner320x50', AdsterraUnitConfig> = {
  banner300x250: {
    name: '300x250_1',
    key: '8184eb3ff47c84269341b51218149e9a',
    format: 'iframe',
    height: 250,
    width: 300,
    params: {},
    scriptSrc: 'https://bauval.org/22/8184eb3ff47c84269341b51218149e9a',
    active: true,
  },
  banner320x50: {
    name: '320x50_1',
    key: '913b445ed3b4eb2cdacfc4176f4d4705',
    format: 'iframe',
    height: 50,
    width: 320,
    params: {},
    // PENDING: External script URL has not been provided yet.
    // Do not reuse the 300x250 URL or invent a URL.
    scriptSrc: null,
    active: false,
  },
};
