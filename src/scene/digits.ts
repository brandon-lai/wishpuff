/**
 * Number candles: each digit is a rounded wax tube drawn along a stroke, in
 * a box DIGIT_WIDTH wide and DIGIT_HEIGHT tall. Strokes are in a unit box
 * (x right, y up) and scaled. `wick` is where the wick stands.
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

type Pt = [number, number];
interface Stroke {
  pts: Pt[];
  curved: boolean;
  closed?: boolean;
}

const arc = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n = 14): Pt[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = a0 + ((a1 - a0) * i) / n;
    return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry];
  });
const PI = Math.PI;

export const DIGITS: Record<number, { strokes: Stroke[]; wick: Pt }> = {
  0: { strokes: [{ pts: arc(0.5, 0.5, 0.42, 0.48, PI / 2, PI / 2 + 2 * PI, 28).slice(0, -1), curved: true, closed: true }], wick: [0.5, 0.98] },
  1: { strokes: [{ pts: [[0.22, 0.72], [0.58, 0.98], [0.58, 0.02]], curved: false }], wick: [0.58, 0.98] },
  2: { strokes: [{ pts: [...arc(0.5, 0.7, 0.4, 0.28, PI * 0.95, -PI * 0.2, 10), [0.1, 0.02], [0.92, 0.02]], curved: false }], wick: [0.5, 0.98] },
  3: { strokes: [{ pts: [...arc(0.48, 0.74, 0.36, 0.24, PI * 0.85, -PI / 2, 10), ...arc(0.48, 0.27, 0.42, 0.26, PI / 2, -PI * 0.85, 12)], curved: true }], wick: [0.48, 0.98] },
  4: { strokes: [{ pts: [[0.7, 0.02], [0.7, 0.98], [0.08, 0.3], [0.94, 0.3]], curved: false }], wick: [0.7, 0.98] },
  5: { strokes: [{ pts: [[0.86, 0.97], [0.2, 0.97], [0.14, 0.56], ...arc(0.47, 0.32, 0.41, 0.3, PI * 0.72, -PI * 0.85, 14)], curved: false }], wick: [0.53, 0.97] },
  6: { strokes: [{ pts: [...arc(0.6, 0.62, 0.48, 0.38, PI * 0.35, PI, 8), ...arc(0.5, 0.3, 0.4, 0.29, PI, 3 * PI, 24)], curved: true }], wick: [0.62, 0.99] },
  7: { strokes: [{ pts: [[0.08, 0.97], [0.92, 0.97], [0.38, 0.02]], curved: false }], wick: [0.5, 0.97] },
  8: {
    strokes: [
      { pts: arc(0.5, 0.75, 0.32, 0.23, -PI / 2, (3 * PI) / 2, 22).slice(0, -1), curved: true, closed: true },
      { pts: arc(0.5, 0.27, 0.42, 0.26, PI / 2, PI / 2 + 2 * PI, 24).slice(0, -1), curved: true, closed: true },
    ],
    wick: [0.5, 0.98],
  },
  9: { strokes: [{ pts: [...arc(0.5, 0.7, 0.4, 0.29, 0, 2 * PI, 24), ...arc(0.4, 0.38, 0.48, 0.38, 0, -PI * 0.65, 8)], curved: true }], wick: [0.5, 0.99] },
};

/** A digit's geometry, centred on x, standing on y = 0, facing +z. */
export function digitGeometry(d: number, width: number, height: number, radius: number): THREE.BufferGeometry {
  const spec = DIGITS[d] ?? DIGITS[0];
  const parts = spec.strokes.map((s) => {
    const v = s.pts.map(([x, y]) => new THREE.Vector3((x - 0.5) * width, radius + y * (height - 2 * radius), 0));
    let curve: THREE.Curve<THREE.Vector3>;
    if (s.curved) curve = new THREE.CatmullRomCurve3(v, !!s.closed, 'centripetal', 0.5);
    else {
      const path = new THREE.CurvePath<THREE.Vector3>();
      for (let i = 1; i < v.length; i++) path.add(new THREE.LineCurve3(v[i - 1], v[i]));
      curve = path;
    }
    const segs = Math.max(24, Math.round(curve.getLength() / 0.012));
    const g = new THREE.TubeGeometry(curve, segs, radius, 10, !!s.closed);
    // Round the open ends.
    const caps = s.closed ? [] : [v[0], v[v.length - 1]].map((p) => new THREE.SphereGeometry(radius, 10, 8).translate(p.x, p.y, p.z));
    return [g, ...caps];
  });
  const flat = parts.flat().map((g) => (g.index ? g.toNonIndexed() : g));
  for (const g of flat) for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
  return mergeGeometries(flat)!;
}

/** Where the wick stands, relative to the digit's centre and base. */
export function wickOffset(d: number, width: number, height: number, radius: number): THREE.Vector2 {
  const [x, y] = (DIGITS[d] ?? DIGITS[0]).wick;
  return new THREE.Vector2((x - 0.5) * width, radius + y * (height - 2 * radius) + radius * 0.6);
}
