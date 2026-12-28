// Astro adapter (ClientRouter). Call start(setup) once from the layout's <script>.
// The leave animation runs in parallel with fetching the next page.
import { boot, cleanup, enter, leave, syncFlags } from './index';

export function start(setup?: () => void) {
  let pending: { traverse: boolean } | undefined;

  document.addEventListener('astro:before-preparation', (e) => {
    const load = e.loader;
    e.loader = async () => {
      await Promise.all([leave(), load()]);
    };
  });
  document.addEventListener('astro:before-swap', (event) => {
    // A previous page's script can finish while Back is fetching this one.
    // Only a DOM swap creates a page that needs to enter.
    pending = { traverse: event.navigationType === 'traverse' };
    cleanup();
    // The router restores scroll before after-swap. Measure the incoming
    // page with its JS layout already in place, including the sticky homepage.
    syncFlags(event.newDocument.documentElement);
  });
  document.addEventListener('astro:page-load', () => {
    if (!pending) return;
    const { traverse } = pending;
    pending = undefined;
    const hash = location.hash.length > 1 ? location.hash : '';
    void enter({ scrollTop: !traverse && !hash, hash: traverse ? '' : hash, settled: traverse });
  });
  // Module scripts run after parsing: boot now instead of waiting for the first astro:page-load.
  void boot(setup);
}
