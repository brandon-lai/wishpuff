/**
 * Two drawing tiers. The PRD's risk table asks for "lower particle counts and
 * simpler lighting on low-end devices"; the high tier is already one light
 * for the whole cake, so low trims resolution, glow and smoke.
 *
 *   ?q=low or ?q=high forces a tier (for testing and for /lab readings).
 */
export type Tier = 'high' | 'low';

export interface Quality {
  tier: Tier;
  dpr: number;
  antialias: boolean;
  glow: boolean;
  smoke: number;
  bump: boolean;
}

export function pickTier(): Tier {
  const forced = new URLSearchParams(location.search).get('q');
  if (forced === 'low' || forced === 'high') return forced;
  const nav = navigator as Navigator & { deviceMemory?: number };
  const cores = nav.hardwareConcurrency ?? 4;
  const mem = nav.deviceMemory ?? 4;
  if (cores <= 4 || mem <= 3) return 'low';
  return 'high';
}

export function qualityFor(tier: Tier): Quality {
  const dpr = window.devicePixelRatio || 1;
  return tier === 'high'
    ? { tier, dpr: Math.min(dpr, 2), antialias: true, glow: true, smoke: 700, bump: true }
    : { tier, dpr: Math.min(dpr, 1.25), antialias: false, glow: false, smoke: 220, bump: false };
}

/**
 * Watches frame times and steps down once if the high tier can't hold
 * about 40 fps for two seconds. Never steps back up mid-scene.
 */
export class FrameWatch {
  private times: number[] = [];
  private stepped = false;
  private readonly onSlow: () => void;
  constructor(onSlow: () => void) {
    this.onSlow = onSlow;
  }

  sample(ms: number): void {
    if (this.stepped) return;
    this.times.push(ms);
    if (this.times.length < 120) return;
    const s = [...this.times].sort((a, b) => a - b);
    const median = s[s.length >> 1];
    this.times = [];
    if (median > 25) {
      this.stepped = true;
      this.onSlow();
    }
  }
}
