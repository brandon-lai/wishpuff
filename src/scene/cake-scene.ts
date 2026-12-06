/**
 * The cake in a dark room, lit only by its own candles.
 *
 * Lighting plan (decided before building, for phones at 80 candles):
 * - One PointLight for the whole cake, placed over the centroid of the lit
 *   flames, its intensity following the sum of the live flames' sizes with
 *   a shared flicker. Real per-candle lights would be 80 lights in every
 *   fragment; one aggregated light reads the same from a metre away.
 * - The glow around each flame is an additive camera-facing quad, not light.
 * - No realtime shadows; a soft blob under the plate.
 * - The low tier drops the glow quads, the bump map and antialiasing, caps
 *   the pixel ratio at 1.25 and cuts the smoke pool to a third.
 */
import * as THREE from 'three';
import { CandleSim, layout, type Layout, seeded, DIGIT_HEIGHT, DIGIT_WIDTH } from '../cake/sim.ts';
import { dirOf, type CandleStyle, type Icing } from '../link.ts';
import { blobShadow, candleStripes, frostingBump, nameTexture, woodGrain } from './textures.ts';
import { digitGeometry, wickOffset } from './digits.ts';
import { Flames } from './flames.ts';
import { Smoke } from './smoke.ts';
import { FrameWatch, pickTier, qualityFor, type Quality, type Tier } from './quality.ts';

export interface CakeLook {
  name: string;
  age: number;
  icing: Icing;
  candles: CandleStyle;
}

/** Scene colours. three.js can't read CSS variables; these mirror tokens.css. */
const ICING: Record<Icing, { cake: string; pipe: string; text: string }> = {
  vanilla: { cake: '#eaddbd', pipe: '#f3e7ce', text: '#5a2a18' },
  strawberry: { cake: '#eea7b3', pipe: '#f6c9cf', text: '#5c1428' },
  chocolate: { cake: '#613e2e', pipe: '#71493a', text: '#f3e7ce' },
  pistachio: { cake: '#bdd4a3', pipe: '#d3e3be', text: '#4a3a24' },
  lemon: { cake: '#f0e395', pipe: '#f6edb8', text: '#6a3a26' },
  blueberry: { cake: '#9392c8', pipe: '#b5b4dc', text: '#f6f0e4' },
};
const WAX = ['#f4efe6', '#eebba5', '#a9c7d8', '#e5d08a', '#c9a6c9', '#b5cfa6'];
const BG_DARK = new THREE.Color('#0b0604');
const BG_CANDLE = new THREE.Color('#1c120b');
const BG_LIT = new THREE.Color('#3e2f23');
const FLAME_LIGHT = new THREE.Color('#ff9a4a');

const PLATE_H = 0.05;
const CAKE_H = 0.62;
export const TOP = PLATE_H + CAKE_H;
/** Where the breath comes from: the bottom of the phone, in front of the cake. */
const SOURCE = new THREE.Vector3(0, TOP + 0.3, 3.4);

export type Framing = 'recipient' | 'preview' | 'home';

export interface SceneOptions {
  framing?: Framing;
  tier?: Tier;
  /** Let the scene step the candle rules from `wind` (recipient only). */
  live?: boolean;
  reducedMotion?: boolean;
}

export class CakeScene {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
  quality: Quality;
  sim!: CandleSim;
  lay!: Layout;
  /** Wind this frame, 0..1, from the detector or hold-to-blow. */
  wind = 0;
  /** The room lights, 0 (candles only) to 1 (lights up). */
  room = 0;
  /** Step the candle rules. Off until the mic or hold-to-blow is ready. */
  live: boolean;
  onOut: ((indices: number[], allOut: boolean) => void) | null = null;
  readonly frameMs: number[] = [];

  private look: CakeLook;
  private framing: Framing;
  private cakeGroup = new THREE.Group();
  private flames: Flames | null = null;
  private smoke: Smoke;
  private light = new THREE.PointLight(FLAME_LIGHT, 0, 0, 2);
  private fill = new THREE.HemisphereLight('#ffd9b0', '#2a1a10', 0);
  private sun = new THREE.DirectionalLight('#ffe2c0', 0);
  private base = new THREE.HemisphereLight('#3a3040', '#140c08', 0.05);
  private wickMesh: THREE.InstancedMesh | null = null;
  private wickColour = new THREE.Color();
  private flameBase: THREE.Vector3[] = [];
  private flameDir: THREE.Vector3[] = [];
  private lean: number[] = [];
  private size: number[] = [];
  private raf = 0;
  private last = 0;
  private time = 0;
  /** Reduced motion: the room's light breathes instead of flickering. */
  private flickerAmp = 1;
  private running = false;
  private visible = true;
  private watch: FrameWatch;
  private io: IntersectionObserver | null = null;
  private ro: ResizeObserver | null = null;
  private boxW = 0;
  private boxH = 0;
  private textures: THREE.Texture[] = [];
  private seed: number;
  /** Wind felt by the smoke this frame (smoothed). */
  private smokeWind = 0;

  readonly canvas: HTMLCanvasElement;

  constructor(canvas: HTMLCanvasElement, look: CakeLook, opts: SceneOptions = {}) {
    this.canvas = canvas;
    this.look = look;
    this.framing = opts.framing ?? 'recipient';
    this.live = opts.live ?? false;
    this.flickerAmp = opts.reducedMotion ? 0.3 : 1;
    this.quality = qualityFor(opts.tier ?? pickTier());
    this.seed = 1 + Math.floor(Math.random() * 1e6);
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: this.quality.antialias, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(this.quality.dpr);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.scene.background = BG_DARK.clone();
    this.scene.fog = new THREE.Fog(BG_DARK.clone(), 6, 16);
    this.smoke = new Smoke(this.quality.smoke);
    this.watch = new FrameWatch(() => this.stepDown());
    this.buildRoom();
    this.scene.add(this.cakeGroup, this.light, this.fill, this.sun, this.base, this.smoke.points);
    this.sun.position.set(-2.5, 5, 3);
    this.build();
    this.resize();
    // iOS Safari resizes the canvas box (dvh, the toolbar settling) without a
    // window resize event; a stale buffer then draws the scene squashed.
    if ('ResizeObserver' in window) {
      this.ro = new ResizeObserver(() => {
        const w = this.canvas.clientWidth;
        const h = this.canvas.clientHeight;
        if (w === this.boxW && h === this.boxH) return;
        this.boxW = w;
        this.boxH = h;
        this.resize();
        if (!this.running) this.renderer.render(this.scene, this.camera);
      });
      this.ro.observe(this.canvas);
    }
    if ('IntersectionObserver' in window) {
      this.io = new IntersectionObserver(([e]) => {
        this.visible = e.isIntersecting;
      });
      this.io.observe(canvas);
    }
  }

  private buildRoom(): void {
    const wood = woodGrain();
    this.textures.push(wood);
    const table = new THREE.Mesh(
      new THREE.PlaneGeometry(30, 30),
      new THREE.MeshStandardMaterial({ color: '#4a3020', map: wood, roughness: 0.5, metalness: 0 }),
    );
    table.rotation.x = -Math.PI / 2;
    this.scene.add(table);
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(60, 20), new THREE.MeshStandardMaterial({ color: '#3a2a20', roughness: 0.95 }));
    wall.position.set(0, 6, -7);
    this.scene.add(wall);
    const shadowTex = blobShadow();
    this.textures.push(shadowTex);
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 3.6), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }));
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.002;
    this.scene.add(shadow);
  }

  /** Change the cake (the create form's live preview). */
  setLook(look: CakeLook): void {
    const same = look.age === this.look.age && look.candles === this.look.candles && look.icing === this.look.icing && look.name === this.look.name;
    this.look = look;
    if (!same) this.build();
  }

  private disposeGroup(): void {
    this.cakeGroup.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.geometry) m.geometry.dispose();
      const mat = m.material as THREE.Material | THREE.Material[] | undefined;
      if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
      else mat?.dispose();
    });
    this.cakeGroup.clear();
    this.flames?.dispose();
    this.flames = null;
  }

  private build(): void {
    this.disposeGroup();
    const { look } = this;
    this.lay = layout(look.age, look.candles);
    this.sim = new CandleSim(this.lay, look.age * 977 + this.seed);
    const ic = ICING[look.icing];
    const rnd = seeded(look.age * 31 + 7);

    const plate = new THREE.Mesh(
      new THREE.CylinderGeometry(1.34, 1.26, PLATE_H, 96).translate(0, PLATE_H / 2, 0),
      new THREE.MeshStandardMaterial({ color: '#d9d3cb', roughness: 0.5, metalness: 0 }),
    );
    this.cakeGroup.add(plate);

    const bump = this.quality.bump ? frostingBump() : null;
    if (bump) this.textures.push(bump);
    const frost = new THREE.MeshStandardMaterial({ color: ic.cake, roughness: 0.62, bumpMap: bump, bumpScale: 1.4 });
    const cake = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, CAKE_H, 96, 1).translate(0, PLATE_H + CAKE_H / 2, 0), frost);
    this.cakeGroup.add(cake);

    // Shell piping round the top edge and the base.
    const shell = new THREE.SphereGeometry(0.06, 12, 8);
    const pipeMat = new THREE.MeshStandardMaterial({ color: ic.pipe, roughness: 0.5 });
    const rings: [number, number, number, number][] = [
      [0.955, TOP, 60, 1],
      [1.0, PLATE_H + 0.035, 64, 1.2],
    ];
    for (const [r, y, n, s] of rings) {
      const im = new THREE.InstancedMesh(shell, pipeMat, n);
      const m = new THREE.Matrix4();
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), -a);
        m.compose(new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r), q, new THREE.Vector3(s * 0.9, s * 0.75, s * 1.35));
        im.setMatrixAt(i, m);
      }
      this.cakeGroup.add(im);
    }

    // The name, piped on top.
    const nm = this.lay.name;
    const tex = nameTexture(look.name, nm.width / nm.height, ic.text, dirOf(look.name) === 'rtl');
    this.textures.push(tex);
    const plane = new THREE.Mesh(
      new THREE.PlaneGeometry(nm.width, nm.height),
      new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.45, polygonOffset: true, polygonOffsetFactor: -2, depthWrite: false }),
    );
    plane.rotation.x = -Math.PI / 2;
    plane.position.set(nm.x, TOP + 0.003, nm.z);
    this.cakeGroup.add(plane);

    // Candles.
    const cs = this.lay.candles;
    this.flameBase = [];
    this.flameDir = [];
    const wax = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.42 });
    if (cs[0]?.digit === -1) {
      const stripes = candleStripes();
      this.textures.push(stripes);
      wax.map = stripes;
      const body = new THREE.CylinderGeometry(0.026, 0.028, 1, 14, 1).translate(0, 0.5, 0);
      const im = new THREE.InstancedMesh(body, wax, cs.length);
      const m = new THREE.Matrix4();
      const colour = new THREE.Color();
      cs.forEach((c, i) => {
        m.compose(new THREE.Vector3(c.x, TOP, c.z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rnd() * 6), new THREE.Vector3(1, c.height, 1));
        im.setMatrixAt(i, m);
        im.setColorAt(i, colour.set(WAX[Math.floor(rnd() * WAX.length)]));
        this.flameBase.push(new THREE.Vector3(c.x, TOP + c.height + 0.035, c.z));
      });
      this.cakeGroup.add(im);
    } else {
      const R = 0.042;
      cs.forEach((c, i) => {
        const g = digitGeometry(c.digit, DIGIT_WIDTH, DIGIT_HEIGHT, R);
        const mat = new THREE.MeshStandardMaterial({ color: WAX[(i * 2 + 3) % WAX.length], roughness: 0.4 });
        const mesh = new THREE.Mesh(g, mat);
        mesh.position.set(c.x, TOP, c.z);
        this.cakeGroup.add(mesh);
        const w = wickOffset(c.digit, DIGIT_WIDTH, DIGIT_HEIGHT, R);
        this.flameBase.push(new THREE.Vector3(c.x + w.x, TOP + w.y + 0.035, c.z));
      });
    }
    // Wicks: charcoal while lit, an ember for a moment after.
    const wickGeo = new THREE.CylinderGeometry(0.0045, 0.0055, 0.045, 6).translate(0, 0.0225, 0);
    this.wickMesh = new THREE.InstancedMesh(wickGeo, new THREE.MeshBasicMaterial({ color: '#ffffff' }), cs.length);
    const m = new THREE.Matrix4();
    this.flameBase.forEach((b, i) => {
      m.makeTranslation(b.x, b.y - 0.045, b.z);
      this.wickMesh!.setMatrixAt(i, m);
      this.wickMesh!.setColorAt(i, this.wickColour.set('#1a1410'));
    });
    this.cakeGroup.add(this.wickMesh);

    for (const b of this.flameBase) this.flameDir.push(new THREE.Vector3(b.x - SOURCE.x, 0, b.z - SOURCE.z).normalize());
    const flameSize = cs[0]?.digit === -1 ? (cs.length > 40 ? 0.85 : 1) : 1.25;
    this.flames = new Flames(
      this.flameBase.map((base, i) => ({ base, dir: this.flameDir[i] })),
      this.quality.glow,
      flameSize,
    );
    this.cakeGroup.add(this.flames.group);
    this.lean = cs.map(() => 0);
    this.size = cs.map(() => 1);
    this.smoke.clear();
  }

  relight(): void {
    this.sim.relight();
    this.smoke.clear();
    this.room = 0;
  }

  private liftedNow = false;
  /** The ending: raise the cake so "Happy birthday" and the message sit below it, not over the plate. */
  get lifted(): boolean {
    return this.liftedNow;
  }
  set lifted(v: boolean) {
    if (v === this.liftedNow) return;
    this.liftedNow = v;
    this.resize();
  }

  /** Called on resize; framing keeps the whole cake and its flames in view. */
  resize(): void {
    const w = this.canvas.clientWidth || 1;
    const h = this.canvas.clientHeight || 1;
    this.renderer.setSize(w, h, false);
    const aspect = w / h;
    this.camera.aspect = aspect;
    const vfov = 30;
    this.camera.fov = vfov;
    const t = Math.tan(THREE.MathUtils.degToRad(vfov / 2));
    // Fit 1.62 units of half-width (the plate plus breathing room) and
    // 1.25 of half-height (the cake plus its tallest flames).
    const home = this.framing === 'home';
    const halfW = this.framing === 'preview' ? 1.5 : home ? (aspect < 0.8 ? 1.8 : 1.75) : 1.42;
    // A wide screen has no room below the cake, so the lifted ending pulls
    // back and raises it into the top half, clear of the message.
    const wideLift = this.liftedNow && this.framing === 'recipient' && aspect >= 0.8;
    const halfH = this.framing === 'preview' ? 1.12 : home ? 1.75 : wideLift ? 2.45 : 1.3;
    const d = Math.max(halfW / (t * aspect), halfH / t);
    const elev = THREE.MathUtils.degToRad(home ? 26 : 32);
    const target = new THREE.Vector3(0, TOP * 0.72, 0);
    this.camera.position.set(0, target.y + Math.sin(elev) * d, Math.cos(elev) * d);
    this.camera.lookAt(target);
    // Fog follows the camera so a far portrait framing isn't washed out.
    const fog = this.scene.fog as THREE.Fog;
    fog.near = d + 2;
    fog.far = d + 12;
    // Leave room for the words: on portrait the recipient's cake sits in the
    // upper middle above the prompt, and the home cake higher still above the
    // headline; on a wide screen the home cake moves right of the text column.
    let dx = 0;
    let dy = 0;
    if (aspect < 0.8) dy = this.framing === 'recipient' ? (this.liftedNow ? 0.17 : 0.07) : home ? 0.26 : 0;
    else if (wideLift) dy = 0.22;
    else if (home && aspect > 1.1) dx = -0.2;
    if (dx || dy) this.camera.setViewOffset(w, h, w * dx, h * dy, w, h);
    else this.camera.clearViewOffset();
    this.camera.updateProjectionMatrix();
    const pxPerUnit = (h * this.quality.dpr) / (2 * t);
    this.smoke.setScale(pxPerUnit, 1);
  }

  private stepDown(): void {
    if (this.quality.tier === 'low') return;
    this.quality = qualityFor('low');
    this.renderer.setPixelRatio(this.quality.dpr);
    this.resize();
  }

  start(): void {
    if (this.running) return;
    this.running = true;
    this.last = performance.now();
    const loop = (now: number) => {
      if (!this.running) return;
      this.raf = requestAnimationFrame(loop);
      const dtMs = now - this.last;
      this.last = now;
      if (!this.visible || document.hidden) return;
      this.frame(Math.min(0.05, dtMs / 1000));
      this.frameMs.push(dtMs);
      if (this.frameMs.length > 240) this.frameMs.shift();
      this.watch.sample(dtMs);
    };
    this.raf = requestAnimationFrame(loop);
  }

  stop(): void {
    this.running = false;
    cancelAnimationFrame(this.raf);
  }

  /** Advance and draw one frame. Public so tests can draw a still on demand. */
  frame(dt: number): void {
    this.time += dt;
    const sim = this.sim;
    if (this.live) {
      const out = sim.step(this.wind, dt);
      if (out.length) {
        for (const i of out) this.smoke.puff(this.flameBase[i].clone().add(new THREE.Vector3(0, -0.01, 0)));
        this.onOut?.(out, sim.lit === 0);
      }
    }
    // Smooth the visible lean and size; the sim already carries the rules.
    let litSum = 0;
    const cx = { x: 0, z: 0, w: 0 };
    const kLean = 1 - Math.exp(-dt / 0.07);
    sim.candles.forEach((c, i) => {
      const lit = c.state === 'lit';
      const lean = lit ? Math.min(1, this.live ? c.felt * 1.25 : 0) : 0;
      this.lean[i] += (lean - this.lean[i]) * kLean;
      // Guttering: the flame shrinks and trembles as its meter nears the end.
      const target = lit ? 1 - 0.55 * c.strain * c.strain : 0;
      const k = 1 - Math.exp(-dt / (lit ? 0.12 : 0.06));
      this.size[i] += (target - this.size[i]) * k;
      if (this.size[i] < 0.004) this.size[i] = 0;
      const gutter = lit ? Math.max(0, c.strain - 0.35) / 0.65 : 0;
      this.flames?.set(i, this.lean[i], this.size[i], gutter);
      litSum += this.size[i];
      if (this.size[i] > 0) {
        cx.x += this.flameBase[i].x * this.size[i];
        cx.z += this.flameBase[i].z * this.size[i];
        cx.w += this.size[i];
      }
      // Wick: an ember that fades over a second and a half.
      if (this.wickMesh) {
        const e = lit ? 0 : Math.max(0, 1 - c.outFor / 1.5);
        this.wickColour.setRGB(0.1 + 1.6 * e * e, 0.08 + 0.45 * e * e * e, 0.06);
        this.wickMesh.setColorAt(i, this.wickColour);
      }
    });
    if (this.wickMesh?.instanceColor) this.wickMesh.instanceColor.needsUpdate = true;
    this.flames?.update(this.time);

    // One light for all the flames.
    const flick = 0.92 + this.flickerAmp * (0.08 * Math.sin(this.time * 13.1) * Math.sin(this.time * 7.3 + 1) + 0.04 * Math.sin(this.time * 23.7));
    // A number candle is a big block of wax with a broad flame: it lights
    // the cake like about three thin candles.
    const strength = Math.pow(litSum * (this.lay.candles[0]?.digit === -1 ? 1 : 3), 0.62);
    this.light.intensity = 1.75 * strength * flick;
    if (cx.w > 0) this.light.position.set(cx.x / cx.w, TOP + 0.8, cx.z / cx.w + 0.32);
    const lit01 = Math.min(1, strength / 4);
    const room = this.room;
    // A little candlelight bounces off the tablecloth and walls onto the
    // faces the one light can't see (the fronts of the front candles).
    this.fill.intensity = 0.3 * Math.sqrt(lit01) * (1 - room) + 1.05 * room;
    this.sun.intensity = 1.5 * room;
    const bg = this.scene.background as THREE.Color;
    bg.copy(BG_DARK).lerp(BG_CANDLE, Math.sqrt(lit01) * (1 - room)).lerp(BG_LIT, room);
    (this.scene.fog as THREE.Fog).color.copy(bg);

    this.smokeWind += ((this.live ? this.wind : 0) - this.smokeWind) * (1 - Math.exp(-dt / 0.6));
    this.smoke.update(dt, this.time, this.smokeWind * 0.5, new THREE.Vector3(0, 0, -1));
    this.renderer.render(this.scene, this.camera);
  }

  /** Light reaching the room, 0..1: what the page dims its own text with. */
  get glow(): number {
    let s = 0;
    for (const v of this.size) s += v;
    return Math.min(1, Math.pow(s, 0.62) / 4);
  }

  dispose(): void {
    this.stop();
    this.io?.disconnect();
    this.ro?.disconnect();
    this.disposeGroup();
    this.smoke.dispose();
    for (const t of this.textures) t.dispose();
    this.renderer.dispose();
  }
}

export function hasWebGL(): boolean {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}
