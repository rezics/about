import { gsap } from 'gsap';
import { scrollToTarget } from '../engine';
import type { Frame } from './types';
import { detectGraphics, openStage } from './stage';

function step(a: number, b: number, p: number) {
  const t = Math.min(1, Math.max(0, (p - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

export function mountVoyage(root: HTMLElement) {
  const canvas = root.querySelector('canvas')!;
  const light = root.querySelector<HTMLSelectElement>('[data-light-select]')!;
  const material = root.querySelector<HTMLSelectElement>('[data-material-select]')!;
  const still = root.querySelector<HTMLButtonElement>('.stillness')!;
  const intro = root.querySelector<HTMLElement>('.prologue')!;
  const controls = root.querySelector<HTMLElement>('.instruments')!;
  const atlas = root.querySelector<HTMLElement>('.atlas')!;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const abort = new AbortController();
  const { signal } = abort;
  const search = new URLSearchParams(location.search);
  function readChoice(field: HTMLSelectElement, name: string) {
    const requested = search.get(name);
    field.value = [...field.options].find(o => o.value === requested)?.value ?? field.options[0]!.value;
  }
  readChoice(light, 'light');
  readChoice(material, 'material');

  const graphics = detectGraphics();
  let scene: Awaited<ReturnType<typeof openStage>> | undefined;
  let paused = false, dirty = 2, span = 1, position = 0;
  let baseRatio = 1, slowFrames = 0, sampled = 0;
  let lastMove = -Infinity;
  let focusAtEnd: 'top' | 'index' | undefined;
  const frame: Frame = {
    progress: 0, time: 0, light: 'dawn', material: 'lacquer', reduced: reduced.matches,
    quality: 1, dpr: 1, width: 1, height: 1,
  };

  function choose() {
    frame.light = light.value as Frame['light'];
    frame.material = material.value as Frame['material'];
    root.dataset.light = light.value;
    const theme = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (theme) theme.content = { dawn: '#cfe2e7', dusk: '#e2b9a4', night: '#0c182f' }[frame.light];
    root.dataset.material = material.value;
    for (const crop of ['wide', 'square', 'tall']) {
      root.style.setProperty('--' + crop, 'url("/images/home/stills/' + material.value + '-' + light.value + '-' + crop + '.webp")');
    }
    dirty = 2;
  }

  function change() {
    choose();
    const url = new URL(location.href);
    url.searchParams.set('light', light.value);
    url.searchParams.set('material', material.value);
    history.replaceState(history.state, '', url);
  }
  choose();
  light.addEventListener('change', change, { signal });
  material.addEventListener('change', change, { signal });
  still.addEventListener('click', () => {
    paused = !paused;
    still.toggleAttribute('data-still', paused);
    still.setAttribute('aria-label', paused ? still.dataset.play! : still.dataset.pause!);
  }, { signal });

  // Use normalized viewport coordinates. The lake intersects the ray with
  // the actual water plane after the camera moves, so the rings stay put.
  let lastTouch = -1, touchId = 0;
  function wake(event: PointerEvent) {
    if (!scene || paused || frame.reduced || frame.progress > .59) return;
    const press = event.type === 'pointerdown';
    const x = event.clientX / frame.width * 2 - 1;
    const y = 1 - event.clientY / frame.height * 2;
    if (!press) {
      if (event.pointerType !== 'mouse' || frame.time - lastTouch < .22) return;
      if (frame.touch && Math.hypot(x - frame.touch.x, y - frame.touch.y) < .08) return;
    }
    lastTouch = frame.time;
    frame.touch = { id: ++touchId, x, y, strength: press ? 1 : .38 };
  }
  canvas.addEventListener('pointermove', wake, { signal, passive: true });
  canvas.addEventListener('pointerdown', wake, { signal, passive: true });

  const entries = [...atlas.querySelectorAll<HTMLElement>('.print')];
  let active = -1, lookX = 0, lookY = 0;
  for (const [index, entry] of entries.entries()) {
    entry.addEventListener('pointermove', event => {
      if (event.pointerType === 'touch') return;
      const r = entry.getBoundingClientRect();
      active = index;
      lookX = 2 * (event.clientX - r.left) / r.width - 1;
      lookY = 2 * (event.clientY - r.top) / r.height - 1;
    }, { signal, passive: true });
    entry.addEventListener('focus', () => {
      active = index;
      lookX = lookY = 0;
    }, { signal });
    const leave = () => { if (active === index) active = -1; };
    entry.addEventListener('pointerleave', leave, { signal });
    entry.addEventListener('blur', leave, { signal });
  }

  function inspectPrint(elapsed: number) {
    if (frame.progress < .94 || frame.reduced || paused) {
      if (frame.focus) dirty = 2;
      frame.focus = undefined;
      return;
    }
    if (!frame.focus && active < 0) return;
    const current = frame.focus ??= { index: active, x: 0, y: 0, amount: 0 };
    const leaving = active !== current.index;
    const move = (from: number, to: number) => {
      if (Math.abs(to - from) < .001) return to;
      dirty = 2;
      return to + (from - to) * Math.exp(-elapsed / (leaving ? 42 : 102));
    };
    current.x = move(current.x, lookX);
    current.y = move(current.y, lookY);
    current.amount = move(current.amount, leaving ? 0 : 1);
    if (leaving && !current.amount) {
      frame.focus = undefined;
      dirty = 2;
    }
  }

  function sync() {
    const hold = !frame.reduced && !root.hasAttribute('data-fallback');
    position = Math.min(1, Math.max(0, scrollY / span));
    const p = hold ? position : 0;
    const vanish = step(.018, .078, p);
    const reveal = step(.941, .976, p);
    intro.inert = vanish > .5;
    light.inert = material.inert = p >= .091;
    const landed = p >= .947;
    controls.inert = landed;
    atlas.inert = hold && !landed;
    root.toggleAttribute('data-deep', hold ? p > .039 : scrollY > innerHeight * .45);
    root.toggleAttribute('data-inside', hold && p > .17);
    root.style.setProperty('--treatments', String(1 - step(.044, .121, p)));
    root.toggleAttribute('data-landing', reveal > 0);
    root.toggleAttribute('data-atlas', !atlas.inert);
    root.style.setProperty('--rise', (-34 * vanish) + 'px');
    root.style.setProperty('--intro', String(1 - vanish));
    root.style.setProperty('--controls', String(1 - step(.911, .948, p)));
    root.style.setProperty('--atlas', String(reveal));
    if (frame.progress !== p) {
      lastMove = performance.now();
      dirty = 2;
    }
    frame.progress = p;
    if (focusAtEnd === 'index' && scrollY >= span - 1) {
      atlas.querySelector<HTMLElement>('.print')!.focus({ preventScroll: true });
      focusAtEnd = undefined;
    } else if (focusAtEnd === 'top' && scrollY <= 1) {
      intro.querySelector<HTMLElement>('a')!.focus({ preventScroll: true });
      focusAtEnd = undefined;
    }
  }

  function resize() {
    const previous = span;
    const staticView = reduced.matches || root.hasAttribute('data-fallback');
    const turned = frame.width !== canvas.clientWidth;
    const motionChanged = frame.reduced !== reduced.matches;
    frame.reduced = reduced.matches;
    frame.width = Math.max(1, canvas.clientWidth);
    frame.height = Math.max(1, canvas.clientHeight);
    const budget = graphics?.compact ? 1_650_000 : 3_200_000;
    baseRatio = Math.min(graphics?.compact ? 1.5 : 2, window.devicePixelRatio, Math.sqrt(budget / (frame.width * frame.height)));
    frame.dpr = baseRatio * frame.quality;
    span = Math.max(1, root.offsetHeight - innerHeight);
    // Keep the same view through rotation and motion preference changes.
    // A phone hiding its address bar mid-scroll must still track the finger.
    if (previous > 1 && previous !== span && position > 0 &&
        (turned || motionChanged || position >= .925 || staticView)) {
      const fraction = staticView && previous > innerHeight * 2 ? Math.round(position) : position;
      scrollTo({ top: fraction * span, behavior: 'instant' });
    }
    dirty = 2;
    sync();
  }

  function jump(e: MouseEvent) {
    if (e.button || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
    e.preventDefault();
    // Lenis handles ordinary in-page links with an 80px header inset. The atlas fills the viewport.
    e.stopPropagation();
    const link = e.currentTarget as HTMLAnchorElement;
    link.closest<HTMLElement>('[popover]:popover-open')?.hidePopover();
    const top = link.matches('.return');
    if (top && location.hash === '#products') history.replaceState(history.state, '', location.pathname + location.search);
    focusAtEnd = e.detail === 0 ? (top ? 'top' : 'index') : undefined;
    scrollToTarget(top ? 0 : span, reduced.matches, 0);
  }
  document.querySelectorAll<HTMLAnchorElement>('.toward, .return, a[href$="#products"]').forEach(el => {
    el.addEventListener('click', jump, { signal });
  });
  const observer = new ResizeObserver(resize);
  observer.observe(root);
  observer.observe(canvas);
  resize();
  window.addEventListener('scroll', () => {
    // When the page shortens, a clamped scroll can arrive before resize
    // or the media query change. Keep the position in the old coordinates.
    if (frame.reduced === reduced.matches &&
        frame.width === canvas.clientWidth && frame.height === canvas.clientHeight) sync();
  }, { signal, passive: true });
  atlas.addEventListener('load', () => { dirty = 2; }, { signal, capture: true });
  reduced.addEventListener('change', resize, { signal });

  function invalidate() {
    dirty = 2;
  }
  function drawn(elapsed: number) {
    if (signal.aborted) return;
    if (!root.hasAttribute('data-ready')) {
      root.setAttribute('data-ready', '');
      invalidate();
      return;
    }
    // Separate GPU latency from page scrolling. Ignore isolated compilation
    // spikes, hidden tabs and the first frame after a long pause.
    if (graphics?.compact || document.hidden || paused || frame.reduced || frame.quality <= .6 || elapsed > 400) return;
    if (elapsed > 38) slowFrames++;
    if (++sampled >= 24) {
      if (slowFrames > 16) {
        frame.quality = Math.max(.58, frame.quality - .21);
        frame.dpr = baseRatio * frame.quality;
        invalidate();
      }
      sampled = slowFrames = 0;
    }
  }
  function tick(_time: number, elapsed: number) {
    if (!scene || document.hidden) return;
    inspectPrint(elapsed);
    if (graphics?.compact) {
      // On software rendering, spend the full pixel budget on held poses.
      const moving = frame.progress < .96 && !frame.reduced && performance.now() - lastMove < 220;
      const dpr = moving ? Math.min(baseRatio, Math.sqrt(445_000 / (frame.width * frame.height))) : baseRatio;
      if (dpr !== frame.dpr) {
        frame.quality = moving ? .83 : 1;
        frame.dpr = dpr;
        invalidate();
      }
    }
    const animated = !paused && !frame.reduced && frame.progress < .96;
    if (!animated && !dirty) return;
    if (animated) frame.time += Math.min(65, elapsed) * .001;
    scene.render(frame);
    // Some compositors drop the first buffer after resizing or changing materials.
    if (dirty) dirty--;
  }
  function fallback() {
    if (signal.aborted) return;
    gsap.ticker.remove(tick);
    scene?.dispose();
    scene = undefined;
    root.removeAttribute('data-ready');
    root.setAttribute('data-fallback', '');
    canvas.hidden = true;
    resize();
    if (location.hash === '#products') scrollToTarget(span, true, 0);
  }
  canvas.addEventListener('webglcontextlost', fallback, { signal });
  if (graphics) {
    openStage(canvas, atlas, graphics.compact, drawn, fallback, invalidate).then(stage => {
      if (signal.aborted) return stage.dispose();
      scene = stage;
      tick(0, 0);
      gsap.ticker.add(tick);
    }).catch(error => {
      console.warn('The still version of the gate is active.', error);
      fallback();
    });
  } else fallback();

  return () => {
    abort.abort();
    observer.disconnect();
    gsap.ticker.remove(tick);
    scene?.dispose();
  };
}
