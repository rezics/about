import { guide } from '../content/product-guide';
import { kinds, modules, productHref, site } from './content';
import { withoutLocale } from './locale';
import { siteById } from './sites';

export type Destination = keyof typeof guide.destinations;

const paths: Record<Destination, string> = {
  products: 'products/',
  books: 'guides/books/',
  editions: 'guides/books/#compare-the-chapters-in-two-editions',
  screen: 'guides/music-and-screen/',
  games: 'guides/games/',
  catalogue: 'knowledge/catalogue/',
  analytics: 'knowledge/analytics/#compare-two-entries',
  wiki: 'knowledge/wiki/',
  zones: 'knowledge/zones/',
  sources: 'knowledge/sources/',
  discussions: 'community/posts/',
  ratings: 'community/reviews/',
  communities: 'guides/communities/',
  library: 'personal/library/',
  progress: 'personal/progress/',
  collections: 'personal/collections/',
  web: 'applications/web/',
  launcher: 'applications/launcher/',
  studio: 'creation/studio/',
  publishing: 'creation/publishing/',
  assets: 'creation/assets/',
  distribution: 'creation/distribution/',
  agents: 'platform/agents/',
  developers: 'platform/developers/',
  save: 'platform/developers/#add-a-save-button',
  contributing: 'engineering/contributing/',
  scope: 'engineering/scope/',
  research: 'guides/research/',
  benchmarks: 'knowledge/benchmarks/',
};

export const handbookUrl = (path: string) => 'https://docs.rezics.com/' + path;

export const handbook = (id: Destination) => ({
  href: handbookUrl(paths[id]),
  label: guide.destinations[id],
});

// An inner page can lead to a more specific chapter than its parent.
const chapters: Record<string, Destination | undefined> = {
  books: 'books',
  'books/work': 'catalogue',
  'books/editions': 'editions',
  'books/wiki': 'wiki',
  'books/library': 'progress',
  'books/serial': 'studio',
  'books/publish': 'publishing',
  anime: 'screen',
  'anime/adaptations': 'catalogue',
  'anime/ratings': 'ratings',
  'anime/discussion': 'discussions',
  manga: 'editions',
  'manga/creators': 'catalogue',
  'manga/adaptations': 'screen',
  'manga/progress': 'progress',
  'manga/community': 'discussions',
  'manga/publish': 'collections',
  'visual-novels': 'games',
  'visual-novels/characters': 'catalogue',
  'visual-novels/spoilers': 'discussions',
  'visual-novels/wiki': 'wiki',
  'visual-novels/zones': 'zones',
  games: 'games',
  'games/store': 'distribution',
  'games/library': 'launcher',
  'games/reviews': 'ratings',
  'games/guides': 'wiki',
  'games/creators': 'assets',
  software: 'analytics',
  'software/catalogue': 'sources',
  'software/publishing': 'distribution',
  'software/connections': 'catalogue',
  'software/reviews': 'ratings',
  'software/updates': 'launcher',
  apis: 'developers',
  'apis/community': 'discussions',
  'apis/publishing': 'wiki',
  mcp: 'agents',
  'mcp/evidence': 'sources',
  'mcp/community': 'discussions',
  skills: 'agents',
  developers: 'save',
  'developers/api': 'developers',
  'developers/apps': 'developers',
  'developers/mcp-server': 'agents',
  'developers/wiki-toolkit': 'wiki',
  'developers/zones': 'zones',
  'developers/open-source': 'contributing',
  roadmap: 'scope',
  engine: 'products',
  'engine/universal-index': 'analytics',
  'engine/community': 'communities',
  'engine/zones': 'zones',
  'engine/create': 'publishing',
  'engine/trust': 'wiki',
};

export function chapterFor(path: string) {
  const key = withoutLocale(path).replace(/^\/|\/$/g, '');
  return handbook(chapters[key] ?? chapters[key.split('/')[0]!] ?? 'products');
}

// The homepage keeps its own chapter titles. Inner pages use the title of the
// actual destination in the menu, its local page bar and the footer.
export function guideEntry<T extends (typeof kinds)[number] | (typeof modules)[number]>(item: T) {
  const owner = siteById(item.id);
  if (!owner) throw new Error('No section for ' + item.id);
  return { ...item, name: owner.name, summary: guide.summaries[item.id] };
}

const original = {
  home: true, nav: site.nav, kinds, modules, all: '/#products',
  action: { href: productHref, label: site.nav.action },
};
const sections = {
  home: false,
  action: { href: handbookUrl(''), label: guide.handbook },
  nav: {
    ...site.nav, products: guide.browse, engine: guide.work,
    productsIntro: guide.browseIntro, engineIntro: guide.workIntro,
  },
  kinds: kinds.map(guideEntry),
  modules: modules.map(guideEntry),
  all: handbook('products').href,
};

export const navigation = (path: string) => withoutLocale(path) === '/' ? original : sections;
