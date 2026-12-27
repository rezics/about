import { createScene } from './scene';
import { renderInWorker } from '../torii/render-worker';

renderInWorker(createScene);
