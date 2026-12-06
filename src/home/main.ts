import '../styles/base.css';
import '../styles/scene.css';
import '../styles/pages.css';
import { CakeScene, hasWebGL } from '../scene/cake-scene.ts';

const canvas = document.getElementById('stage') as HTMLCanvasElement;
if (hasWebGL()) {
  const scene = new CakeScene(canvas, { name: '', age: 5, icing: 'vanilla', candles: 'year' }, { framing: 'home' });
  scene.start();
  addEventListener('resize', () => scene.resize());
  // Dev only: the link-preview plates are rendered from this scene (tools/og-plates.sh).
  if (import.meta.env.DEV) (window as unknown as { __scene: CakeScene }).__scene = scene;
} else {
  canvas.hidden = true;
  (document.getElementById('still') as HTMLImageElement).hidden = false;
}
