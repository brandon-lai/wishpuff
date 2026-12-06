import '../styles/base.css';
import '../styles/scene.css';
import '../styles/pages.css';
import { CakeScene, hasWebGL } from '../scene/cake-scene.ts';

const canvas = document.getElementById('stage') as HTMLCanvasElement;
if (hasWebGL()) {
  const scene = new CakeScene(canvas, { name: '', age: 5, icing: 'vanilla', candles: 'year' }, { framing: 'home' });
  scene.start();
  addEventListener('resize', () => scene.resize());
} else {
  canvas.hidden = true;
  (document.getElementById('still') as HTMLImageElement).hidden = false;
}
