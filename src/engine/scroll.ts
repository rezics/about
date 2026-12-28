// Smooth scroll on ONE clock: Lenis is driven by gsap.ticker, ScrollTrigger reads Lenis.
// Reduced motion or touch → native scroll, no Lenis (DESIGN.md: smooth scroll on desktop only).
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { isTouch, prefersReducedMotion } from './env';

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;
const listeners = new Set<(s: ScrollState) => void>();

export type ScrollState = { y: number; velocity: number; progress: number };
const state: ScrollState = { y: 0, velocity: 0, progress: 0 };

export function initScroll() {
  if (lenis) return;
  if (prefersReducedMotion() || isTouch()) {
    addEventListener('scroll', nativeTick, { passive: true });
    return;
  }
  // Astro handles fragment clicks and native focus. A second jump from Lenis
  // uses the previous scroll position after the browser has moved to the target.
  lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 1 });
  lenis.on('scroll', (l: Lenis) => {
    state.y = l.scroll;
    state.velocity = l.velocity;
    state.progress = l.limit > 0 ? l.scroll / l.limit : 0; // Lenis reports 1 on pages that cannot scroll
    ScrollTrigger.update();
    listeners.forEach((fn) => fn(state));
  });
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

function nativeTick() {
  const max = document.documentElement.scrollHeight - innerHeight;
  state.velocity = scrollY - state.y;
  state.y = scrollY;
  state.progress = max > 0 ? scrollY / max : 0;
  listeners.forEach((fn) => fn(state));
}

export const onScroll = (fn: (s: ScrollState) => void) => {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
};
export const scrollState = () => state;
export const stopScroll = () => lenis?.stop();
export const startScroll = () => lenis?.start();
export function resetScroll() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else scrollTo(0, 0);
  state.y = 0;
  state.velocity = 0;
}
export function scrollToTarget(target: string | HTMLElement | number, immediate = false, offset = 0) {
  const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
  if (el === null) return;
  if (lenis) {
    // Page swaps and still/live switches can change the scroll limit before
    // the resize observer runs. Never clamp a jump to the previous page.
    if (immediate) lenis.resize();
    lenis.scrollTo(el, { immediate, force: true, offset, duration: 1.2, easing: (t) => 1 - Math.pow(1 - t, 4) });
  } else if (typeof el === 'number') scrollTo({ top: el, behavior: immediate || prefersReducedMotion() ? 'instant' : 'smooth' });
  else el.scrollIntoView({ behavior: immediate || prefersReducedMotion() ? 'instant' : 'smooth' });
}
