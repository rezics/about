interface Writing {
  railway: { title: readonly string[] };
  lines: readonly string[];
  inscription: string;
  fields: readonly string[];
  starts: readonly { opening: string; line: string }[];
}

// The page, worker and still renderer share the same text, including the
// branch-specific lines on the manuscript and in the open book.
export function lettering({ railway, lines, inscription, fields, starts }: Writing, locale: string) {
  return {
    lines,
    inscription,
    fields,
    starts: starts.map(({ opening, line }) => ({ opening, line })),
    motto: railway.title.join(/^(zh|ja)/.test(locale) ? '' : ' '),
    font: /^(zh|ja|ko)/.test(locale) ? '/images/home/railway/' + locale + '/ink.woff2' : undefined,
  };
}
export type Lettering = ReturnType<typeof lettering>;

export function characters({ lines, inscription, fields, starts, motto }: Lettering) {
  return [...new Set(
    lines.join('') + starts.map(({ opening, line }) => opening + line).join('') +
    inscription + fields.join('') + motto + 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789[],.;!*/#_={}<>|&%',
  )];
}

// A worker has a separate font set. Give the artwork a small regional
// subset so the glyphs also render on devices without East Asian fonts.
export async function loadInkFont({ font }: Lettering, signal?: AbortSignal) {
  if (!font || typeof FontFace === 'undefined') return;
  try {
    const fonts = 'fonts' in self ? (self.fonts as FontFaceSet) : document.fonts;
    const face = await new FontFace('Railway Ink', 'url("' + font + '")').load();
    if (signal?.aborted) return;
    fonts.add(face);
    // The client router keeps the document across languages. Release the
    // old subset with its page. Workers already own an isolated font set.
    signal?.addEventListener('abort', () => fonts.delete(face), { once: true });
  } catch {
    // The scene can still use the system serif when the font is unavailable.
  }
}
