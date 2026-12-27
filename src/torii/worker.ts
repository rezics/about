import { createScene } from './scene';
import { renderInWorker } from './render-worker';

renderInWorker(createScene);
