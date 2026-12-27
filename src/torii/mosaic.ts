import { torii } from '../content/torii';
import { kindById, kindHref, site } from '../kit/content';
import type { KindId } from '../content/schema';

const guide = 'https://docs.rezics.com/';
export const handbook = guide + 'products/';
export const subjects = {
  atlas: 'knowledge/atlas',
  wiki: 'knowledge/wiki',
  studio: 'creation/studio',
  realms: 'community/realms',
  reader: 'applications/reader',
  browser: 'applications/browser',
  launcher: 'applications/launcher',
  vault: 'applications/vault',
} as const;
type Product = keyof typeof subjects;
const destinations = { ...subjects, catalogue: 'knowledge/catalogue', library: 'personal/library' };
export function guideHref(id: keyof typeof destinations | 'compare' | 'sources') {
  if (id === 'compare') return guide + 'knowledge/analytics/#compare-two-entries';
  if (id === 'sources') return guide + 'knowledge/sources/#check-the-support-for-a-claim';
  return guide + destinations[id] + '/';
}

function guideEntry(id: KindId | Product): id is Product {
  return Object.hasOwn(subjects, id);
}
function print(id: KindId | Product, color: string, ink: string, art = 'prints/' + id) {
  const [title, description, href] = guideEntry(id)
    ? ([...torii.products[id], guideHref(id)] as const)
    : ([kindById(id).name, kindById(id).summary, kindHref(id)] as const);
  return { id, color, ink, title, description, href, src: '/images/home/' + art + '.svg' };
}

// A pair of plates cut from one continuous illustration belong to the same band.
// They also share a transform, so the printed strokes meet even mid-turn.
export const bands = [
  [print('books', '#0b193b', '#fff3d0', 'editions/rail'), print('atlas', '#bbd5ad', '#102f31', 'editions/atlas')],
  [
    print('studio', '#c73522', '#fff7df', 'editions/studio'),
    print('wiki', '#ffcc62', '#121c34', 'editions/wiki'),
    print('realms', '#211942', '#fff5da', 'editions/realm'),
  ],
  [print('manga', '#1b2027', '#fffaf1'), print('anime', '#8cbbcd', '#101f36')],
  [print('visual-novels', '#deb2c3', '#37162f'), print('games', '#2547a5', '#ffffff')],
  [
    print('reader', '#e3f3e1', '#013b2c', 'apps/reader'),
    print('browser', '#bfddff', '#102552', 'apps/browser'),
    print('vault', '#e6dcf4', '#28204a', 'apps/vault'),
    print('launcher', '#ffe3bd', '#502918', 'apps/launcher'),
  ],
  [
    {
      id: 'developers',
      color: '#08152e',
      ink: '#f8f3df',
      title: site.nav.developers,
      description: torii.develop,
      href: '/developers/',
      src: '/images/home/editions/stream.svg',
    },
    print('software', '#cad796', '#19281d'),
    print('mcp', '#203939', '#f7ecd4'),
    print('skills', '#efb34d', '#312410'),
    print('apis', '#c3d5de', '#14243e'),
  ],
];
