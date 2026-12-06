/**
 * Candle flames: one instanced quad per flame, built along the flame's own
 * leaning axis so a flame bending away from the viewer still reads as a
 * flame, plus an optional soft glow quad facing the camera.
 *
 * The flame's look follows the soot-flame study in gokayfem/glsl-studies
 * (volumes/lib/14_soot_flame.glsl): an edge-brightened luminous shell
 * (a gaussian profile at about 0.72 of the local width, weighted .32 + 1.4),
 * and a blackbody ramp from vec3(6.8, 2.7, .42) at the base to
 * vec3(3., .43, .055) at the tip. Here it is a 2D billboard with a dark zone
 * near the wick and a blue base instead of a raymarched volume.
 *
 * Adapted from glsl-studies, MIT License, Copyright (c) 2026 Gökay Aydoğan.
 * The full notice is in THIRD_PARTY_NOTICES.md.
 */
import * as THREE from 'three';

const NOISE = /* glsl */ `
float h21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), u.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), u.x), u.y);
}
`;

const FLAME_VS = /* glsl */ `
attribute vec3 iBase;
attribute vec3 iDir;
attribute vec4 iState; // lean 0..1, scale 0..1, seed, gutter 0..1
uniform float uTime;
uniform float uH;
uniform float uW;
varying vec2 vUv;
varying vec4 vState;
${NOISE}
void main() {
  float lean = iState.x, scale = iState.y, seed = iState.z, gutter = iState.w;
  // Each flame sways on its own slow noise curve, never in step.
  float sway = (vnoise(vec2(uTime * 0.9 + seed * 17.0, seed)) - 0.5) * 0.16;
  sway += (vnoise(vec2(uTime * 7.0 + seed * 5.0, seed * 3.0)) - 0.5) * 0.25 * gutter;
  float a = lean * 1.2 + sway;
  vec3 side3 = normalize(cross(vec3(0.0, 1.0, 0.0), iDir));
  vec3 axis = normalize(vec3(0.0, 1.0, 0.0) * cos(a) + iDir * sin(a) + side3 * sway * 0.4);
  float flick = 1.0 + (vnoise(vec2(uTime * 3.1 + seed * 9.0, 0.5)) - 0.5) * 0.18;
  float len = uH * scale * flick * (1.0 + 0.45 * lean);
  float wid = uW * scale * (1.0 - 0.38 * lean);
  vec4 b = viewMatrix * modelMatrix * vec4(iBase, 1.0);
  vec4 t = viewMatrix * modelMatrix * vec4(iBase + axis * len, 1.0);
  vec3 ax = t.xyz - b.xyz;
  // Keep a little on-screen length even when the flame points at the eye.
  vec3 sideV = normalize(cross(ax + vec3(0.0, 1e-4, 0.0), vec3(0.0, 0.0, 1.0)));
  vec3 p = b.xyz + ax * position.y + sideV * position.x * wid;
  vUv = position.xy;
  vState = iState;
  gl_Position = projectionMatrix * vec4(p, 1.0);
}
`;

const FLAME_FS = /* glsl */ `
uniform float uTime;
varying vec2 vUv;
varying vec4 vState;
${NOISE}
float gaussianProfile(float x) { return exp(-x * x); }
void main() {
  float v = vUv.y;
  float seed = vState.z, gutter = vState.w, lean = vState.x;
  if (vState.y < 0.01) discard;
  float n = vnoise(vec2(vUv.x * 2.0 + seed * 13.0, v * 3.0 - uTime * 4.5));
  float u = vUv.x + (n - 0.5) * 0.35 * v * (1.0 + gutter);
  // Teardrop: round at the base, drawn to a point at the tip.
  float w = 1.15 * pow(clamp(v + 0.12, 0.0, 1.2), 0.45) * pow(clamp(1.0 - v, 0.0, 1.0), 0.85);
  float d = abs(u) / max(w, 1e-3);
  float body = smoothstep(1.0, 0.78, d) * smoothstep(-0.12, 0.02, v);
  float edge = gaussianProfile((d - 0.72 - 0.36 * (n - 0.5)) / 0.24);
  float flame = body * (0.32 + 1.40 * edge);
  // The dark zone around the wick, where the vapour hasn't burned yet.
  float core = smoothstep(0.42, 0.05, v) * smoothstep(0.62, 0.1, d);
  flame *= 1.0 - 0.55 * core;
  vec3 fire = mix(vec3(6.8, 2.7, 0.42), vec3(3.0, 0.43, 0.055), smoothstep(0.10, 0.93, v + 0.25 * lean));
  vec3 col = fire * flame * (0.55 + 0.9 * n);
  // A thin blue skirt at the base.
  float blue = smoothstep(0.2, 0.0, v) * smoothstep(0.55, 1.0, d) * body;
  col += vec3(0.08, 0.2, 0.9) * blue * 1.6;
  col = 1.0 - exp(-col * 0.75);
  gl_FragColor = vec4(col, 1.0);
}
`;

const GLOW_VS = /* glsl */ `
attribute vec3 iBase;
attribute vec4 iState;
uniform float uSize;
varying vec2 vUv;
varying float vA;
void main() {
  vec4 c = viewMatrix * modelMatrix * vec4(iBase + vec3(0.0, 0.06, 0.0), 1.0);
  vUv = position.xy;
  vA = iState.y;
  c.xy += position.xy * uSize * (0.6 + 0.4 * iState.y);
  gl_Position = projectionMatrix * c;
}
`;
const GLOW_FS = /* glsl */ `
varying vec2 vUv;
varying float vA;
uniform vec3 uColour;
uniform float uGain;
void main() {
  float r = dot(vUv, vUv);
  float g = exp(-r * 5.0) * 0.32 * uGain + exp(-r * 40.0) * 0.35;
  gl_FragColor = vec4(uColour * g * vA, 1.0);
}
`;

export interface FlameInput {
  base: THREE.Vector3;
  dir: THREE.Vector3;
}

export class Flames {
  readonly group = new THREE.Group();
  private readonly geo: THREE.InstancedBufferGeometry;
  private readonly state: THREE.InstancedBufferAttribute;
  private readonly base: THREE.InstancedBufferAttribute;
  private readonly dir: THREE.InstancedBufferAttribute;
  private readonly mat: THREE.ShaderMaterial;
  private glowMat: THREE.ShaderMaterial | null = null;
  private glowGeo: THREE.InstancedBufferGeometry | null = null;

  constructor(items: FlameInput[], glow: boolean, size: number) {
    const n = Math.max(1, items.length);
    this.base = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3);
    this.dir = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3);
    this.state = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4);
    this.state.setUsage(THREE.DynamicDrawUsage);
    items.forEach((it, i) => {
      this.base.setXYZ(i, it.base.x, it.base.y, it.base.z);
      this.dir.setXYZ(i, it.dir.x, it.dir.y, it.dir.z);
      this.state.setXYZW(i, 0, 1, Math.random() * 10, 0);
    });
    const quad = new THREE.PlaneGeometry(2, 1.25, 1, 1).translate(0, 0.5, 0);
    // Flame quads run a little below the wick so the blue base isn't clipped.
    const pos = quad.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) pos.setY(i, pos.getY(i) - 0.12);
    this.geo = new THREE.InstancedBufferGeometry().copy(quad as unknown as THREE.InstancedBufferGeometry);
    this.geo.instanceCount = items.length;
    this.geo.setAttribute('iBase', this.base);
    this.geo.setAttribute('iDir', this.dir);
    this.geo.setAttribute('iState', this.state);
    this.mat = new THREE.ShaderMaterial({
      vertexShader: FLAME_VS,
      fragmentShader: FLAME_FS,
      uniforms: { uTime: { value: 0 }, uH: { value: 0.16 * size }, uW: { value: 0.045 * size } },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const mesh = new THREE.Mesh(this.geo, this.mat);
    mesh.frustumCulled = false;
    mesh.renderOrder = 3;
    this.group.add(mesh);
    if (glow) {
      const g = new THREE.PlaneGeometry(2, 2);
      this.glowGeo = new THREE.InstancedBufferGeometry().copy(g as unknown as THREE.InstancedBufferGeometry);
      this.glowGeo.instanceCount = items.length;
      this.glowGeo.setAttribute('iBase', this.base);
      this.glowGeo.setAttribute('iState', this.state);
      this.glowMat = new THREE.ShaderMaterial({
        vertexShader: GLOW_VS,
        fragmentShader: GLOW_FS,
        // Many flames side by side would add up to one blown-out ring, so
        // the wide halo thins as the count grows; the core stays.
        uniforms: {
          uSize: { value: 0.34 * size },
          uColour: { value: new THREE.Color(1.0, 0.55, 0.2) },
          uGain: { value: Math.min(1, Math.sqrt(12 / items.length)) },
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const gm = new THREE.Mesh(this.glowGeo, this.glowMat);
      gm.frustumCulled = false;
      gm.renderOrder = 2;
      this.group.add(gm);
    }
  }

  set(i: number, lean: number, scale: number, gutter: number): void {
    this.state.setX(i, lean);
    this.state.setY(i, scale);
    this.state.setW(i, gutter);
  }

  update(time: number): void {
    this.mat.uniforms.uTime.value = time;
    this.state.needsUpdate = true;
  }

  dispose(): void {
    this.geo.dispose();
    this.mat.dispose();
    this.glowGeo?.dispose();
    this.glowMat?.dispose();
  }
}
