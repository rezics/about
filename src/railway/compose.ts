import { step } from '../torii/framing';

// All positions are functions of camera time. No timers run after scrolling stops.
export function compose(root: HTMLElement) {
  const gate = root.querySelector<HTMLElement>('#threshold')!;
  const spread = root.querySelector<HTMLElement>('#compare')!;
  const margin = root.querySelector<HTMLElement>('#studio')!;
  const end = root.querySelector<HTMLElement>('.final-name')!;

  return (q: number | null) => {
    if (q === null) {
      for (const layer of [gate, spread, margin, end]) layer.removeAttribute('style');
      return;
    }
    if (q < 0.5) {
      gate.style.setProperty('--part', String(step(0, .49, q)));
    }
    if (q > 1.7 && q < 2.92) {
      // The two lines of attribution share a single name. The paper edge
      // clips the ink at the actual baseline, even when the font changes.
      const center = step(1.98, 2.21, q);
      const edge = 100 - 50 * (step(2.01, 2.205, q) + step(2.31, 2.49, q));
      const bind = step(2.33, 2.53, q);
      const sheet = spread.style;
      // The sun in the woodcut becomes the aperture to the observatory.
      if (q > 2.67) sheet.setProperty('--iris', 112 * step(2.67, 2.84, q) + 'vmax');
      else sheet.removeProperty('--iris');
      sheet.setProperty('--center', String(center));
      sheet.setProperty('--shade', String(step(2, 2.08, q) * (1 - step(2.125, 2.18, q))));
      sheet.setProperty('--guide-ink', String(1 - step(2.67, 2.73, q)));
      sheet.setProperty('--guide', edge > 6 ? 'var(--ivory)' : 'var(--blue)');
      sheet.setProperty('--edge', edge + 'cqh');
      sheet.setProperty('--bind', String(bind));
      sheet.setProperty('--from', String(1 - step(2.31, 2.38, q)));
      sheet.setProperty('--to', String(step(2.115, 2.205, q) * (1 - step(2.36, 2.43, q))));
      sheet.setProperty('--print', String(step(2.41, 2.52, q)));
      sheet.setProperty('--answer', String(step(2.47, 2.56, q)));
      sheet.setProperty('--thesis', String(step(2.53, 2.63, q)));
    }
    if (q > 5.5 && q < 6.7) {
      margin.style.setProperty('--draw', String(step(5.72, 6.35, q)));
    }
    end.style.opacity = String(step(7.4, 7.52, q) * (1 - step(7.61, 7.75, q)));
    end.style.transform = 'scale(' + (.88 + .25 * step(7.4, 7.8, q)) + ')';
  };
}
