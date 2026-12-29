import type { Lettering } from './lettering';

// A worker has a separate font set. Give the artwork a small regional
// subset so the glyphs also render on devices without East Asian fonts.
export async function loadInkFont({ font }: Lettering, signal?: AbortSignal) {
  if (typeof FontFace === 'undefined') return;
  try {
    const fonts = 'fonts' in self ? (self.fonts as FontFaceSet) : document.fonts;
    const name = font ? 'Railway Ink' : 'Railway Display';
    const path = font ?? '/fonts/cormorant-garamond-latin-500-normal.woff2';
    const face = await new FontFace(name, 'url("' + path + '")').load();
    if (signal?.aborted) return;
    fonts.add(face);
    // The client router keeps the document across languages. Release the
    // old subset with its page. Workers already own an isolated font set.
    signal?.addEventListener('abort', () => fonts.delete(face), { once: true });
  } catch {
    // The scene can still use the system serif when the font is unavailable.
  }
}
