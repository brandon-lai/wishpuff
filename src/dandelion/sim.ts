/**
 * The dandelion, without any drawing: where the seeds sit on the head, how
 * wind loosens them, and how a free seed drifts away. Pure TypeScript, so the
 * scene, the offline seed-count test (tools/corpus/seed-proxy.ts) and the
 * browser run share one rule set.
 *
 * Units: the seed head's radius (to the parachutes) is 1, centred at the
 * origin when still. +y is up the screen, +z points at the viewer. On a phone
 * the breath comes from the bottom of the screen, so the wind blows up and a
 * little away; on a laptop it blows into the screen.
 */
import { seeded } from '../cake/sim.ts';

/** Seeds on a full head. The low tier draws fewer, same rules. */
export const SEEDS_HIGH = 320;
export const SEEDS_LOW = 180;

/** Weakest attach strength on the head, in wind units (0..1). Wind below this only sways. */
export const ATTACH_MIN = 0.16;
/** Spread of attach strength above the minimum. */
export const ATTACH_SPREAD = 0.62;
/** Shapes the spread: >1 makes most seeds hold firm and a few loose. */
export const ATTACH_SKEW = 1.35;
/** How much less a seed facing the breath needs (outer, exposed seeds go first). */
export const EXPOSED_BONUS = 0.45;
/** Wind-seconds of pull above a seed's strength before it lets go. */
export const TUG = 0.035;
/** How fast stored tug fades when the pull drops. */
export const TUG_DRAIN = 0.4;
/** As the head empties, the seeds behind are exposed to the breath. */
export const EMPTYING_EXPOSURE = 0.7;
/** Below this share of seeds left, the head counts as bare. */
export const BARE_SHARE = 0.03;

export type Device = 'phone' | 'laptop';

export interface Bounds {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  /** Seeds further than this from the viewer count as gone (laptop wind). */
  minZ: number;
}

export interface Vec {
  x: number;
  y: number;
  z: number;
}
const V = (x = 0, y = 0, z = 0): Vec => ({ x, y, z });

function norm(v: Vec): Vec {
  const l = Math.hypot(v.x, v.y, v.z) || 1;
  return V(v.x / l, v.y / l, v.z / l);
}

/** Direction the air moves, by device. */
export function windDir(device: Device): Vec {
  return device === 'phone' ? norm(V(0, 1, -0.35)) : norm(V(0, 0.22, -1));
}

function hash(i: number, j: number, k: number): number {
  let h = Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(k, 2147483647);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 2147483648 - 1;
}
function smooth(t: number): number {
  return t * t * (3 - 2 * t);
}
/** A cheap smooth 3D value noise in -1..1, for turbulence and sway. */
export function noise3(x: number, y: number, z: number): number {
  const i = Math.floor(x);
  const j = Math.floor(y);
  const k = Math.floor(z);
  const fx = smooth(x - i);
  const fy = smooth(y - j);
  const fz = smooth(z - k);
  const l = (a: number, b: number, t: number) => a + (b - a) * t;
  return l(
    l(l(hash(i, j, k), hash(i + 1, j, k), fx), l(hash(i, j + 1, k), hash(i + 1, j + 1, k), fx), fy),
    l(l(hash(i, j, k + 1), hash(i + 1, j, k + 1), fx), l(hash(i, j + 1, k + 1), hash(i + 1, j + 1, k + 1), fx), fy),
    fz,
  );
}

export type SeedState = 'on' | 'free' | 'gone';

export interface Seed {
  /** Unit direction from the head's centre, at rest. */
  dir: Vec;
  attach: number;
  tug: number;
  state: SeedState;
  /** World position and velocity while free. */
  p: Vec;
  v: Vec;
  /** Spin of the parachute while free, and a per-seed phase for gusts and flutter. */
  spin: number;
  phase: number;
  /** Sim time it let go, or -1. */
  freedAt: number;
  /** 0..1 how close the pull is to the seed's strength (a tremble before it goes). */
  strain: number;
}

export class DandelionSim {
  seeds: Seed[] = [];
  t = 0;
  /** The stem's lean in radians: sideways (about z) and toward or away (about x). */
  swayX = 0;
  swayZ = 0;
  private swayVX = 0;
  private swayVZ = 0;
  readonly stemLen = 3.2;
  readonly root: Vec;
  readonly dir: Vec;
  attached = 0;
  free = 0;
  released = 0;
  private readonly rnd: () => number;
  readonly count: number;
  readonly device: Device;
  bounds: Bounds;

  constructor(count = SEEDS_HIGH, device: Device = 'phone', bounds: Bounds = { minX: -3, maxX: 3, minY: -4, maxY: 4, minZ: -14 }, seed = 7) {
    this.count = count;
    this.device = device;
    this.bounds = bounds;
    this.rnd = seeded(seed);
    this.root = V(0, -this.stemLen, 0);
    this.dir = windDir(device);
    this.grow();
  }

  /** A fresh full head. */
  grow(): void {
    const n = this.count;
    const rnd = this.rnd;
    this.seeds = [];
    // A Fibonacci sphere, leaving out the cap where the stem joins.
    const golden = Math.PI * (3 - Math.sqrt(5));
    const capCos = -0.78;
    for (let i = 0; i < n; i++) {
      const y = 1 - ((i + 0.5) / n) * (1 - capCos);
      const r = Math.sqrt(1 - y * y);
      const a = i * golden;
      const d = norm(V(Math.cos(a) * r + (rnd() - 0.5) * 0.04, y + (rnd() - 0.5) * 0.04, Math.sin(a) * r + (rnd() - 0.5) * 0.04));
      this.seeds.push({
        dir: d,
        attach: ATTACH_MIN + ATTACH_SPREAD * Math.pow(rnd(), ATTACH_SKEW),
        tug: 0,
        state: 'on',
        p: V(),
        v: V(),
        spin: (rnd() - 0.5) * 2,
        phase: rnd() * 100,
        freedAt: -1,
        strain: 0,
      });
    }
    this.attached = n;
    this.free = 0;
    this.released = 0;
  }

  get bare(): boolean {
    return this.attached / this.count < BARE_SHARE;
  }

  /** The head's centre after sway. */
  head(): Vec {
    const L = this.stemLen;
    return V(this.root.x + Math.sin(this.swayX) * L, this.root.y + Math.cos(this.swayX) * Math.cos(this.swayZ) * L, this.root.z + Math.sin(this.swayZ) * L);
  }

  /** A direction on the head after the head's sway. */
  tilted(d: Vec): Vec {
    const cx = Math.cos(this.swayX);
    const sx = Math.sin(this.swayX);
    const x1 = d.x * cx + d.y * sx;
    const y1 = -d.x * sx + d.y * cx;
    const cz = Math.cos(this.swayZ);
    const sz = Math.sin(this.swayZ);
    return V(x1, y1 * cz - d.z * sz, y1 * sz + d.z * cz);
  }

  /** How much of the breath reaches a seed: facing it, side-on at the rim, or exposed as the head empties. */
  exposure(s: Seed): number {
    const dot = s.dir.x * this.dir.x + s.dir.y * this.dir.y + s.dir.z * this.dir.z;
    const base = Math.max(Math.max(0, -dot), 0.55 * (1 - Math.abs(dot)));
    const emptied = 1 - this.attached / this.count;
    return base + (1 - base) * emptied * EMPTYING_EXPOSURE;
  }

  /** The air's velocity at a point: the breath plus a slow turbulence field and a faint updraft. */
  air(p: Vec, wind: number, out: Vec): Vec {
    const t = this.t * 0.25;
    const s = 0.45;
    const gust = 2.6 * wind;
    out.x = this.dir.x * gust + noise3(p.x * s + 11, p.y * s, p.z * s + t) * 0.55;
    out.y = this.dir.y * gust + noise3(p.x * s, p.y * s + 23, p.z * s - t) * 0.35 + 0.12;
    out.z = this.dir.z * gust + noise3(p.x * s + t, p.y * s, p.z * s + 37) * 0.45;
    return out;
  }

  /** Advance by dt seconds at wind (0..1). Returns the indices of seeds that let go. */
  step(wind: number, dt: number): number[] {
    this.t += dt;
    const w = Math.max(0, Math.min(1, wind));
    // The stem and head sway first: a spring pushed by the breath, plus a breeze.
    const tx = noise3(this.t * 0.35, 1.7, 0) * 0.035 + noise3(this.t * 1.6, 5.1, 0) * 0.16 * w * (this.device === 'phone' ? 1 : 0.7);
    const tz = this.dir.z * 0.22 * w + noise3(this.t * 0.4, 9.3, 0) * 0.02;
    const k = 18;
    const c = 4.2;
    this.swayVX += (k * (tx - this.swayX) - c * this.swayVX) * dt;
    this.swayVZ += (k * (tz - this.swayZ) - c * this.swayVZ) * dt;
    this.swayX += this.swayVX * dt;
    this.swayZ += this.swayVZ * dt;

    const freed: number[] = [];
    const head = this.head();
    for (let i = 0; i < this.seeds.length; i++) {
      const s = this.seeds[i];
      if (s.state !== 'on') continue;
      const gust = 1 + 0.18 * Math.sin(this.t * (3.1 + (s.phase % 2)) + s.phase);
      const pull = w * gust * (1 - EXPOSED_BONUS + EXPOSED_BONUS * this.exposure(s));
      const over = pull - s.attach;
      s.tug = over > 0 ? s.tug + over * dt : Math.max(0, s.tug - TUG_DRAIN * dt);
      s.strain = Math.min(1, Math.max(0, pull / s.attach));
      if (s.tug > TUG) {
        s.state = 'free';
        s.freedAt = this.t;
        const d = this.tilted(s.dir);
        s.p = V(head.x + d.x, head.y + d.y, head.z + d.z);
        s.v = V(d.x * 0.3 + this.dir.x * w, d.y * 0.3 + this.dir.y * w, d.z * 0.3 + this.dir.z * w);
        freed.push(i);
      }
    }
    if (freed.length) {
      this.attached -= freed.length;
      this.free += freed.length;
      this.released += freed.length;
    }

    // Free seeds: a parachute relaxes to the air's speed and sinks slowly.
    const a = V();
    const b = this.bounds;
    const fall = 0.32;
    const relax = Math.min(1, 2.2 * dt);
    for (const s of this.seeds) {
      if (s.state !== 'free') continue;
      this.air(s.p, w, a);
      s.v.x += (a.x - s.v.x) * relax;
      s.v.y += (a.y - fall - s.v.y) * relax;
      s.v.z += (a.z - s.v.z) * relax;
      s.p.x += s.v.x * dt;
      s.p.y += s.v.y * dt;
      s.p.z += s.v.z * dt;
      s.spin += s.v.x * dt * 0.8;
      if (s.p.x < b.minX || s.p.x > b.maxX || s.p.y < b.minY || s.p.y > b.maxY || s.p.z < b.minZ) {
        s.state = 'gone';
        this.free--;
      }
    }
    return freed;
  }
}
