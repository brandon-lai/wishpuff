/** Small textures drawn on a canvas at start-up, so nothing is downloaded. */
import * as THREE from 'three';
import { seeded } from '../cake/sim.ts';

function canvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')!];
}

/** Soft lumpy noise for the buttercream's bump map. */
export function frostingBump(): THREE.Texture {
  const [c, g] = canvas(256, 256);
  const rnd = seeded(11);
  g.fillStyle = '#808080';
  g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i++) {
    const x = rnd() * 256, y = rnd() * 256, r = 4 + rnd() * 18;
    const v = Math.round(110 + rnd() * 50);
    const grd = g.createRadialGradient(x, y, 0, x, y, r);
    grd.addColorStop(0, `rgba(${v},${v},${v},0.35)`);
    grd.addColorStop(1, `rgba(${v},${v},${v},0)`);
    g.fillStyle = grd;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // Palette-knife swirls.
  g.lineCap = 'round';
  for (let i = 0; i < 40; i++) {
    const x = rnd() * 256, y = rnd() * 256;
    g.strokeStyle = `rgba(${rnd() < 0.5 ? 170 : 90},${rnd() < 0.5 ? 170 : 90},${rnd() < 0.5 ? 170 : 90},0.18)`;
    g.lineWidth = 1 + rnd() * 3;
    g.beginPath();
    g.arc(x, y, 10 + rnd() * 30, rnd() * 6, rnd() * 6 + 2);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

/** Spiral stripes for year candles: white and grey, tinted per candle. */
export function candleStripes(): THREE.Texture {
  const [c, g] = canvas(64, 128);
  g.fillStyle = '#ffffff';
  g.fillRect(0, 0, 64, 128);
  g.fillStyle = '#9a9a9a';
  for (let k = -4; k < 8; k++) {
    g.beginPath();
    g.moveTo(0, k * 24);
    g.lineTo(64, k * 24 + 32);
    g.lineTo(64, k * 24 + 42);
    g.lineTo(0, k * 24 + 10);
    g.closePath();
    g.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

/** A soft dark ellipse under the plate, standing in for a shadow. */
export function blobShadow(): THREE.Texture {
  const [c, g] = canvas(128, 128);
  const grd = g.createRadialGradient(64, 64, 10, 64, 64, 64);
  grd.addColorStop(0, 'rgba(0,0,0,0.75)');
  grd.addColorStop(0.55, 'rgba(0,0,0,0.4)');
  grd.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

/** Fine wood grain for the table. */
export function woodGrain(): THREE.Texture {
  const [c, g] = canvas(512, 512);
  const rnd = seeded(5);
  g.fillStyle = '#8a8a8a';
  g.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 1) {
    const v = 128 + Math.sin(y * 0.09 + Math.sin(y * 0.013) * 6) * 22 + (rnd() - 0.5) * 18;
    g.fillStyle = `rgb(${v},${v},${v})`;
    g.fillRect(0, y, 512, 1);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(3, 3);
  return t;
}

const PIPING_FACES = "'Sacramento', 'Snell Roundhand', 'Apple Chancery', 'Segoe Script', cursive";
const PLAIN_FACES = "'Atkinson Hyperlegible Next', system-ui, sans-serif";

/**
 * The name, piped on the cake. Latin names get the script face; scripts the
 * face doesn't cover (Arabic, Hebrew, CJK and others) fall back to the
 * system's own face so they never render as boxes.
 */
export function nameTexture(name: string, aspect: number, colour: string, rtl: boolean): THREE.CanvasTexture {
  const W = 1024;
  const H = Math.round(W / aspect);
  const [c, g] = canvas(W, H);
  const latin = /^[\p{Script=Latin}\p{Script=Common}\p{M}\s]*$/u.test(name);
  const faces = latin ? PIPING_FACES : PLAIN_FACES;
  const weight = latin ? '400' : '700';
  g.direction = rtl ? 'rtl' : 'ltr';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  let size = H * (latin ? 0.78 : 0.5);
  for (;;) {
    g.font = `${weight} ${size}px ${faces}`;
    if (g.measureText(name).width <= W * 0.94 || size < 24) break;
    size *= 0.93;
  }
  // Piping: a darker under-stroke for the bead's shadow, then the bead.
  g.lineJoin = 'round';
  g.lineWidth = size * (latin ? 0.06 : 0.08);
  g.strokeStyle = 'rgba(0,0,0,0.28)';
  g.strokeText(name, W / 2 + size * 0.02, H / 2 + size * 0.04);
  g.fillStyle = colour;
  g.strokeStyle = colour;
  g.strokeText(name, W / 2, H / 2);
  g.fillText(name, W / 2, H / 2);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
