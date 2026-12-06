/**
 * The cake's candle meter, shared by the scene and by the offline scorer so
 * "a false breath long enough to put out a candle" means exactly what the
 * cake does with it.
 *
 * Wind fills a meter on each candle; the candle nearest the bottom of the
 * screen fills at full rate. When wind stops the meter drains, so a weak
 * breath that stops lets the flame recover.
 */

/** Resistance of the easiest candle the cake can deal, in wind-seconds. */
export const MIN_RESISTANCE = 0.25;
/** Typical candle resistance before per-candle randomness. */
export const BASE_RESISTANCE = 0.32;
/** Spread of per-candle resistance, as a fraction of BASE_RESISTANCE. */
export const RESISTANCE_JITTER = 0.2;
/** How fast the meter drains when the wind drops, per second. */
export const DRAIN_PER_S = 0.35;
/** Wind below this doesn't fill the meter (flames bend but hold). */
export const FILL_FLOOR = 0.06;

/** Advance one meter by dt seconds at wind w with a reach weight (0..1). */
export function stepMeter(meter: number, wind: number, reach: number, dt: number): number {
  const w = wind * reach;
  if (w > FILL_FLOOR) return meter + w * dt;
  return Math.max(0, meter - DRAIN_PER_S * dt);
}
