import { onPage } from '../../engine';

// TileMasonry supplies the anchors. Let the browser position the exact guide
// instead of carrying the tile’s scroll position through a page transition.
onPage(() => {
  document.querySelectorAll('main .tile[href*="/skills/directory/#"]').forEach((link) => {
    link.setAttribute('data-astro-reload', '');
  });
});
