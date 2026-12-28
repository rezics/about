// One set of prints for the last page of the journey, navigation and related reading.
function scene(asset: string, color: string, ink: string, focus = '50% 32%') {
  return { src: '/images/home/' + asset, color, ink, focus, mark: false };
}

function mark(asset: string, color: string, ink: string) {
  return { ...scene(asset + '.svg', color, ink), mark: true };
}

export const art = {
  books: scene('editions/rail.svg', '#0b193b', '#fff3d0', '66% 27%'),
  anime: scene('prints/anime.svg', '#8cbbcd', '#101f36', '67% 31%'),
  manga: scene('prints/manga.svg', '#1b2027', '#fffaf1'),
  games: scene('prints/games.svg', '#2547a5', '#ffffff', '53% 20%'),
  'visual-novels': scene('prints/visual-novels.svg', '#deb2c3', '#37162f', '50% 24%'),
  library: scene('railway/library-wide.webp', '#08142c', '#fff3d0'),
  atlas: scene('editions/atlas.svg', '#bbd5ad', '#102f31'),
  studio: scene('editions/studio.svg', '#c73522', '#fff7df', '41% 25%'),
  wiki: scene('editions/wiki.svg', '#ffcc62', '#121c34', '40% 24%'),
  realms: scene('editions/realm.svg', '#211942', '#fff5da', '50% 28%'),
  reader: mark('apps/reader', '#e3f3e1', '#013b2c'),
  browser: mark('apps/browser', '#bfddff', '#102552'),
  vault: mark('apps/vault', '#e6dcf4', '#28204a'),
  launcher: mark('apps/launcher', '#ffe3bd', '#502918'),
  software: mark('prints/software', '#cad796', '#19281d'),
  mcp: mark('prints/mcp', '#203939', '#f7ecd4'),
  skills: mark('prints/skills', '#efb34d', '#312410'),
  apis: mark('prints/apis', '#c3d5de', '#14243e'),
  developers: scene('editions/stream.svg', '#08152e', '#f8f3df'),
  telescope: scene('railway/wiki-wide.webp', '#08142c', '#fff3d0', '77% 42%'),
  sky: scene('railway/catalogue-wide.webp', '#08142c', '#fff3d0', '68% 35%'),
} as const;

export type Print = keyof typeof art;

// Use the subject's own cover at the top level. Inside a guide, crop the
// print that corresponds to the task (editions, people, places, etc.).
export const moduleArt = {
  'universal-index': 'wiki', community: 'realms', zones: 'atlas', create: 'studio', trust: 'telescope',
} as const;
const topics: Record<string, Print> = {
  ...moduleArt,
  work: 'books', editions: 'atlas', serial: 'anime', publish: 'studio',
  seasons: 'anime', tracking: 'atlas', discussion: 'realms', ratings: 'telescope', credits: 'wiki', adaptations: 'manga',
  series: 'manga', progress: 'library', creators: 'studio',
  releases: 'games', store: 'launcher', reviews: 'realms', guides: 'wiki',
  characters: 'visual-novels', spoilers: 'manga', translations: 'books',
  catalogue: 'software', compatibility: 'apis', updates: 'launcher', publishing: 'studio', connections: 'mcp',
  directory: 'wiki', versions: 'software', evidence: 'telescope', maintainers: 'studio', use: 'skills', specs: 'apis',
  api: 'apis', apps: 'browser', 'mcp-server': 'mcp', 'wiki-toolkit': 'wiki', 'open-source': 'developers',
  vn: 'visual-novels', shinyaku: 'library', souyaku: 'books', railgun: 'manga',
};

export function illustration(id: string, href: string | undefined, section: string): Print {
  const route = (href?.split('#')[0] || id).split('/').filter(Boolean);
  const key = route.at(-1) ?? id;
  if (route.length === 1 && Object.hasOwn(art, key)) return key as Print;
  if (key === 'adaptations' && section === 'manga') return 'anime';
  if (key === 'releases' && section === 'visual-novels') return 'visual-novels';
  if (key === 'directory' && route[0] === 'skills') return 'skills';
  if (Object.hasOwn(topics, key)) return topics[key]!;
  if (Object.hasOwn(art, key)) return key as Print;
  return Object.hasOwn(art, section) ? section as Print : 'developers';
}
