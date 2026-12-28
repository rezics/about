interface Writing {
  railway: { title: readonly string[]; catalogue: { passages: readonly string[] }; return: { heading: string } };
  lines: readonly string[];
  inscription: string;
  fields: readonly string[];
}

// The page, worker and still renderer share the same text, including the
// two lines that rise from the rails and the inscription in the book.
export function lettering({ railway, lines, inscription, fields }: Writing, locale: string) {
  return {
    lines,
    inscription,
    fields,
    passages: railway.catalogue.passages,
    closing: railway.return.heading,
    motto: railway.title.join(/^(zh|ja)/.test(locale) ? '' : ' '),
    font: /^(zh|ja|ko)/.test(locale) ? '/images/home/railway/' + locale + '/ink.woff2' : undefined,
  };
}
export type Lettering = ReturnType<typeof lettering>;

export function characters({ lines, inscription, fields, passages, closing, motto }: Lettering) {
  return [
    ...new Set(
      lines.join('') +
        passages.join('') +
        closing +
        inscription +
        fields.join('') +
        motto +
        'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789[],.;!*/#_={}<>|&%',
    ),
  ];
}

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
