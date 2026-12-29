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
