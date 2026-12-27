// Only the reading positions appear in the navigation. The chart passes between stops.
export const chapters = ['threshold', 'catalogue', 'compare', 'wiki', 'library', 'realms', 'studio', 'return'] as const;
export const illustration = (id: (typeof chapters)[number]) => (id === 'threshold' ? 'gate' : id);

export const crops = [
  ['tall', '(aspect-ratio < 2/3)'],
  ['square', '(2/3 <= aspect-ratio < 27/25)'],
  ['classic', '(27/25 <= aspect-ratio < 7/5)'],
  ['wide', '(7/5 <= aspect-ratio < 2/1)'],
  ['panorama', '(aspect-ratio >= 2/1)'],
] as const;

// Only these four views contain type. The other languages share the same
// constellation, observatory, library and station down to the last grain.
export function poster(locale: string, name: string, crop: string) {
  const localized = locale !== 'en' && ['gate', 'catalogue', 'studio', 'return'].includes(name);
  return '/images/home/railway/' + (localized ? locale + '/' : '') + name + '-' + crop + '.webp';
}
