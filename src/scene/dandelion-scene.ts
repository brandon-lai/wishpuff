/**
 * A dandelion clock against soft daylight. The seed rules live in
 * src/dandelion/sim.ts; this file only draws them.
 *
 * Drawing plan (decided before building, for phones at 320 seeds):
 * - The sky, the far treeline and the meadow are one full-screen shader,
 *   painted already out of focus: that is the depth of field behind the head.
 * - Each pappus (the parachute) is one instanced quad facing the camera,
 *   squashed by how far its axis turns from the viewer, cross-fading from a
 *   face-on star of filaments to a side-on fan. Out-of-focus seeds sample a
 *   blurrier mip level and fade: the depth of field in front of and behind
 *   the head.
 * - The filaments are lit the way the milkweed-seed fibre study in
 *   gokayfem/glsl-studies lights its coma: hollow, translucent fibres are
 *   brightest when the sun is behind them (a strong forward-transmission
 *   lobe, after Marschner et al. 2003), with a rim at the silhouette. This is
 *   my own shader written from that method, not the study's code.
 * - Beaks are one line each; achenes are points. No shadows, one hemisphere
 *   light and one sun for the stem.
 * - The low tier draws 180 seeds instead of 320, caps the pixel ratio at 1.25
 *   and turns antialiasing off.
 */
import * as THREE from 'three';
import { DandelionSim, SEEDS_HIGH, SEEDS_LOW, noise3, type Device, type Vec } from '../dandelion/sim.ts';
import { FrameWatch, pickTier, qualityFor, type Quality, type Tier } from './quality.ts';

/** Scene colours, built in OKLCH (see DESIGN.md); three.js can't read CSS variables. */
const C = {
  skyTop: '#6199c2',
  skyHaze: '#cae3ed',
  tree: '#4c6c53',
  meadow: '#677e49',
  near: '#43542c',
  sun: '#fff8de',
  fluff: '#fcf8f0',
  fluffShade: '#afc1cc',
  stem: '#66864c',
  receptacle: '#b8a27c',
  achene: '#6a4225',
  beak: '#dcd7c9',
};

/** Where the parachutes sit on the head, and their half-size. */
const PAPPUS_R = 0.86;
const PAPPUS_SIZE = 0.24;
const BEAK_FROM = 0.17;
const BEAK_LEN = 0.62;
const RECEPTACLE_R = 0.15;
/** The sun, as a direction from the scene toward it: high, left, a little behind. */
const SUN = new THREE.Vector3(-0.55, 0.62, -0.56).normalize();

export interface DandelionOptions {
  tier?: Tier;
  device?: Device;
  reducedMotion?: boolean;
}

const SKY_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 1.0, 1.0);
}`;

const SKY_FRAG = /* glsl */ `
uniform vec3 uTop, uHaze, uTree, uMeadow, uNear, uSun;
uniform vec2 uSunPos;
uniform float uAspect, uHorizon, uTime;
varying vec2 vUv;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
void main() {
  vec2 uv = vUv;
  float x = uv.x * uAspect;
  vec3 c = mix(uHaze, uTop, smoothstep(uHorizon - 0.02, 1.05, uv.y));
  vec2 d = (uv - uSunPos) * vec2(uAspect, 1.0);
  float r2 = dot(d, d);
  c = mix(c, uSun, 0.55 * exp(-r2 * 5.0) + 0.3 * exp(-r2 * 50.0));
  // The far treeline, already out of focus: a soft edge, no detail.
  float edge = uHorizon + 0.06 * noise(vec2(x * 2.2, 1.0)) + 0.03 * noise(vec2(x * 6.0, 4.0)) - 0.03;
  float tree = smoothstep(edge + 0.035, edge - 0.035, uv.y);
  vec3 trees = mix(uTree, uHaze, 0.18 * smoothstep(edge - 0.2, edge, uv.y));
  c = mix(c, trees, tree);
  // The meadow below, darker toward the viewer.
  float m = smoothstep(uHorizon - 0.12, uHorizon - 0.32, uv.y);
  c = mix(c, mix(uMeadow, uNear, smoothstep(uHorizon - 0.3, 0.0, uv.y)), m);
  // Bokeh: sunlight caught in leaves and grass heads, far behind the focus.
  vec2 g = vec2(x, uv.y) * 7.0;
  vec2 cell = floor(g);
  vec2 f = fract(g) - 0.5;
  float h = hash(cell);
  vec2 o = vec2(hash(cell + 3.1), hash(cell + 7.7)) - 0.5;
  float disc = smoothstep(0.24, 0.17, length(f - o * 0.5)) * step(0.72, h);
  float twinkle = 0.75 + 0.25 * sin(uTime * 0.6 + h * 40.0);
  c = mix(c, uSun, disc * tree * 0.16 * twinkle);
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}`;

const PAPPUS_VERT = /* glsl */ `
attribute vec3 aPos;
attribute vec3 aAxis;
attribute float aSize;
attribute float aAlpha;
uniform float uFocus, uBlurK, uPx;
uniform vec3 uSunV;
varying vec2 vUv;
varying float vFace, vAlpha, vBlur, vSide;
varying vec3 vColorMix;
void main() {
  vec4 mv = modelViewMatrix * vec4(aPos, 1.0);
  vec3 ax = normalize(normalMatrix * aAxis);
  float f = abs(ax.z);
  vec2 a2 = length(ax.xy) > 1e-4 ? normalize(ax.xy) : vec2(0.0, 1.0);
  // (p2, a2) must keep the quad's winding counter-clockwise, or the front face is culled.
  vec2 p2 = vec2(a2.y, -a2.x);
  float blur = clamp(abs(-mv.z - uFocus) * uBlurK, 0.0, 1.0);
  float s = aSize * (1.0 + 0.5 * blur);
  float hy = s * mix(0.46, 1.0, f);
  // Side-on, the fan grows from the beak tip rather than the centre.
  vec2 centre = a2 * hy * (1.0 - f) * 0.85;
  mv.xy += centre + p2 * position.x * s + a2 * position.y * hy;
  gl_Position = projectionMatrix * mv;
  vUv = position.xy * 0.5 + 0.5;
  vFace = f;
  vBlur = blur;
  // Fibres thinner than a pixel fade rather than shimmer.
  float px = s * uPx / max(0.1, -mv.z);
  vAlpha = aAlpha * (1.0 - 0.45 * blur) * clamp(px / 10.0, 0.35, 1.0);
  vec3 view = normalize(mv.xyz);
  float tt = pow(max(0.0, dot(view, uSunV)), 5.0);
  float facing = 0.5 + 0.5 * dot(ax, uSunV);
  vColorMix = vec3(facing, tt, 1.0 - f);
  vSide = ax.z;
}`;

const PAPPUS_FRAG = /* glsl */ `
uniform sampler2D uMap;
uniform vec3 uLit, uShade, uSun;
varying vec2 vUv;
varying float vFace, vAlpha, vBlur, vSide;
varying vec3 vColorMix;
void main() {
  float bias = vBlur * 3.5;
  vec2 uvFace = vec2(0.02 + vUv.x * 0.46, vUv.y);
  vec2 uvSide = vec2(0.52 + vUv.x * 0.46, vUv.y);
  float face = texture2D(uMap, uvFace, bias).a;
  float side = texture2D(uMap, uvSide, bias).a;
  float a = mix(side, face, smoothstep(0.2, 0.75, vFace)) * vAlpha;
  if (a < 0.004) discard;
  vec3 col = mix(uShade, uLit, vColorMix.x);
  col += uSun * (0.55 * vColorMix.y + 0.18 * vColorMix.z);
  gl_FragColor = vec4(min(col, vec3(1.0)), a);
  #include <colorspace_fragment>
}`;

/** The pappus atlas: left cell a face-on star of filaments, right cell the same umbrella seen side-on. */
function pappusTexture(): THREE.Texture {
  const W = 512;
  const H = 256;
  const cv = document.createElement('canvas');
  cv.width = W;
  cv.height = H;
  const g = cv.getContext('2d')!;
  g.lineCap = 'round';
  let s = 9;
  const rnd = () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
  const filament = (pts: [number, number][], w0: number, w1: number, alpha: number) => {
    // Tapered: draw in short pieces from root to tip.
    for (let i = 1; i < pts.length; i++) {
      const k = i / (pts.length - 1);
      g.lineWidth = w0 + (w1 - w0) * k;
      g.strokeStyle = `rgba(255,255,255,${alpha * (1 - 0.35 * k)})`;
      g.beginPath();
      g.moveTo(pts[i - 1][0], pts[i - 1][1]);
      g.lineTo(pts[i][0], pts[i][1]);
      g.stroke();
    }
  };
  // Face-on: about 60 filaments, each with a few barbs near its tip.
  const cx = 128;
  const cy = 128;
  const n = 62;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + (rnd() - 0.5) * 0.08;
    const len = 104 + rnd() * 14;
    const bend = (rnd() - 0.5) * 0.12;
    const pts: [number, number][] = [];
    for (let j = 0; j <= 8; j++) {
      const t = j / 8;
      const aa = a + bend * t * t;
      pts.push([cx + Math.cos(aa) * len * t, cy + Math.sin(aa) * len * t]);
    }
    filament(pts, 1.6, 0.6, 0.85);
    for (let b = 0; b < 5; b++) {
      const t = 0.45 + rnd() * 0.5;
      const bx = cx + Math.cos(a) * len * t;
      const by = cy + Math.sin(a) * len * t;
      const ba = a + (rnd() < 0.5 ? -1 : 1) * (0.5 + rnd() * 0.4);
      const bl = 6 + rnd() * 8;
      filament(
        [
          [bx, by],
          [bx + Math.cos(ba) * bl, by + Math.sin(ba) * bl],
        ],
        0.7,
        0.4,
        0.5,
      );
    }
  }
  g.fillStyle = 'rgba(255,255,255,0.9)';
  g.beginPath();
  g.arc(cx, cy, 3, 0, Math.PI * 2);
  g.fill();
  // Side-on: the same umbrella from the side, rooted at the bottom centre.
  const sx = 384;
  const sy = 246;
  for (let i = 0; i < 40; i++) {
    const u = (i / 39) * 2 - 1;
    const ang = u * 1.28 + (rnd() - 0.5) * 0.06;
    const len = 118 + rnd() * 10;
    const pts: [number, number][] = [];
    for (let j = 0; j <= 8; j++) {
      const t = j / 8;
      // Rise steeply off the beak, then splay outward: a shallow cup.
      const aa = ang * Math.min(1, 0.35 + 1.1 * t);
      pts.push([sx + Math.sin(aa) * len * t, sy - Math.cos(aa) * len * t * 0.92]);
    }
    filament(pts, 1.5, 0.6, 0.8);
  }
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.NoColorSpace;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.anisotropy = 4;
  return tex;
}

export class DandelionScene {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(32, 1, 0.1, 80);
  readonly canvas: HTMLCanvasElement;
  quality: Quality;
  sim: DandelionSim;
  /** Wind this frame, 0..1, from the detector or hold-to-blow. */
  wind = 0;
  /** Step the seed rules. Off until the mic or hold-to-blow is ready. */
  live = false;
  onRelease: ((indices: number[]) => void) | null = null;
  onBare: (() => void) | null = null;
  readonly frameMs: number[] = [];

  private reduced: boolean;
  private sky: THREE.Mesh;
  private skyMat: THREE.ShaderMaterial;
  private stem = new THREE.Group();
  private receptacle: THREE.Mesh;
  private pappus: THREE.Mesh;
  private pappusGeo: THREE.InstancedBufferGeometry;
  private pappusMat: THREE.ShaderMaterial;
  private beaks: THREE.LineSegments;
  private achenes: THREE.Points;
  private aPos!: THREE.InstancedBufferAttribute;
  private aAxis!: THREE.InstancedBufferAttribute;
  private aSize!: THREE.InstancedBufferAttribute;
  private aAlpha!: THREE.InstancedBufferAttribute;
  private beakPos!: THREE.BufferAttribute;
  private achenePos!: THREE.BufferAttribute;
  private growT = 99;
  private wasBare = false;
  private time = 0;
  private raf = 0;
  private last = 0;
  private running = false;
  private visible = true;
  private io: IntersectionObserver | null = null;
  private ro: ResizeObserver | null = null;
  private boxW = 0;
  private boxH = 0;
  private watch: FrameWatch;
  private texture: THREE.Texture;
  private sunV = new THREE.Vector3();
  private hemi = new THREE.HemisphereLight('#dbe9f2', '#5a6b3a', 1.1);
  private sunLight = new THREE.DirectionalLight('#fff3d6', 1.6);

  constructor(canvas: HTMLCanvasElement, opts: DandelionOptions = {}) {
    this.canvas = canvas;
    this.reduced = !!opts.reducedMotion;
    this.quality = qualityFor(opts.tier ?? pickTier());
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: this.quality.antialias, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(this.quality.dpr);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.NoToneMapping;
    this.sim = new DandelionSim(this.quality.tier === 'high' ? SEEDS_HIGH : SEEDS_LOW, opts.device ?? 'phone', undefined, 1 + Math.floor(Math.random() * 1e6));
    this.watch = new FrameWatch(() => this.stepDown());
    this.texture = pappusTexture();

    // Sky, treeline and meadow.
    const tri = new THREE.BufferGeometry();
    tri.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
    this.skyMat = new THREE.ShaderMaterial({
      vertexShader: SKY_VERT,
      fragmentShader: SKY_FRAG,
      depthWrite: false,
      depthTest: false,
      uniforms: {
        uTop: { value: new THREE.Color(C.skyTop) },
        uHaze: { value: new THREE.Color(C.skyHaze) },
        uTree: { value: new THREE.Color(C.tree) },
        uMeadow: { value: new THREE.Color(C.meadow) },
        uNear: { value: new THREE.Color(C.near) },
        uSun: { value: new THREE.Color(C.sun) },
        uSunPos: { value: new THREE.Vector2(0.15, 0.92) },
        uAspect: { value: 1 },
        uHorizon: { value: 0.5 },
        uTime: { value: 0 },
      },
    });
    this.sky = new THREE.Mesh(tri, this.skyMat);
    this.sky.frustumCulled = false;
    this.sky.renderOrder = -10;

    // Stem: pivots at the sim's root; a static lower part runs on down into the meadow.
    const L = this.sim.stemLen;
    const stemMat = new THREE.MeshStandardMaterial({ color: C.stem, roughness: 0.7 });
    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.042, L - RECEPTACLE_R * 0.5, 10, 1), stemMat);
    upper.position.y = (L - RECEPTACLE_R * 0.5) / 2;
    this.stem.add(upper);
    this.stem.position.set(this.sim.root.x, this.sim.root.y, this.sim.root.z);
    const lower = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.05, 8, 10, 1), stemMat);
    lower.position.set(this.sim.root.x, this.sim.root.y - 4, this.sim.root.z);
    this.receptacle = new THREE.Mesh(new THREE.SphereGeometry(RECEPTACLE_R, 20, 14), new THREE.MeshStandardMaterial({ color: C.receptacle, roughness: 0.9 }));

    // Pappus quads.
    const n = this.sim.count;
    this.pappusGeo = new THREE.InstancedBufferGeometry();
    this.pappusGeo.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
    this.pappusGeo.setIndex([0, 1, 2, 0, 2, 3]);
    this.aPos = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage);
    this.aAxis = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage);
    this.aSize = new THREE.InstancedBufferAttribute(new Float32Array(n), 1).setUsage(THREE.DynamicDrawUsage);
    this.aAlpha = new THREE.InstancedBufferAttribute(new Float32Array(n), 1).setUsage(THREE.DynamicDrawUsage);
    this.pappusGeo.setAttribute('aPos', this.aPos);
    this.pappusGeo.setAttribute('aAxis', this.aAxis);
    this.pappusGeo.setAttribute('aSize', this.aSize);
    this.pappusGeo.setAttribute('aAlpha', this.aAlpha);
    this.pappusGeo.instanceCount = n;
    this.pappusMat = new THREE.ShaderMaterial({
      vertexShader: PAPPUS_VERT,
      fragmentShader: PAPPUS_FRAG,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uMap: { value: this.texture },
        uLit: { value: new THREE.Color(C.fluff) },
        uShade: { value: new THREE.Color(C.fluffShade) },
        uSun: { value: new THREE.Color(C.sun) },
        uSunV: { value: this.sunV },
        uFocus: { value: 10 },
        uBlurK: { value: 0.22 },
        uPx: { value: 800 },
      },
    });
    this.pappus = new THREE.Mesh(this.pappusGeo, this.pappusMat);
    this.pappus.frustumCulled = false;
    this.pappus.renderOrder = 2;

    // Beaks and achenes.
    const bg = new THREE.BufferGeometry();
    this.beakPos = new THREE.BufferAttribute(new Float32Array(n * 6), 3).setUsage(THREE.DynamicDrawUsage);
    bg.setAttribute('position', this.beakPos);
    const cols = new Float32Array(n * 6);
    const cA = new THREE.Color(C.achene);
    const cB = new THREE.Color(C.beak);
    for (let i = 0; i < n; i++) {
      cols.set([cA.r, cA.g, cA.b, cB.r, cB.g, cB.b], i * 6);
    }
    bg.setAttribute('color', new THREE.BufferAttribute(cols, 3));
    this.beaks = new THREE.LineSegments(bg, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.75 }));
    this.beaks.frustumCulled = false;
    this.beaks.renderOrder = 1;
    const ag = new THREE.BufferGeometry();
    this.achenePos = new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage);
    ag.setAttribute('position', this.achenePos);
    this.achenes = new THREE.Points(ag, new THREE.PointsMaterial({ color: C.achene, size: 0.045, sizeAttenuation: true }));
    this.achenes.frustumCulled = false;

    this.sunLight.position.copy(SUN).multiplyScalar(10);
    this.scene.add(this.sky, this.stem, lower, this.receptacle, this.beaks, this.achenes, this.pappus, this.hemi, this.sunLight);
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
    this.draw();
  }

  /** A fresh head, growing in from the crown down (a fade under reduced motion). */
  grow(): void {
    this.sim.grow();
    this.growT = 0;
    this.wasBare = false;
  }

  get growing(): boolean {
    return this.growT < 2;
  }

  resize(): void {
    const w = this.canvas.clientWidth || 1;
    const h = this.canvas.clientHeight || 1;
    this.renderer.setSize(w, h, false);
    const aspect = w / h;
    this.camera.aspect = aspect;
    const t = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    // Fit the head (radius about 1.12 to the parachute tips) with air around it:
    // most of the width on a phone, about half the height on a wide screen.
    const halfW = aspect < 0.8 ? 1.4 : 2.4;
    const halfH = aspect < 0.8 ? 2.6 : 2.5;
    const d = Math.max(halfW / (t * aspect), halfH / t);
    this.camera.position.set(0, 0.15, d);
    this.camera.lookAt(0, 0, 0);
    // The head sits above the words at the bottom of the screen.
    const dy = aspect < 0.8 ? 0.13 : 0.06;
    this.camera.setViewOffset(w, h, 0, h * dy, w, h);
    this.camera.updateProjectionMatrix();
    this.camera.updateMatrixWorld();
    const halfHv = d * t;
    const halfWv = halfHv * aspect;
    const yShift = 2 * halfHv * dy;
    this.sim.bounds = { minX: -halfWv - 0.6, maxX: halfWv + 0.6, minY: -halfHv - 0.8 + yShift, maxY: halfHv + 0.8 + yShift, minZ: -16 };
    const u = this.skyMat.uniforms;
    u.uAspect.value = aspect;
    // The horizon crosses just under the head's centre, so the lower half of
    // the clock stands out white against the dark treeline.
    const headNdc = new THREE.Vector3(0, -0.35, 0).project(this.camera);
    u.uHorizon.value = headNdc.y * 0.5 + 0.5;
    u.uSunPos.value.set(aspect < 0.8 ? 0.12 : 0.22, 0.9);
    this.pappusMat.uniforms.uFocus.value = d;
    this.pappusMat.uniforms.uPx.value = (h * this.quality.dpr) / (2 * t);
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
      // The first rAF timestamp can predate performance.now() above; a negative step would run the sim backwards.
      const dtMs = Math.max(0, now - this.last);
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

  /** Advance the rules and draw one frame. Public so tests can draw on demand. */
  frame(dt: number): void {
    this.time += dt;
    this.growT += dt;
    // While a new head grows, it doesn't take wind.
    const w = this.live && !this.growing ? this.wind : 0;
    const freed = this.sim.step(w, dt);
    if (freed.length) this.onRelease?.(freed);
    if (this.sim.bare && !this.wasBare && !this.growing) {
      this.wasBare = true;
      this.onBare?.();
    }
    this.draw();
  }

  private draw(): void {
    const sim = this.sim;
    const head = sim.head();
    this.stem.rotation.set(sim.swayZ, 0, -sim.swayX);
    this.receptacle.position.set(head.x, head.y, head.z);
    const P = this.aPos.array as Float32Array;
    const A = this.aAxis.array as Float32Array;
    const S = this.aSize.array as Float32Array;
    const O = this.aAlpha.array as Float32Array;
    const B = this.beakPos.array as Float32Array;
    const Q = this.achenePos.array as Float32Array;
    const gt = this.growT;
    for (let i = 0; i < sim.seeds.length; i++) {
      const s = sim.seeds[i];
      let ax: Vec;
      let root: Vec;
      let size = PAPPUS_SIZE;
      let alpha = 1;
      if (s.state === 'on') {
        // A seed about to go trembles a little.
        const j = s.strain > 0.6 ? (s.strain - 0.6) * 0.18 : 0;
        const d = sim.tilted({
          x: s.dir.x + j * noise3(this.time * 9, i, 0),
          y: s.dir.y + j * noise3(this.time * 9, i, 3),
          z: s.dir.z + j * noise3(this.time * 9, i, 6),
        });
        ax = d;
        root = { x: head.x + d.x * PAPPUS_R, y: head.y + d.y * PAPPUS_R, z: head.z + d.z * PAPPUS_R };
        const a0 = { x: head.x + d.x * BEAK_FROM, y: head.y + d.y * BEAK_FROM, z: head.z + d.z * BEAK_FROM };
        B.set([a0.x, a0.y, a0.z, root.x, root.y, root.z], i * 6);
        Q.set([a0.x, a0.y, a0.z], i * 3);
        if (gt < 2.4) {
          // Grow from the crown down: each seed opens on its own delay.
          const delay = ((1 - s.dir.y) / 2) * 0.9 + (s.phase % 1) * 0.25;
          const k = Math.min(1, Math.max(0, (gt - delay) / 0.8));
          const e = 1 - Math.pow(1 - k, 3);
          if (this.reduced) alpha = e;
          else {
            size *= 0.15 + 0.85 * e;
            alpha = Math.min(1, e * 1.5);
          }
        }
      } else if (s.state === 'free') {
        // A parachute turns upright as it flies, rocking with its spin.
        const age = sim.t - s.freedAt;
        const k = Math.min(1, age / 0.7);
        const up = { x: Math.sin(s.spin) * 0.22 + s.v.x * 0.12, y: 1, z: Math.cos(s.spin * 0.7 + s.phase) * 0.18 + s.v.z * 0.08 };
        const d0 = sim.tilted(s.dir);
        const mx = d0.x + (up.x - d0.x) * k;
        const my = d0.y + (up.y - d0.y) * k;
        const mz = d0.z + (up.z - d0.z) * k;
        const l = Math.hypot(mx, my, mz) || 1;
        ax = { x: mx / l, y: my / l, z: mz / l };
        root = s.p;
        const tip = { x: root.x - ax.x * BEAK_LEN, y: root.y - ax.y * BEAK_LEN, z: root.z - ax.z * BEAK_LEN };
        B.set([tip.x, tip.y, tip.z, root.x, root.y, root.z], i * 6);
        Q.set([tip.x, tip.y, tip.z], i * 3);
      } else {
        ax = { x: 0, y: 1, z: 0 };
        root = { x: 0, y: -1000, z: 0 };
        size = 0;
        alpha = 0;
        B.set([0, -1000, 0, 0, -1000, 0], i * 6);
        Q.set([0, -1000, 0], i * 3);
      }
      P[i * 3] = root.x + ax.x * 0.02;
      P[i * 3 + 1] = root.y + ax.y * 0.02;
      P[i * 3 + 2] = root.z + ax.z * 0.02;
      A[i * 3] = ax.x;
      A[i * 3 + 1] = ax.y;
      A[i * 3 + 2] = ax.z;
      S[i] = size;
      O[i] = alpha;
    }
    this.aPos.needsUpdate = true;
    this.aAxis.needsUpdate = true;
    this.aSize.needsUpdate = true;
    this.aAlpha.needsUpdate = true;
    this.beakPos.needsUpdate = true;
    this.achenePos.needsUpdate = true;
    this.sunV.copy(SUN).transformDirection(this.camera.matrixWorldInverse);
    this.skyMat.uniforms.uTime.value = this.reduced ? 0 : this.time;
    this.renderer.render(this.scene, this.camera);
  }

  dispose(): void {
    this.stop();
    this.io?.disconnect();
    this.ro?.disconnect();
    this.texture.dispose();
    this.renderer.dispose();
  }
}
