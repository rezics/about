import { guide } from '../content/product-guide';
import { kinds, modules, productHref, site } from './content';
import { withoutLocale } from './locale';
import { siteById, siteFor } from './sites';

// Keep the destination names consistent in the menu, page bar and footer.
export function guideEntry<T extends (typeof kinds)[number] | (typeof modules)[number]>(item: T) {
  const owner = siteById(item.id);
  if (!owner) throw new Error('No section for ' + item.id);
  return { ...item, name: owner.name, summary: guide.summaries[item.id] };
}

const sections = {
  action: { href: productHref, label: site.nav.action },
  nav: { ...site.nav, engine: guide.work },
  kinds: kinds.map(guideEntry),
  modules: modules.map(guideEntry),
  all: '/products/',
};

export const navigation = (path: string) => ({ ...sections, home: withoutLocale(path) === '/' });

// The last invitation on a page continues the visitor's journey within About.
// Use the actual page label, so its translation stays with its destination.
const onward: Record<string, string> = {
  books: 'books/work',
  'books/work': 'books/editions',
  'books/editions': 'books/library',
  'books/library': 'books/serial',
  'books/serial': 'books/publish',
  anime: 'anime/credits',
  'anime/credits': 'anime/adaptations',
  manga: 'manga/series',
  'manga/series': 'manga/progress',
  'manga/adaptations': 'anime/adaptations',
  'visual-novels': 'visual-novels/translations',
  'visual-novels/translations': 'visual-novels/releases',
  games: 'games/releases',
  'games/releases': 'games/library',
  software: 'software/compatibility',
  'software/compatibility': 'software/updates',
  apis: 'apis/specs',
  'apis/specs': 'apis/versions',
  mcp: 'mcp/directory',
  'mcp/directory': 'mcp/evidence',
  skills: 'skills/use',
  'skills/use': 'skills/evidence',
  developers: 'developers/apps',
  'developers/apps': 'developers/api',
  'developers/mcp-server': 'mcp/directory',
  'developers/wiki-toolkit': 'books/wiki',
  'developers/zones': 'engine/zones',
  engine: 'books/editions',
  'engine/community': 'manga/community',
  'engine/universal-index': 'books/work',
  'engine/create': 'books/publish',
  'engine/trust': 'books/wiki',
  'engine/zones': 'visual-novels/zones',
  products: 'roadmap',
  roadmap: 'books',
};

export function relatedPage(path: string) {
  const key = withoutLocale(path).replace(/^\/|\/$/g, '');
  const destination = onward[key] ?? onward[key.split('/')[0]!];
  if (!destination) return { href: sections.all, label: guide.directory, section: site.name };
  const href = '/' + destination + '/';
  const target = siteFor(href);
  if (!target) throw new Error('Missing About page ' + href);
  return {
    href,
    label: target.page.slug ? target.page.label : target.page.meta.title,
    section: target.site.name,
  };
}
