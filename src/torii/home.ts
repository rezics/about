import { gsap } from 'gsap';
import { onScroll, scrollToTarget } from '../engine';
import { step } from './framing';
import { detectGraphics, openStage } from './stage';
import { unfold } from './unfold';
import type { Frame } from './types';
import { stops as railStops, journeyLength, currentStop, visibility, nightAt, artTime } from '../railway/layout';
import { captions } from '../railway/captions';

const bookStops = [0, 0.412, 0.735, 1];
const closestPage = (p: number) => (p < 0.211 ? 0 : p < 0.569 ? 1 : p < 0.9 ? 2 : 3);

export function mountVoyage(root: HTMLElement) {
  const rail = root.hasAttribute('data-railway');
  const stops = rail ? railStops : bookStops;
  const nearest = rail ? currentStop : closestPage;
  const chart = rail ? captions(root) : undefined;
  const canvas = root.querySelector('canvas')!;
  const mural = document.getElementById('products')!;
  const book = unfold(mural, rail);
  const chapters = [...root.querySelectorAll<HTMLElement>('.chapter')];
  const hashes = [...chapters.map((el) => '#' + el.id), '#products'];
  const tools = root.querySelector<HTMLElement>('.instruments')!;
  const track = [...tools.querySelectorAll<HTMLAnchorElement>('.track a')];
  const number = tools.querySelector<HTMLElement>('.now-reading b');
  const play = root.querySelector<HTMLButtonElement>('.enable-motion')!;
  const stop = root.querySelector<HTMLButtonElement>('.disable-motion')!;
  const still = root.querySelector<HTMLButtonElement>('.stillness')!;
  const theme = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const abort = new AbortController();
  const { signal } = abort;
  const request = new URLSearchParams(location.search).get('motion');
  const entry = history.state;
  const frame: Frame = {
    time: 2.41,
    width: 1,
    height: 1,
    dpr: 1,
    quality: 1,
    progress: 0,
    pointer: { x: 0, y: 0, pressure: 0 },
  };
  let scene: Awaited<ReturnType<typeof openStage>> | undefined;
  let live = request === 'on' || (request !== 'off' && !reduced.matches);
  let paused = false,
    unavailable = false,
    compact = false,
    pending = false;
  let baseRatio = 1,
    dirty = 2,
    slowFrames = 0,
    sampled = 0;
  let span = 1,
    lastY = 0,
    top = 0,
    chapter = -1,
    inMotion = -Infinity,
    lastPaint = -Infinity;
  let x = 0,
    y = 0,
    heat = 0,
    hovering = false;
  let focus: { index: number; at: number } | undefined;

  if (rail) {
    frame.light = { hover: 0 };
    const choices = [...root.querySelectorAll<HTMLInputElement>('.paths input')];
    const restored = choices.find((choice) => choice.value === entry?.railwayStart);
    if (restored) restored.checked = true;
    frame.start = choices.findIndex((choice) => choice.checked);
    root.querySelector('.paths')!.addEventListener(
      'change',
      () => {
        frame.start = choices.findIndex((choice) => choice.checked);
        history.replaceState({ ...history.state, railwayStart: choices[frame.start]!.value }, '');
        dirty = 2;
      },
      { signal },
    );
  }

  function finishFocus() {
    if (!focus || Math.abs(focus.at - scrollY) > 1.5) return;
    const destination =
      chapters[focus.index]?.querySelector<HTMLElement>('input:checked, a') ?? mural.querySelector('a');
    destination?.focus({ preventScroll: true });
    focus = undefined;
  }

  function sync() {
    lastY = scrollY;
    const p = Math.max(0, Math.min(1, (lastY - top) / span));
    const j = live
      ? nearest(p)
      : chapters.filter((el) => lastY + frame.height / 2 > el.offsetTop + el.offsetHeight).length;
    if (j !== chapter) {
      chapter = j;
      root.dataset.chapter = String(j);
      track.forEach((link, i) => {
        if (j === i) link.setAttribute('aria-current', 'step');
        else link.removeAttribute('aria-current');
      });
      if (number) number.textContent = String(Math.min(j + 1, track.length)).padStart(2, '0');
      if (theme)
        theme.content = rail
          ? chapters[j]?.dataset.hour === 'night'
            ? '#08172e'
            : '#fafbfc'
          : j === 1
            ? '#f7efde'
            : j === 3
              ? '#111c3b'
              : '#060b1b';
    }
    root.toggleAttribute('data-deep', lastY > frame.height * 0.125);
    if (live) {
      if (frame.progress !== p) {
        dirty = 2;
        inMotion = performance.now();
      }
      frame.progress = p;
      const q = p * journeyLength;
      const reveal = rail
        ? visibility(q)
        : [
            1 - step(0.031, 0.106, p),
            step(0.273, 0.323, p) - step(0.49, 0.532, p),
            step(0.587, 0.613, p) - step(0.79, 0.847, p),
          ].map((ink) => ({ ink, readable: ink >= 0.5 }));
      chapters.forEach((el, i) => {
        const { ink, readable } = reveal[i]!;
        const side = p > stops[i]! ? -1 : 1;
        // Let the ink finish appearing even if the reader stops mid-turn.
        // Keep the position tied to the scroll, including on the return trip.
        el.style.setProperty('--show', readable ? '1' : '0');
        el.style.setProperty('--slide', side * (1 - ink) * 40 + 'px');
        el.inert = !readable;
        el.toggleAttribute('data-concealed', ink === 0);
      });
      if (rail) {
        const t = artTime(q);
        root.toggleAttribute('data-night', nightAt(t) > 0.49);
        tools.inert = q > journeyLength - 0.55;
        chart!.update(q, frame.width, frame.height);
        // The last page unfolds into the illustrated directory.
        book.position(Math.max(0, 1 - (journeyLength - q) * 0.37), top + span - lastY);
      } else {
        // The name appears beneath the blue star and follows it up the page.
        const star = chapters[2]!;
        star.style.setProperty('--approach', String(1 - step(0.626, 0.664, p)));
        star.toggleAttribute('data-naming', p < 0.646);
        tools.toggleAttribute('data-ink', p > 0.228 && p < 0.534);
        tools.inert = p > 0.846;
        book.position(p, top + span - lastY);
      }
    }
    finishFocus();
  }

  function resize(restore = false) {
    const turned = frame.width !== innerWidth;
    const previous = lastY - top;
    const oldRange = span;
    const position = frame.progress;
    const following = previous >= oldRange - 1;
    frame.width = Math.max(1, root.clientWidth);
    frame.height = Math.max(1, live ? canvas.clientHeight : innerHeight);
    baseRatio = Math.min(
      compact ? 1.5 : 2,
      devicePixelRatio,
      Math.sqrt((compact ? 1_550_000 : 3_300_000) / (frame.width * frame.height)),
    );
    frame.dpr = baseRatio * frame.quality;
    top = root.offsetTop;
    span = Math.max(1, mural.offsetTop - top);
    book.measure(frame.width, frame.height);
    if (!restore && oldRange > 1 && oldRange !== span && previous > 0 && (turned || following)) {
      const at = following ? span + previous - oldRange : live ? span * position : (span * previous) / oldRange;
      scrollToTarget(top + at, true, 0);
    }
    dirty = 2;
    sync();
  }

  function locate(index: number) {
    return live ? top + span * stops[index]! : (chapters[index]?.offsetTop ?? mural.offsetTop);
  }

  function jump(event: MouseEvent) {
    if (event.button || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const a = event.currentTarget as HTMLAnchorElement;
    const index = hashes.indexOf(a.hash);
    if (index < 0 && a.hash !== '#main') return;
    event.preventDefault();
    // The shared navigation uses an inset for ordinary anchors. The timeline
    // and the first spread occupy the entire viewport.
    event.stopPropagation();
    a.closest<HTMLElement>('[popover]:popover-open')?.hidePopover();
    a.closest('dialog[open]')?.querySelector<HTMLElement>('[data-menu-close]')?.click();
    const n = Math.max(0, index);
    const at = locate(n);
    if (location.hash) history.replaceState(history.state, '', location.pathname + location.search);
    focus = event.detail === 0 ? { index: n, at } : undefined;
    // An explicit 3D opt-in also enables the journey between chapters when the
    // site uses native scrolling for a system preference of reduced motion.
    if (live && reduced.matches && !paused) window.scrollTo({ top: at, behavior: 'smooth' });
    else scrollToTarget(at, !live || paused, 0);
    finishFocus();
  }
  document.querySelectorAll<HTMLAnchorElement>('.voyage a[href^="#"], .return, a[href$="#products"]').forEach((a) => {
    a.addEventListener('click', jump, { signal });
  });

  function updateMotion(next: boolean, save = false) {
    if (next && unavailable) return;
    const changing = root.hasAttribute('data-live') !== next;
    const section = Math.max(0, chapter);
    const past = lastY - (top + span);
    if (save) {
      const url = new URL(location.href);
      if (next !== reduced.matches) url.searchParams.delete('motion');
      else url.searchParams.set('motion', next ? 'on' : 'off');
      history.replaceState(history.state, '', url);
    }
    live = next;
    chapter = -1;
    focus = undefined;
    root.toggleAttribute('data-live', live);
    if (!live) {
      chart?.reset();
      if (frame.light) {
        hovering = false;
        frame.light = { hover: 0 };
      }
      root.dataset.fallback = unavailable ? 'webgl' : 'static';
      for (const el of chapters) {
        el.inert = false;
        el.removeAttribute('data-concealed');
        el.removeAttribute('data-naming');
      }
      book.position(1, 0);
    } else {
      delete root.dataset.fallback;
      if (!scene && !pending) void connect();
    }
    if (unavailable) {
      play.hidden = true;
      // A failed compositor may also stop reporting image intersections.
      for (const section of [root, mural]) {
        for (const image of section.querySelectorAll('img')) image.loading = 'eager';
      }
    }
    resize(true);
    if (changing) {
      scrollToTarget(past >= -1 ? top + span + past : locate(section), true, 0);
      sync();
    }
  }

  function pause() {
    paused = !paused;
    still.toggleAttribute('data-still', paused);
    still.title = paused ? still.dataset.play! : still.dataset.pause!;
    still.setAttribute('aria-label', still.title);
    dirty = 2;
  }
  still.addEventListener('click', pause, { signal });
  play.addEventListener(
    'click',
    () => {
      updateMotion(true, true);
      if (live) still.focus({ preventScroll: true });
    },
    { signal },
  );
  stop.addEventListener(
    'click',
    () => {
      updateMotion(false, true);
      if (!chapter) play.focus({ preventScroll: true });
    },
    { signal },
  );
  reduced.addEventListener('change', () => updateMotion(!reduced.matches, true), { signal });

  const onSky = (target: EventTarget | null) =>
    target instanceof Element && !target.closest('a, button, label, input, .instruments');

  function touch(event: PointerEvent) {
    if (!live || paused || (event.pointerType === 'touch' && event.type === 'pointermove')) return;
    hovering = event.pointerType !== 'touch' && onSky(event.target);
    x = (2 * event.clientX) / frame.width - 1;
    y = 1 - (2 * event.clientY) / frame.height;
    heat = event.type === 'pointerdown' ? 1 : Math.max(heat, 0.43);
  }
  root.addEventListener('pointerdown', touch, { signal, passive: true });
  root.addEventListener('pointermove', touch, { signal, passive: true });
  root.addEventListener(
    'pointerleave',
    () => {
      hovering = false;
      x = y = 0;
    },
    { signal },
  );

  // Use the completed tap, so a swipe never releases the light.
  if (rail) root.addEventListener(
    'click',
    (event) => {
      if (!live || paused || event.button || event.defaultPrevented || !onSky(event.target)) return;
      if (frame.progress * journeyLength > 1.24) return;
      frame.light!.tappedAt = frame.time;
      dirty = 2;
    },
    { signal },
  );

  function drawn(elapsed: number) {
    if (signal.aborted || unavailable) return;
    if (!root.hasAttribute('data-ready')) {
      root.setAttribute('data-ready', '');
      dirty = 2;
      return;
    }
    if (compact || !live || document.hidden || paused || frame.quality <= 0.6 || elapsed > 400) return;
    if (elapsed > 38) slowFrames++;
    if (++sampled >= 24) {
      if (slowFrames > 16) {
        frame.quality = Math.max(0.58, frame.quality - 0.21);
        frame.dpr = baseRatio * frame.quality;
        dirty = 2;
      }
      slowFrames = sampled = 0;
    }
  }

  function tick(_time: number, elapsed: number) {
    if (!live || !scene || document.hidden) return;
    const now = performance.now();
    if (compact) {
      const moving = frame.progress < 1 && now - inMotion < 225;
      const dpr = moving ? Math.min(baseRatio, Math.sqrt(412_000 / (frame.width * frame.height))) : baseRatio;
      if (dpr !== frame.dpr) {
        frame.quality = moving ? 0.83 : 1;
        frame.dpr = dpr;
        dirty = 2;
      }
    }
    const animate = !paused && frame.progress < 1;
    if (!dirty && (!animate || now - lastPaint < (compact ? 85 : 15))) return;
    const dt = Math.min(80, Math.max(elapsed, now - lastPaint));
    lastPaint = now;
    if (animate) {
      frame.time += dt * 0.001;
      const follow = 1 - Math.exp(-dt * 0.008);
      frame.pointer.x += (x - frame.pointer.x) * follow;
      frame.pointer.y += (y - frame.pointer.y) * follow;
      frame.pointer.pressure += (heat - frame.pointer.pressure) * follow;
      heat *= Math.exp(-dt * 0.0033);
      if (frame.light) frame.light.hover += (Number(hovering) - frame.light.hover) * follow;
    }
    scene.render(frame);
    if (dirty) dirty--;
  }

  function fallback() {
    if (signal.aborted || unavailable) return;
    unavailable = true;
    gsap.ticker.remove(tick);
    scene?.dispose();
    scene = undefined;
    root.removeAttribute('data-ready');
    updateMotion(false);
  }
  async function connect() {
    pending = true;
    try {
      const graphics = detectGraphics();
      if (!graphics) return fallback();
      compact = graphics.compact;
      const stage = await openStage(canvas, compact, drawn, fallback);
      if (signal.aborted || unavailable) return stage.dispose();
      scene = stage;
      resize();
      gsap.ticker.add(tick);
      tick(0, 0);
    } catch {
      fallback();
    } finally {
      pending = false;
    }
  }
  canvas.addEventListener('webglcontextlost', fallback, { signal });
  const observer = new ResizeObserver(() => resize());
  observer.observe(root);
  observer.observe(canvas);
  observer.observe(mural);
  const release = onScroll(() => {
    if (frame.width === root.clientWidth && (!live || frame.height === canvas.clientHeight)) sync();
  });
  // The router already restored the last scroll position in live coordinates.
  // Avoid treating an incoming document as a request to switch presentation.
  root.toggleAttribute('data-live', live);
  resize(true);
  updateMotion(live);
  // The live chapters share one sticky viewport. Native fragment navigation
  // cannot infer their positions on the scroll track, even after first load.
  function seekChapter() {
    const index = hashes.indexOf(location.hash);
    if (index < 0) return;
    focus = undefined;
    scrollToTarget(locate(index), true, 0);
    sync();
    // A fragment typed into the address bar creates a stateless entry.
    // Keep the router's state so Back from an inner page can restore it.
    if (history.state === null && entry) {
      history.replaceState({ ...entry, scrollX, scrollY, railwayStart: root.querySelector<HTMLInputElement>('.paths input:checked')?.value }, '');
    }
  }
  seekChapter();
  window.addEventListener('hashchange', seekChapter, { signal });
  return () => {
    abort.abort();
    observer.disconnect();
    release();
    gsap.ticker.remove(tick);
    scene?.dispose();
  };
}
