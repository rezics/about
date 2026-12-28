// One player for both ways of reading. A visit never downloads music until
// the listener asks, even if the browser ignores the preload hint.
export function mountScore(root: HTMLElement, signal: AbortSignal) {
  const player = root.querySelector<HTMLAudioElement>('[data-score]')!;
  const buttons = document.querySelectorAll<HTMLButtonElement>('.score');
  const status = root.querySelector<HTMLElement>('[data-score-status]')!;
  const label = buttons[0]!.title;

  function pressed(on: boolean) {
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(on));
      button.removeAttribute('aria-busy');
    }
  }

  function failed() {
    pressed(false);
    for (const button of buttons) status.textContent = button.title = button.dataset.error!;
  }

  player.volume = 0.55;
  player.addEventListener('playing', () => pressed(true), { signal });
  player.addEventListener('pause', () => pressed(false), { signal });
  player.addEventListener('error', failed, { signal });
  function toggle() {
    if (!player.paused) return player.pause();
    status.textContent = '';
    for (const button of buttons) {
      button.title = label;
      button.setAttribute('aria-busy', 'true');
    }
    if (!player.src || player.error) player.src = '/audio/night-railway.mp3';
    player.play().catch((error) => {
      if (!signal.aborted && error.name !== 'AbortError') failed();
    });
  }
  for (const button of buttons) {
    button.addEventListener('click', toggle, { signal });
    button.hidden = false;
  }
  window.addEventListener('pagehide', () => player.pause(), { signal });
  signal.addEventListener('abort', () => {
    player.pause();
    player.removeAttribute('src');
    player.load();
  }, { once: true });
}
