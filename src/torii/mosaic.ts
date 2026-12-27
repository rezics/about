import { guideEntry, handbook, handbookUrl } from '../kit/handbook';
import { locale } from '../kit/locale';
import { railway } from '../content/railway.en';
import { torii } from '../content/torii';
import { kindById, kindHref, site } from '../kit/content';
import type { KindId } from '../content/schema';

export const subjects = {
  atlas: handbookUrl('knowledge/atlas/'),
  wiki: handbook('wiki').href,
  studio: handbook('studio').href,
  realms: handbookUrl('community/realms/'),
  reader: handbookUrl('applications/reader/'),
  browser: handbookUrl('applications/browser/'),
  launcher: handbook('launcher').href,
  vault: handbookUrl('applications/vault/'),
} as const;
type Product = keyof typeof subjects;
function isProduct(id: KindId | Product): id is Product {
  return Object.hasOwn(subjects, id);
}

function details(id: KindId | Product) {
  if (isProduct(id)) return [...torii.products[id], subjects[id]] as const;
  if (id === 'books' && locale === 'en') {
    return [railway.library.label, railway.library.summary, '/books/library/'] as const;
  }
  const item = guideEntry(kindById(id));
  return [item.name, item.summary, kindHref(item.id)] as const;
}
function print(id: KindId | Product, color: string, ink: string, art = 'prints/' + id) {
  const [title, description, href] = details(id);
  return { id, color, ink, title, description, href, src: '/images/home/' + art + '.svg' };
}

// Adjacent plates share an illustration. In the long reading the first
// three bands fly out independently and meet at the end of the turn.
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
