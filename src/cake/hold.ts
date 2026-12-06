/**
 * Hold-to-blow, for anyone without a working mic or who can't blow: press
 * and hold anywhere (or Space/Enter on the Hold button) and the wind rises
 * the longer you hold. A quick press still gives a short, real puff, so
 * tapping repeatedly also gets the candles out.
 */
export const HOLD_START = 0.25;
export const HOLD_RAMP_S = 1.5;
export const MIN_PUFF_S = 0.5;
export const MIN_PUFF_WIND = 0.6;

export class HoldWind {
  private downAt: number | null = null;
  private puffUntil = 0;
  private puffWind = 0;

  get held(): boolean {
    return this.downAt !== null;
  }

  down(now: number): void {
    if (this.downAt === null) this.downAt = now;
  }

  up(now: number): void {
    if (this.downAt === null) return;
    const heldFor = (now - this.downAt) / 1000;
    if (heldFor < MIN_PUFF_S) {
      this.puffUntil = this.downAt + MIN_PUFF_S * 1000;
      this.puffWind = Math.max(MIN_PUFF_WIND, this.rampAt(heldFor));
    }
    this.downAt = null;
  }

  cancel(): void {
    this.downAt = null;
    this.puffUntil = 0;
  }

  private rampAt(s: number): number {
    return HOLD_START + (1 - HOLD_START) * Math.min(1, s / HOLD_RAMP_S);
  }

  value(now: number): number {
    if (this.downAt !== null) return Math.max(this.rampAt((now - this.downAt) / 1000), now < this.puffUntil ? this.puffWind : 0);
    return now < this.puffUntil ? this.puffWind : 0;
  }
}
