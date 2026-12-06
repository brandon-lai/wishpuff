/**
 * Smoke from a wick that has just gone out: a thin trail that rises for two
 * to three seconds, widens, and bends with whatever wind is left.
 */
import * as THREE from 'three';

const VS = /* glsl */ `
attribute float aLife;
attribute float aSize;
uniform float uScale;
varying float vLife;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vLife = aLife;
  gl_PointSize = aSize * uScale / -mv.z;
  gl_Position = projectionMatrix * mv;
}
`;
const FS = /* glsl */ `
uniform vec3 uColour;
uniform float uLight;
varying float vLife;
void main() {
  if (vLife <= 0.0) discard;
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r = dot(p, p);
  if (r > 1.0) discard;
  float a = (1.0 - r) * (1.0 - r);
  // Fade in over the first tenth of its life, out over the rest.
  float life = smoothstep(0.0, 0.1, 1.0 - vLife) * pow(vLife, 1.3);
  gl_FragColor = vec4(uColour * uLight, a * life * 0.2);
}
`;

export class Smoke {
  readonly points: THREE.Points;
  private readonly pos: Float32Array;
  private readonly vel: Float32Array;
  private readonly life: Float32Array;
  private readonly span: Float32Array;
  private readonly size: Float32Array;
  private readonly seed: Float32Array;
  private readonly geo = new THREE.BufferGeometry();
  private readonly mat: THREE.ShaderMaterial;
  private next = 0;
  private readonly emitters: { at: THREE.Vector3; left: number; acc: number }[] = [];
  private readonly n: number;
  private readonly rate: number;
  /** How many particles are alive (for tests). */
  alive = 0;

  constructor(n: number) {
    this.n = n;
    this.rate = n > 400 ? 46 : 18;
    this.pos = new Float32Array(n * 3);
    this.vel = new Float32Array(n * 3);
    this.life = new Float32Array(n);
    this.span = new Float32Array(n);
    this.size = new Float32Array(n);
    this.seed = new Float32Array(n).map(() => Math.random() * 100);
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute('aLife', new THREE.BufferAttribute(this.life, 1).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    this.mat = new THREE.ShaderMaterial({
      vertexShader: VS,
      fragmentShader: FS,
      uniforms: { uScale: { value: 400 }, uColour: { value: new THREE.Color(0.62, 0.58, 0.55) }, uLight: { value: 1 } },
      transparent: true,
      depthWrite: false,
    });
    this.points = new THREE.Points(this.geo, this.mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 4;
  }

  /** Start a trail at a wick. */
  puff(at: THREE.Vector3): void {
    this.emitters.push({ at: at.clone(), left: 1.1, acc: 0 });
  }

  clear(): void {
    this.life.fill(0);
    this.emitters.length = 0;
  }

  setScale(pxPerUnit: number, light: number): void {
    this.mat.uniforms.uScale.value = pxPerUnit;
    this.mat.uniforms.uLight.value = light;
  }

  update(dt: number, time: number, wind: number, windDir: THREE.Vector3): void {
    for (const e of this.emitters) {
      e.left -= dt;
      // Thickest just after the flame dies, thinning out.
      e.acc += dt * this.rate * Math.max(0, e.left / 1.1) ** 0.6;
      while (e.acc >= 1) {
        e.acc -= 1;
        const i = this.next;
        this.next = (this.next + 1) % this.n;
        this.pos[i * 3] = e.at.x + (Math.random() - 0.5) * 0.004;
        this.pos[i * 3 + 1] = e.at.y;
        this.pos[i * 3 + 2] = e.at.z + (Math.random() - 0.5) * 0.004;
        this.vel[i * 3] = 0;
        this.vel[i * 3 + 1] = 0.22 + Math.random() * 0.08;
        this.vel[i * 3 + 2] = 0;
        this.span[i] = 1.6 + Math.random() * 0.6;
        this.life[i] = 1;
        this.size[i] = 0.02;
      }
    }
    for (let k = this.emitters.length - 1; k >= 0; k--) if (this.emitters[k].left <= 0) this.emitters.splice(k, 1);
    let alive = 0;
    for (let i = 0; i < this.n; i++) {
      if (this.life[i] <= 0) continue;
      alive++;
      this.life[i] -= dt / this.span[i];
      const age = 1 - this.life[i];
      const s = this.seed[i];
      const y = this.pos[i * 3 + 1];
      // A slow curling drift that grows with height, plus leftover wind.
      const tx = Math.sin(y * 9 + time * 1.3 + s) * 0.06 * age + Math.sin(y * 23 + s * 2) * 0.02;
      const tz = Math.cos(y * 7 + time * 1.1 + s * 1.7) * 0.05 * age;
      this.vel[i * 3] += (tx + windDir.x * wind * 0.9) * dt * 3;
      this.vel[i * 3 + 2] += (tz + windDir.z * wind * 0.9) * dt * 3;
      this.vel[i * 3] *= 1 - dt * 1.5;
      this.vel[i * 3 + 2] *= 1 - dt * 1.5;
      this.vel[i * 3 + 1] += (0.16 - this.vel[i * 3 + 1]) * dt * 0.8;
      this.pos[i * 3] += this.vel[i * 3] * dt;
      this.pos[i * 3 + 1] += this.vel[i * 3 + 1] * dt;
      this.pos[i * 3 + 2] += this.vel[i * 3 + 2] * dt;
      this.size[i] = 0.02 + age * 0.13;
    }
    this.alive = alive;
    (this.geo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    (this.geo.attributes.aLife as THREE.BufferAttribute).needsUpdate = true;
    (this.geo.attributes.aSize as THREE.BufferAttribute).needsUpdate = true;
  }

  dispose(): void {
    this.geo.dispose();
    this.mat.dispose();
  }
}
